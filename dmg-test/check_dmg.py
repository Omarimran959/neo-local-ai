#!/usr/bin/env python3
"""Check a .dmg made by make_dmg.py: UDIF checksums, HFS+ structure, and every file vs the source ZIP.

    python check_dmg.py app.dmg app.zip
Exits non-zero on any problem.
"""
import plistlib
import stat
import struct
import sys
import unicodedata
import zipfile
import zlib


def fail(msg):
    print("FAIL:", msg)
    sys.exit(1)


def read_udif(path):
    raw = open(path, "rb").read()
    k = raw[-512:]
    if k[:4] != b"koly":
        fail("no koly trailer")
    dlen = struct.unpack_from(">Q", k, 32)[0]
    xoff, xlen = struct.unpack_from(">QQ", k, 216)
    dcrc = struct.unpack_from(">I", k, 88)[0]
    sectors = struct.unpack_from(">Q", k, 492)[0]
    if zlib.crc32(raw[:dlen]) != dcrc:
        fail("data fork checksum")
    pl = plistlib.loads(raw[xoff:xoff + xlen])
    disk = bytearray(sectors * 512)
    for b in pl["resource-fork"]["blkx"]:
        m = b["Data"]
        if m[:4] != b"mish":
            fail("bad mish")
        base, count = struct.unpack_from(">QQ", m, 8)
        n = struct.unpack_from(">I", m, 200)[0]
        crc = struct.unpack_from(">I", m, 72)[0]
        got = 0
        for i in range(n):
            t, _, s, c, off, ln = struct.unpack_from(">IIQQQQ", m, 204 + 40 * i)
            if t == 0xFFFFFFFF:
                break
            if t == 0x80000005:
                d = zlib.decompress(raw[off:off + ln])
                if len(d) != c * 512:
                    fail("chunk size")
                disk[(base + s) * 512:(base + s + c) * 512] = d
                got = zlib.crc32(d, got)
            elif t not in (0, 2):
                fail(f"chunk type {t:#x}")
        if got != crc:
            fail("blkx checksum")
    return bytes(disk)


def check_hfs(disk):
    vh = disk[1024:1536]
    sig, ver = struct.unpack_from(">2sH", vh, 0)
    if (sig, ver) not in ((b"H+", 4), (b"HX", 5)):
        fail("volume signature")
    if disk[-1024:-512] != vh:
        fail("alternate volume header differs")
    fcount, dcount, bs, total, free = struct.unpack_from(">IIIII", vh, 32)
    if bs * total != len(disk):
        fail("disk size vs totalBlocks")

    def fork(off):
        logical, _, blocks = struct.unpack_from(">QII", vh, off)
        start, cnt = struct.unpack_from(">II", vh, off + 16)
        return disk[start * bs:start * bs + logical], start, cnt

    bitmap, _, _ = fork(112)
    used = sum(bin(x).count("1") for x in bitmap[: (total + 7) // 8])
    if total - used != free:
        fail(f"free blocks {free} but bitmap says {total - used}")
    catalog, _, _ = fork(272)
    nsize = struct.unpack_from(">H", catalog, 14 + 18)[0]
    depth, root, leafrecs, first, last = struct.unpack_from(">HIIII", catalog, 14)

    def node(i):
        b = catalog[i * nsize:(i + 1) * nsize]
        fl, bl, kind, h, nrec = struct.unpack_from(">IIbBH", b, 0)
        offs = [struct.unpack_from(">H", b, nsize - 2 * (j + 1))[0] for j in range(nrec + 1)]
        if offs[0] != 14 or offs != sorted(offs):
            fail(f"node {i} offsets")
        return fl, bl, kind, h, [b[offs[j]:offs[j + 1]] for j in range(nrec)]

    def key_of(r):
        kl = struct.unpack_from(">H", r, 0)[0]
        parent, nl = struct.unpack_from(">IH", r, 2)
        name = r[8:8 + 2 * nl].decode("utf-16-be")
        return kl, parent, name

    def order(parent, name):
        return parent, [ord(c) + 32 if "A" <= c <= "Z" else ord(c) for c in name] if sig == b"H+" else name.encode("utf-16-be")

    # walk from the root down, checking ordering and heights
    def descend(i, h, lo):
        fl, bl, kind, nh, recs = node(i)
        if nh != h:
            fail(f"node {i} height")
        prev = None
        out = []
        for r in recs:
            kl, p, nm = key_of(r)
            k = order(p, nm)
            if prev is not None and not prev < k:
                fail(f"node {i} keys out of order")
            prev = k
            if kind == 0:
                child = struct.unpack_from(">I", r, 2 + kl)[0]
                ck = key_of(node(child)[4][0])
                if order(ck[1], ck[2]) != k:
                    fail("index key != first child key")
                out += descend(child, h - 1, k)
            elif kind == -1:
                out.append(r)
            else:
                fail("node kind")
        return out

    leaves = descend(root, depth, None)
    if len(leaves) != leafrecs:
        fail("leaf record count")
    # leaf chain
    i, chain = first, 0
    while i:
        fl, _, _, _, recs = node(i)
        chain += len(recs)
        i = fl
    if chain != leafrecs:
        fail("leaf chain")

    recs, threads = {}, {}
    files = dirs = 0
    for r in leaves:
        kl, parent, name = key_of(r)
        body = r[2 + kl:]
        t = struct.unpack_from(">h", body, 0)[0]
        if t in (3, 4):
            p, nl = struct.unpack_from(">IH", body, 4)
            threads[parent] = (p, body[10:10 + 2 * nl].decode("utf-16-be"))
        elif t == 1:
            cnid = struct.unpack_from(">I", body, 8)[0]
            recs[cnid] = ("dir", parent, name, body)
            dirs += 1
        elif t == 2:
            cnid = struct.unpack_from(">I", body, 8)[0]
            recs[cnid] = ("file", parent, name, body)
            files += 1
        else:
            fail("record type")
    if files != fcount or dirs - 1 != dcount:
        fail("file/folder counts")
    for cnid, (_, parent, name, _) in recs.items():
        if threads.get(cnid) != (parent, name):
            fail(f"thread for {name}")
        if parent != 1 and parent not in recs:
            fail(f"orphan {name}")
    for cnid, (kind, _, name, body) in recs.items():
        if kind == "dir":
            valence = struct.unpack_from(">I", body, 4)[0]
            if valence != sum(1 for v in recs.values() if v[1] == cnid):
                fail(f"valence of {name}")

    def path(cnid):
        parts = []
        while cnid != 2:
            _, parent, name, _ = recs[cnid]
            parts.append(name)
            cnid = parent
        return "/".join(reversed(parts))

    tree = {}
    for cnid, (kind, parent, name, body) in recs.items():
        if cnid == 2:
            continue
        mode = struct.unpack_from(">H", body, 32 + 10)[0]
        if kind == "file":
            logical = struct.unpack_from(">Q", body, 88)[0]
            start, cnt = struct.unpack_from(">II", body, 88 + 16)
            if cnt * bs < logical:
                fail("fork too short")
            for b in range(start, start + cnt):
                if not bitmap[b // 8] & (0x80 >> (b % 8)):
                    fail("file block not marked used")
            data = disk[start * bs:start * bs + logical]
            tree[path(cnid)] = (mode, data, body[48:56])
        else:
            tree[path(cnid)] = (mode, None, None)
    return tree, recs[2][2]


def main():
    dmg, zp = sys.argv[1], sys.argv[2]
    disk = read_udif(dmg)
    tree, vol = check_hfs(disk)
    z = zipfile.ZipFile(zp)
    want = {}
    for i in z.infolist():
        p = unicodedata.normalize("NFD", i.filename.rstrip("/"))
        want[p] = (i.external_attr >> 16, None if i.is_dir() else z.read(i))
    for p, (mode, data) in want.items():
        if p not in tree:
            fail(f"missing {p}")
        gm, gd, finfo = tree[p]
        if gm != mode:
            fail(f"mode of {p}: {oct(gm)} != {oct(mode)}")
        if data is not None and gd != data:
            fail(f"content of {p}")
        if stat.S_ISLNK(mode) and finfo != b"slnkrhap":
            fail(f"symlink type of {p}")
    extra = set(tree) - set(want)
    if extra != {"Applications"} or tree["Applications"][1] != b"/Applications":
        fail(f"unexpected extra entries {extra}")
    print(f"OK: volume '{vol}', {len(want)} entries from the ZIP match, plus the Applications link")


if __name__ == "__main__":
    main()
