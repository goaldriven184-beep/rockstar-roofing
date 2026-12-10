# Rockstar Roofing — Website

Static site for **Rockstar Roofing, Inc.** (Pembroke Pines, FL), migrated from GoHighLevel.
Served by Caddy on Railway; built by one dependency-free Node script.

## Pages

| URL | Source | Indexed | Linked from the homepage |
| --- | --- | --- | --- |
| `/` | `src/pages/index.html` | yes | — |
| `/manufacturers` | `src/pages/manufacturers.html` | yes (in `sitemap.xml`) | no |
| `/before-and-after` | `src/pages/before-and-after.html` | yes (in `sitemap.xml`) | no |
| `/reviews` | `src/pages/reviews.html` | no (`noindex`, direct link for customers) | no |

The homepage works as a landing page: its navigation only scrolls to sections or dials the phone.
The content pages are not linked from it, so visitors do not wander off, but they are listed in
`sitemap.xml` so search engines find and index them. Every page gets the same HTML whoever asks for it.

## Layout

```
src/pages/      one HTML file per page
src/partials/   nav.html (shared header), head.html (fonts, favicon)
src/css/        inlined into each page at build time
src/js/         served from /assets/js with a content-hash query string
public/         copied as-is (optimised images and hero video)
build.mjs       src + public -> dist (also writes sitemap.xml, robots.txt, FAQ structured data)
Caddyfile       compression, caching, clean URLs, 404
Dockerfile      build with Node, serve with Caddy
```

## Develop

```bash
npm run dev
```

Builds to `dist/` and serves it on http://localhost:8080.

## Configuration

- `SITE_URL` (build variable, default `https://rockstarfl.com`): the domain used in canonical
  links, `sitemap.xml`, `robots.txt` and structured data. Set it on the Railway service if the
  live domain is different.
- Quote popup leads: set `QUOTE_WEBHOOK_URL` in `src/js/home.js` to a GoHighLevel inbound webhook.
  The popup opens from any element with a `data-rq-open` attribute.
- New photos: paste the GHL media URL into the source, then run
  `python3 scripts/localize-assets.py` to download, compress and re-link it.

## Still hosted elsewhere

- Reviews widget on the homepage (GoHighLevel Reputation, `reputationhub.site`)
- Roof visualizer on `/before-and-after` (separate Railway app)
- Language switcher (GTranslate), map (Google My Maps), fonts (Google Fonts)
