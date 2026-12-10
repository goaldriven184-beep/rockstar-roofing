# Rockstar Roofing — Website

Static site for **Rockstar Roofing, Inc.** (Pembroke Pines, FL), migrated from GoHighLevel.
Served by Caddy on Railway; built by one dependency-free Node script.

## Pages

| URL | Source | Indexed |
| --- | --- | --- |
| `/` | `src/pages/index.html` | yes |
| `/roof-replacement`, `/roof-repair`, `/roof-inspection`, `/roof-maintenance`, `/residential-roofing`, `/commercial-roofing` | `src/content/pages.mjs` | yes |
| `/tile-roofing`, `/shingle-roofing`, `/metal-roofing` | `src/content/pages.mjs` | yes |
| `/service-areas` | `src/content/pages.mjs` | yes |
| `/manufacturers` | `src/pages/manufacturers.html` | yes |
| `/before-and-after` | `src/pages/before-and-after.html` | yes |
| `/reviews` | `src/pages/reviews.html` | no (`noindex`, direct link for customers) |

The top navigation keeps the site feeling like one landing page: it only scrolls to homepage
sections or dials the phone. Other pages are reached through the footer, links inside the copy,
the product sheet and `sitemap.xml`. Every call to action is a phone link; there are no forms.

Content pages are entries in `src/content/pages.mjs`, rendered through one template in
`build.mjs`. Each gets a single `h1`, `h2` sections, `h3` sub-points, breadcrumbs, Service,
BreadcrumbList and FAQPage structured data, and related links. To add a page, add an entry and
link it from `src/partials/footer.html`.

Pressing a roof card or color swatch opens the product sheet (`src/js/sheet.js`), which holds the
wind rating, approvals and warranty for each product line.

## Layout

```
src/pages/      one HTML file per page
src/partials/   nav.html (shared header), footer.html (site links), head.html (font, favicon)
src/content/    pages.mjs (content pages and color lists), img-sizes.json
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
- New photos: paste the GHL media URL into the source, then run
  `python3 scripts/localize-assets.py` to download, compress and re-link it.

## Still hosted elsewhere

- Reviews widget on the homepage (GoHighLevel Reputation, `reputationhub.site`)
- Roof visualizer on `/before-and-after` (separate Railway app)
- Language switcher (GTranslate), map (Google My Maps)
- Fonts on `/reviews` only (Google Fonts); every other page uses the Inter file in `public/assets/fonts`
