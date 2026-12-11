#!/usr/bin/env python3
"""Make a macOS .dmg from the Mac app ZIP, on any OS (Windows, Linux, macOS).

    python make_dmg.py Neo-Local-AI-2.2.0-Mac.zip Neo-Local-AI-2.2.0-Mac.dmg --volname "Xenon AI"

Pure Python standard library, no downloads, no Apple tools. It reads the ZIP
(so Unix permissions and symlinks survive even on Windows), lays the files out
in an HFS+ volume with an "Applications" shortcut next to the app, and wraps the
volume in a compressed UDIF image (UDZO, zlib), the same kind of file
`hdiutil create -format UDZO` makes. Files are copied byte for byte, so the
app's code signature is unchanged.
"""
from __future__ import annotations

import argparse
import plistlib
import stat
import struct
import time
import unicodedata
import uuid
import zipfile
import zlib

BLOCK = 4096                 # allocation block size
CAT_NODE = 8192              # catalog B-tree node size
EXT_NODE = 4096              # extents B-tree node size
MAC_EPOCH = 2082844800       # seconds from 1904-01-01 to 1970-01-01
OWNER = 99                   # "unknown" owner, as on Apple's own disk images
ROOT_ID, ROOT_PARENT, FIRST_ID = 2, 1, 16


def mac_time(t: float | None = None) -> int:
    return int((time.time() if t is None else t) + MAC_EPOCH) & 0xFFFFFFFF


# ---------------------------------------------------------------- the file tree
class Node:
    def __init__(self, name: str, kind: str, mode: int, data: bytes = b"", mtime: int = 0):
        self.name = unicodedata.normalize("NFD", name)   # HFS+ stores decomposed names
        self.kind = kind            # "dir" | "file" | "link"
        self.mode = mode
        self.data = data
        self.mtime = mtime
        self.children: dict[str, Node] = {}
        self.cnid = 0
        self.parent = 0
        self.start = 0              # first allocation block of the data fork
        self.blocks = 0


def tree_from_zip(path: str) -> Node:
    root = Node("", "dir", 0o40755)
    with zipfile.ZipFile(path) as z:
        for info in z.infolist():
            parts = [p for p in info.filename.split("/") if p]
            if not parts or parts[0] == "__MACOSX" or parts[-1] == ".DS_Store":
                continue
            unix = info.external_attr >> 16
            ftype = stat.S_IFMT(unix)
            y, mo, d, h, mi, s = info.date_time
            mtime = mac_time(time.mktime((y, mo, d, h, mi, s, 0, 0, -1)))
            node = root
            for p in parts[:-1]:
                key = unicodedata.normalize("NFD", p)
                if key not in node.children:
                    node.children[key] = Node(p, "dir", 0o40755, mtime=mtime)
                node = node.children[key]
            key = unicodedata.normalize("NFD", parts[-1])
            if info.is_dir() or ftype == stat.S_IFDIR:
                existing = node.children.get(key)
                if existing is None:
                    node.children[key] = Node(parts[-1], "dir", (unix or 0o40755) | stat.S_IFDIR, mtime=mtime)
                else:
                    existing.mode, existing.mtime = (unix or 0o40755) | stat.S_IFDIR, mtime
            elif ftype == stat.S_IFLNK:
                node.children[key] = Node(parts[-1], "link", unix, z.read(info), mtime)
            else:
                mode = unix if ftype == stat.S_IFREG else 0o100644
                node.children[key] = Node(parts[-1], "file", mode, z.read(info), mtime)
    return root


# ---------------------------------------------------------------- name ordering
def name_units(name: str) -> bytes:
    return name.encode("utf-16-be")


def fold_key(parent: int, name: str, case_sensitive: bool):
    units = [int.from_bytes(name_units(name)[i:i + 2], "big") for i in range(0, len(name_units(name)), 2)]
    if not case_sensitive:
        units = [u + 32 if 0x41 <= u <= 0x5A else u for u in units]
    return (parent, units)


def catalog_key(parent: int, name: str) -> bytes:
    u = name_units(name)
    body = struct.pack(">IH", parent, len(u) // 2) + u
    return struct.pack(">H", len(body)) + body


def bsd_info(mode: int) -> bytes:
    return struct.pack(">IIBBHI", OWNER, OWNER, 0, 0, mode & 0xFFFF, 0)


def fork(logical: int, start: int, blocks: int) -> bytes:
    ext = struct.pack(">II", start, blocks) if blocks else b"\0" * 8
    return struct.pack(">QII", logical, 0, blocks) + ext + b"\0" * 56


# ---------------------------------------------------------------- B-tree nodes
def make_node(kind: int, height: int, records: list[bytes], size: int, flink: int = 0, blink: int = 0) -> bytes:
    head = struct.pack(">IIbBHH", flink, blink, kind, height, len(records), 0)
    body = bytearray(head)
    offsets = []
    for r in records:
        if len(r) % 2:
            r += b"\0"
        offsets.append(len(body))
        body += r
    offsets.append(len(body))
    table = b"".join(struct.pack(">H", o) for o in reversed(offsets))
    if len(body) + len(table) > size:
        raise ValueError("B-tree node overflow")
    return bytes(body) + b"\0" * (size - len(body) - len(table)) + table


def header_node(size: int, depth: int, root: int, leaf_records: int, first_leaf: int, last_leaf: int,
                total: int, used: int, max_key: int, compare: int, attrs: int, clump: int) -> bytes:
    hdr = struct.pack(">HIIIIHHIIHIBBI", depth, root, leaf_records, first_leaf, last_leaf, size, max_key,
                      total, total - used, 0, clump, 0, compare, attrs) + b"\0" * 64
    user = b"\0" * 128
    map_len = size - 14 - len(hdr) - len(user) - 2 * 4
    if used > map_len * 8:
        raise ValueError("B-tree too large for a single map record")
    bitmap = bytearray(map_len)
    for i in range(used):
        bitmap[i // 8] |= 0x80 >> (i % 8)
    return make_node(1, 0, [hdr, user, bytes(bitmap)], size)


def build_btree(entries: list[tuple[bytes, bytes]], node_size: int, max_key: int, compare: int,
                attrs: int, total_nodes: int) -> bytes:
    """entries: sorted (key, record-without-key). Node 0 is the header node."""
    nodes: list[bytes | None] = [None]
    # pack leaves
    leaves: list[list[bytes]] = []
    first_keys: list[bytes] = []
    cur: list[bytes] = []
    used = 14 + 2
    for key, rec in entries:
        r = key + rec
        r += b"\0" * (len(r) % 2)
        if cur and used + len(r) + 2 > node_size:
            leaves.append(cur)
            cur, used = [], 14 + 2
        if not cur:
            first_keys.append(key)
        cur.append(r)
        used += len(r) + 2
    if cur:
        leaves.append(cur)

    level_ids: list[int] = []
    for i, recs in enumerate(leaves):
        level_ids.append(len(nodes) + i)
    for i, recs in enumerate(leaves):
        nid = level_ids[i]
        flink = level_ids[i + 1] if i + 1 < len(leaves) else 0
        blink = level_ids[i - 1] if i > 0 else 0
        nodes.append(make_node(-1, 1, recs, node_size, flink, blink))
    first_leaf, last_leaf = (level_ids[0], level_ids[-1]) if leaves else (0, 0)

    height = 1
    keys = first_keys
    while len(level_ids) > 1:
        height += 1
        groups: list[list[bytes]] = []
        gkeys: list[bytes] = []
        cur, used = [], 14 + 2
        for key, child in zip(keys, level_ids):
            r = key + struct.pack(">I", child)
            if cur and used + len(r) + 2 > node_size:
                groups.append(cur)
                cur, used = [], 14 + 2
            if not cur:
                gkeys.append(key)
            cur.append(r)
            used += len(r) + 2
        groups.append(cur)
        ids = [len(nodes) + i for i in range(len(groups))]
        for i, recs in enumerate(groups):
            flink = ids[i + 1] if i + 1 < len(groups) else 0
            blink = ids[i - 1] if i > 0 else 0
            nodes.append(make_node(0, height, recs, node_size, flink, blink))
        level_ids, keys = ids, gkeys

    root = level_ids[0] if level_ids else 0
    depth = height if leaves else 0
    used_nodes = len(nodes)
    if used_nodes > total_nodes:
        raise ValueError("catalog larger than planned")
    nodes[0] = header_node(node_size, depth, root, len(entries), first_leaf, last_leaf,
                           total_nodes, used_nodes, max_key, compare, attrs, node_size)
    return b"".join(nodes) + b"\0" * ((total_nodes - used_nodes) * node_size)


# ---------------------------------------------------------------- HFS+ volume
def build_hfs(root: Node, volname: str) -> bytes:
    names = []

    def walk(n: Node):
        for c in n.children.values():
            names.append(c.name)
            walk(c)
    walk(root)
    case_sensitive = any(ord(ch) > 0x7F for nm in names + [volname] for ch in nm)

    # Assign catalog node IDs in tree order.
    next_id = FIRST_ID
    order: list[Node] = []

    def assign(n: Node, parent: int):
        nonlocal next_id
        for c in sorted(n.children.values(), key=lambda c: fold_key(0, c.name, case_sensitive)):
            c.cnid, c.parent = next_id, parent
            next_id += 1
            order.append(c)
            if c.kind == "dir":
                assign(c, c.cnid)
    root.name = unicodedata.normalize("NFD", volname)
    root.cnid, root.parent = ROOT_ID, ROOT_PARENT
    assign(root, ROOT_ID)

    files = [n for n in order if n.kind != "dir"]
    dirs = [n for n in order if n.kind == "dir"]
    data_blocks = sum((len(n.data) + BLOCK - 1) // BLOCK for n in files)

    # Size the catalog generously: ~3 records per item, worst case 600 bytes per record.
    est_bytes = (len(order) + 1) * 2 * 600 + len(order) * 260
    cat_nodes = max(8, (est_bytes // CAT_NODE) * 2 + 8)
    cat_nodes = min(cat_nodes, (CAT_NODE - 14 - 106 - 128 - 8) * 8)
    cat_blocks = cat_nodes * CAT_NODE // BLOCK
    ext_nodes = 2
    ext_blocks = ext_nodes * EXT_NODE // BLOCK

    slack = max(256, data_blocks // 20)         # a little free space
    total = 1 + 1 + ext_blocks + cat_blocks + data_blocks + slack + 1
    alloc_blocks = (total + BLOCK * 8 - 1) // (BLOCK * 8)
    total += alloc_blocks
    alloc_blocks = (total + BLOCK * 8 - 1) // (BLOCK * 8)

    cursor = 1                               # block 0 holds the boot blocks + volume header
    alloc_start, cursor = cursor, cursor + alloc_blocks
    ext_start, cursor = cursor, cursor + ext_blocks
    cat_start, cursor = cursor, cursor + cat_blocks
    for n in files:
        n.blocks = (len(n.data) + BLOCK - 1) // BLOCK
        n.start = cursor if n.blocks else 0
        cursor += n.blocks
    used_blocks = cursor + 1                 # + the last block (alternate volume header)
    free_blocks = total - used_blocks

    now = mac_time()
    # ---- catalog records
    entries: list[tuple[tuple, bytes, bytes]] = []

    def folder_rec(n: Node) -> bytes:
        valence = len(n.children)
        dates = struct.pack(">5I", n.mtime or now, n.mtime or now, n.mtime or now, n.mtime or now, 0)
        return (struct.pack(">hHII", 1, 0, valence, n.cnid) + dates + bsd_info(n.mode | stat.S_IFDIR)
                + b"\0" * 16 + b"\0" * 16 + struct.pack(">II", 0, 0))

    def file_rec(n: Node) -> bytes:
        dates = struct.pack(">5I", n.mtime or now, n.mtime or now, n.mtime or now, n.mtime or now, 0)
        if n.kind == "link":
            finfo = b"slnkrhap" + b"\0" * 8
            mode = stat.S_IFLNK | (stat.S_IMODE(n.mode) or 0o755)
        else:
            finfo = b"\0" * 16
            mode = n.mode
        return (struct.pack(">hHII", 2, 0x0002, 0, n.cnid) + dates + bsd_info(mode) + finfo + b"\0" * 16
                + struct.pack(">II", 0, 0) + fork(len(n.data), n.start, n.blocks) + fork(0, 0, 0))

    def thread_rec(kind: int, parent: int, name: str) -> bytes:
        u = name_units(name)
        return struct.pack(">hhIH", kind, 0, parent, len(u) // 2) + u

    def add(parent: int, name: str, rec: bytes):
        entries.append((fold_key(parent, name, case_sensitive), catalog_key(parent, name), rec))

    add(ROOT_PARENT, root.name, folder_rec(root))
    add(ROOT_ID, "", thread_rec(3, ROOT_PARENT, root.name))
    for n in order:
        if n.kind == "dir":
            add(n.parent, n.name, folder_rec(n))
            add(n.cnid, "", thread_rec(3, n.parent, n.name))
        else:
            add(n.parent, n.name, file_rec(n))
            add(n.cnid, "", thread_rec(4, n.parent, n.name))
    entries.sort(key=lambda e: e[0])
    for a, b in zip(entries, entries[1:]):
        if a[0] == b[0]:
            raise ValueError("two files with the same name (case-insensitive) in one folder")

    # HFSX: catalog uses binary compare (0xBC); HFS+ ignores the field (0).
    compare = 0xBC if case_sensitive else 0
    catalog = build_btree([(k, r) for _, k, r in entries], CAT_NODE, 516, compare, 0x6, cat_nodes)
    extents = build_btree([], EXT_NODE, 10, 0, 0x2, ext_nodes)

    # ---- allocation bitmap
    bitmap = bytearray(alloc_blocks * BLOCK)
    for b in list(range(cursor)) + [total - 1]:
        bitmap[b // 8] |= 0x80 >> (b % 8)

    # ---- volume header
    sig, ver = (b"HX", 5) if case_sensitive else (b"H+", 4)
    vh = bytearray(512)
    struct.pack_into(">2sHI4sI", vh, 0, sig, ver, 0x100, b"10.0", 0)       # unmounted cleanly
    struct.pack_into(">4I", vh, 16, now, now, 0, now)
    struct.pack_into(">IIIIIIIIIIQ", vh, 32, len(files), len(dirs), BLOCK, total, free_blocks,
                     cursor, BLOCK, BLOCK, next_id, 1, 1)
    # finderInfo[0..7] stays zero (no blessed folder)
    vh[112:192] = fork(len(bitmap), alloc_start, alloc_blocks)
    vh[192:272] = fork(len(extents), ext_start, ext_blocks)
    vh[272:352] = fork(len(catalog), cat_start, cat_blocks)
    for off in (112, 192, 272):
        struct.pack_into(">I", vh, off + 8, BLOCK)                            # clumpSize

    img = bytearray(total * BLOCK)
    img[1024:1536] = vh
    img[total * BLOCK - 1024:total * BLOCK - 512] = vh
    img[alloc_start * BLOCK:alloc_start * BLOCK + len(bitmap)] = bitmap
    img[ext_start * BLOCK:ext_start * BLOCK + len(extents)] = extents
    img[cat_start * BLOCK:cat_start * BLOCK + len(catalog)] = catalog
    for n in files:
        img[n.start * BLOCK:n.start * BLOCK + len(n.data)] = n.data
    return bytes(img)


# ---------------------------------------------------------------- UDIF (UDZO) wrapper
SECTOR = 512
CHUNK_SECTORS = 0x200        # 256 KiB of disk per compressed chunk, like hdiutil


def checksum(crc: int) -> bytes:
    return struct.pack(">II", 2, 32) + struct.pack(">I", crc) + b"\0" * 124


def build_udzo(disk: bytes, name: str) -> bytes:
    sectors = len(disk) // SECTOR
    out = bytearray()
    chunks = []
    disk_crc = 0                 # CRC32 of the stored (non-ignored) chunks, as hdiutil computes it
    for s in range(0, sectors, CHUNK_SECTORS):
        n = min(CHUNK_SECTORS, sectors - s)
        raw = disk[s * SECTOR:(s + n) * SECTOR]
        if raw.count(0) == len(raw):
            chunks.append(struct.pack(">IIQQQQ", 0x00000002, 0, s, n, len(out), 0))
            continue
        disk_crc = zlib.crc32(raw, disk_crc)
        comp = zlib.compress(raw, 9)
        chunks.append(struct.pack(">IIQQQQ", 0x80000005, 0, s, n, len(out), len(comp)))
        out += comp
    chunks.append(struct.pack(">IIQQQQ", 0xFFFFFFFF, 0, sectors, 0, len(out), 0))
    data_crc = zlib.crc32(out)

    mish = (struct.pack(">4sIQQQII", b"mish", 1, 0, sectors, 0, CHUNK_SECTORS + 8, 0xFFFFFFFE) + b"\0" * 24
            + checksum(disk_crc) + struct.pack(">I", len(chunks)) + b"".join(chunks))
    plist = plistlib.dumps({"resource-fork": {"blkx": [{
        "Attributes": "0x0050",
        "CFName": f"whole disk ({name} : 0)",
        "Data": mish,
        "ID": "0",
        "Name": f"whole disk ({name} : 0)",
    }]}}, fmt=plistlib.FMT_XML)
    xml_off = len(out)
    out += plist
    master = zlib.crc32(struct.pack(">I", disk_crc))

    koly = bytearray(512)
    struct.pack_into(">4sIIIQQQQQII16s", koly, 0, b"koly", 4, 512, 1, 0, 0, xml_off, 0, 0, 1, 1, uuid.uuid4().bytes)
    koly[80:216] = checksum(data_crc)
    struct.pack_into(">QQ", koly, 216, xml_off, len(plist))
    koly[352:488] = checksum(master)
    struct.pack_into(">IQ", koly, 488, 2, sectors)
    return bytes(out + koly)


def make_dmg(zip_path: str, dmg_path: str, volname: str, applications_link: bool = True) -> None:
    root = tree_from_zip(zip_path)
    if applications_link and "Applications" not in root.children:
        root.children["Applications"] = Node("Applications", "link", 0o120755, b"/Applications", mac_time())
    disk = build_hfs(root, volname)
    with open(dmg_path, "wb") as f:
        f.write(build_udzo(disk, "Apple_HFS"))


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("zip")
    ap.add_argument("dmg")
    ap.add_argument("--volname", default="Xenon AI")
    ap.add_argument("--no-applications-link", action="store_true")
    a = ap.parse_args()
    make_dmg(a.zip, a.dmg, a.volname, not a.no_applications_link)
    print(f"wrote {a.dmg}")


if __name__ == "__main__":
    main()
