# Rockstar Roofing — Landing Page

Single-page website for **Rockstar Roofing, Inc.** — a South Florida roofing contractor serving Dade, Broward & Palm Beach counties.

Everything lives in one self-contained [`index.html`](index.html) — no build step, no dependencies. Just open it in a browser or deploy it anywhere static.

## Sections

1. **Promo banner** — dismissible Spring Roof Special bar
2. **Navigation** — sticky nav with dropdowns + mobile drawer
3. **Hero** — background video, animated flip headline, About drawer
4. **Roof Types** — scrollable tile gallery with lightbox
5. **Services** — horizontal service cards
6. **Reviews** — ReputationHub review widget
7. **Feature cards** — 24-years experience + roof repair
8. **Roof Visualizer** — interactive swatch picker (Westlake / Drexel / GAF)
9. **Contact** — embedded map, hours, live "Open Now" badge
10. **Quote popup** — multi-step quiz lead form
11. **GTranslate** — EN / ES / PT language switcher

## Contact

- **Phone:** (954) 559-1847
- **Email:** ct@rockstarfl.com
- **Address:** 13791 NW 19 CT, Pembroke Pines, FL 33028

## Deploy

### GitHub Pages
Settings → Pages → Branch: `main` → `/ (root)`. The site publishes at `https://<user>.github.io/rockstar-roofing/`.

### Quote form integration
The quote popup logs submissions to the console. To capture leads, set your webhook URL in the `showThanks()` function inside `index.html` (search for `YOUR_GHL_WEBHOOK_URL`).
