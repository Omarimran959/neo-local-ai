# XENON AI

The official download website for XENON AI, an independent project by Omar Imran.

Static HTML, CSS and JavaScript. There is no framework, no build step, no
server code and no environment variables. This repository contains the public
website and distributable app packages only. Each installed app runs the AI
models on its own computer. Conversations and personal memory are never hosted
here.

The current release is 2.0.0: an early-access Apple silicon Mac app and a
Windows x64 preview with a guided EXE installer. Both include saved
conversations, Model hub, prompt plugins, local integrations, appearance
settings and the opt-in local API. Qwen3.5 4B is an optional, checksum-verified
2.74 GB Model hub download. Media engines and weights are separate downloads.
Obsidian memory is available on Mac only. Model and runtime attributions are
listed in credits.html and included with the app. Packaging checks do not
guarantee error-free operation on every computer.

> The 2.0.0 packages in `downloads/` were built before the rename. Their file
> names, installer product name, install folder and in-app screenshots still
> say "Neo Local AI" until the app is rebuilt. Renaming the files here would
> break their published SHA-256 checksums.

## Home page (built, do not hand-edit)

Since 2026-12-03 the home page is the animated site whose source lives in
`AXIOM-phase1/xenon-web/` (Next.js, static export). `index.html`, `404.html`,
`404/`, `_not-found/`, `_next/`, `index.txt` and the `__next.*` files are its
build output. To change the home page, edit `xenon-web/`, run
`npm run build`, and copy `xenon-web/out/*` here.

The other pages (`about.html`, `about-ai.html`, `credits.html`,
`studio.html`) and `downloads/` are still the hand-written static site; the
new home page links to them.

## Hosting

### Cloudflare Pages (target)

Connect this repository in the Cloudflare dashboard
(Workers & Pages → Create → Pages → Connect to Git) with:

| Setting | Value |
| --- | --- |
| Framework preset | None |
| Build command | *(leave empty)* |
| Build output directory | `/` |
| Root directory | `/` |
| Environment variables | none |

`_headers` sets security and cache headers on Pages. Pages serves pages without
the `.html` suffix (`/about.html` redirects to `/about`); links still work.

Live at https://getxenonai.pages.dev/ (Cloudflare Pages project `getxenonai`,
direct upload, not Git-connected; deploy with `../xenon-web/deploy.ps1`). This
branch `xenon-ai-cloudflare` is the record of what is live: push it after each
deploy. `404.html` is the not-found page; without it Pages would answer
unknown URLs with the home page. The old project `xenon-ai`
(xenon-ai-eqy.pages.dev) was deleted on 2026-12-04.

### GitHub Pages (old site, retired)

`main` is served by GitHub Pages at https://neolocalai.isroot.in/ (set by
`CNAME`). Since 2026-12-04 every page there, and any unknown path via its
`404.html`, forwards to the same page on getxenonai.pages.dev; the old site
files are in `main`'s history.

Canonical URLs, Open Graph tags, `robots.txt` and `sitemap.xml` use the
Cloudflare address with clean URLs (`/about`, not `/about.html`). If a custom
domain is ever added, replace `https://getxenonai.pages.dev/` in
`xenon-web/lib/xenon.ts`, `xenon-web/app/layout.tsx` and:

```
index.html, about.html, about-ai.html, credits.html, studio.html,
robots.txt, sitemap.xml
```

Google chooses indexing and displayed results; this configuration does not
guarantee a search ranking.

## Preview locally

Any static file server works, for example:

```
python -m http.server 8080
```

then open http://localhost:8080/.
