// Static build: src/ + public/ -> dist/
// Usage: node build.mjs            (SITE_URL env sets the canonical domain)
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { PAGES as CORE_PAGES, COLORS } from './src/content/pages.mjs';
import { CITY_PAGES, CORE_CITIES } from './src/content/cities.mjs';

const PAGES = [...CORE_PAGES, ...CITY_PAGES];

const SITE_URL = (process.env.SITE_URL || 'https://rockstarfl.com').replace(/\/+$/, '');
const SRC = 'src', OUT = 'dist';

// Pages listed in sitemap.xml. The top navigation stays a single landing page; the
// footer, in-page links and this sitemap are how visitors and crawlers reach the rest.
const SITEMAP = [
  { path: '/', priority: '1.0' },
  ...PAGES.map((p) => ({ path: `/${p.slug}`, priority: p.kind === 'city' ? '0.7' : '0.8' })),
  { path: '/manufacturers', priority: '0.8' },
  { path: '/before-and-after', priority: '0.6' },
];

const read = (p) => readFileSync(p, 'utf8');
const hash = (s) => createHash('sha1').update(s).digest('hex').slice(0, 8);

const minCss = (css) => css
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s+/g, ' ')
  .replace(/\s*([{};,>])\s*/g, '$1')
  .replace(/;}/g, '}')
  .trim();

const decode = (s) => s
  .replace(/<[^>]+>/g, '')
  .replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&middot;/g, '·')
  .replace(/\s+/g, ' ').trim();

// FAQPage structured data is generated from the FAQ markup so the two never drift.
function faqSchema(html) {
  const re = /<button class="faq-q"[^>]*>\s*<span>([\s\S]*?)<\/span>[\s\S]*?<div class="faq-a">([\s\S]*?)<\/div>/g;
  const items = [];
  for (const m of html.matchAll(re)) {
    items.push({
      '@type': 'Question',
      name: decode(m[1]),
      acceptedAnswer: { '@type': 'Answer', text: decode(m[2]) },
    });
  }
  const reDetails = /<details class="hp-faq-item"[^>]*><summary><h3>([\s\S]*?)<\/h3><\/summary><p>([\s\S]*?)<\/p><\/details>/g;
  for (const m of html.matchAll(reDetails)) {
    items.push({ '@type': 'Question', name: decode(m[1]), acceptedAnswer: { '@type': 'Answer', text: decode(m[2]) } });
  }
  if (!items.length) return '';
  const data = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items };
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'assets/js'), { recursive: true });
cpSync('public', OUT, { recursive: true });

// JS: copied as-is, referenced with a content hash so it can be cached forever.
const jsVersion = {};
for (const f of readdirSync(join(SRC, 'js'))) {
  const code = read(join(SRC, 'js', f));
  jsVersion[f] = hash(code);
  writeFileSync(join(OUT, 'assets/js', f), code);
}

const partial = (name) => read(join(SRC, 'partials', `${name}.html`)).trim();

const IMG_SIZES = JSON.parse(read(join(SRC, 'content/img-sizes.json')));
const escAttr = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const LABELS = { manufacturers: 'Manufacturers we install', ...Object.fromEntries(PAGES.map((p) => [p.slug, p.label])) };
const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
const PHONE_ICON = '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 2.5C2 8.3 5.7 12 11.5 12l.5-2.5-2.5-.5-.8 1a6.6 6.6 0 01-3.2-3.2l1-.8L6 3.5 3.5 2.7 2 2.5z"/></svg>';

function swatches(key) {
  const items = COLORS[key];
  const cards = items.map(([series, name, id]) => {
    const img = `/assets/img/${id}.webp`;
    return `<button type="button" class="pg-swatch" data-ps-series="${series}" data-ps-name="${name}" data-ps-img="${img}">` +
      `<img src="/assets/img/${id}-thumb.webp" alt="${series} in ${name}" width="160" height="120" loading="lazy" decoding="async">` +
      `<span>${name}<small>${series}</small></span></button>`;
  }).join('');
  return `<div class="pg-swatches"><p class="pg-swatches-label">${items.length} colors we install. Press one for its full details.</p><div class="pg-swatches-grid">${cards}</div></div>`;
}

// One template for every content page: a single h1, h2 sections, h3 sub-points.
function contentPage(p) {
  const url = `{{SITE_URL}}/${p.slug}`;
  const img = `/assets/img/${p.img}.webp`;
  const [w, h] = IMG_SIZES[img] || [1200, 900];
  const business = { '@id': '{{SITE_URL}}/#business' };
  const schema = [
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: '{{SITE_URL}}/' },
        { '@type': 'ListItem', position: 2, name: p.label, item: url },
      ],
    },
    p.kind === 'area'
      ? { '@context': 'https://schema.org', '@type': 'WebPage', name: p.h1, url, about: business }
      : {
        '@context': 'https://schema.org', '@type': 'Service', name: p.label, serviceType: p.kind === 'city' ? 'Roofing' : p.label, url,
        description: p.desc, provider: business,
        areaServed: p.kind === 'city'
          ? { '@type': 'City', name: `${p.city}, FL` }
          : [...CORE_CITIES.map((c) => ({ '@type': 'City', name: `${c}, FL` })), 'Broward County, FL', 'Miami-Dade County, FL', 'Palm Beach County, FL'],
      },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: p.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ];
  const body = p.body.replace('<!--@colors-->', () => (p.colors ? swatches(p.colors) : ''));
  const usesSheet = Boolean(p.colors);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escAttr(p.title)}</title>
  <meta name="description" content="${escAttr(p.desc)}">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escAttr(p.title)}">
  <meta property="og:description" content="${escAttr(p.desc)}">
  <meta property="og:url" content="${url}">
  <meta property="og:site_name" content="Rockstar Roofing">
  <meta property="og:image" content="{{SITE_URL}}${img}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#4a90c4">
  ${schema.map(jsonLd).join('\n  ')}
  <!--@head-->
  <link rel="preload" as="image" href="${img}" fetchpriority="high">
  <!--@css nav content${usesSheet ? ' sheet' : ''} footer-->
</head>
<body class="has-bar">

<!--@include nav-->

<main class="pg">
  <nav class="pg-crumbs" aria-label="Breadcrumb">
    <ol><li><a href="/">Home</a></li><li aria-current="page">${p.label}</li></ol>
  </nav>

  <header class="pg-hero">
    <div>
      <h1>${p.h1}</h1>
      <p class="pg-lead">${p.lead}</p>
      <div class="pg-actions">
        <a class="pg-call" href="tel:+19545591847">${PHONE_ICON}Call (954) 559-1847</a>
        <span class="pg-actions-note">Free estimates, Monday to Friday 8am to 6pm</span>
      </div>
      <p class="pg-proof"><span aria-hidden="true">★★★★★</span> <strong>5.0</strong> on Google from 663 reviews</p>
    </div>
    <figure class="pg-photo">
      <img src="${img}" alt="${escAttr(p.imgAlt)}" width="${w}" height="${h}" fetchpriority="high">
    </figure>
  </header>

  <dl class="pg-facts">
    ${p.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
  </dl>

  <div class="pg-cols">
    <article class="pg-body">${body}
    </article>

    <aside class="pg-rail" aria-label="Contact Rockstar Roofing">
      <div class="pg-card">
        <p class="pg-card-title">Talk to a roofer, not a form</p>
        <p>Tell us what is going on with your roof. You get a straight answer and a free estimate, with no pressure to sign.</p>
        <a class="pg-card-call" href="tel:+19545591847">(954) 559-1847</a>
        <ul>
          <li>Monday to Friday, 8am to 6pm</li>
          <li>24-hour response for storm emergencies</li>
          <li>Licensed and insured, CCC1333039</li>
        </ul>
      </div>
      <div class="pg-rail-links">
        <p>Related</p>
        <ul>${p.related.slice(0, 4).map((s) => `<li><a href="/${s}">${LABELS[s]}</a></li>`).join('')}</ul>
      </div>
    </aside>
  </div>

  <section class="pg-faq" aria-labelledby="faq-title">
    <h2 id="faq-title">Questions people ask us</h2>
    ${p.faqs.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary><h3>${q}</h3></summary><p>${a}</p></details>`).join('\n    ')}
  </section>

  <section class="pg-related" aria-labelledby="related-title">
    <h2 id="related-title">Keep reading</h2>
    <ul>${p.related.map((s) => `<li><a href="/${s}">${LABELS[s]}</a></li>`).join('')}</ul>
  </section>
</main>

<a class="pg-bar" href="tel:+19545591847">Call (954) 559-1847</a>

<!--@include footer-->

<script src="/assets/js/nav.js" defer></script>
${usesSheet ? '<script src="/assets/js/sheet.js" defer></script>\n' : ''}
</body>
</html>
`;
}

function render(html) {
  return html
    .replace('<!--@faq-schema-->', () => faqSchema(html))
    .replace(/<!--@head-->/g, () => partial('head'))
    .replace(/<!--@include (\w+)-->/g, (_, n) => partial(n))
    .replace(/<!--@css ([\w -]+)-->/g, (_, names) =>
      `<style>${names.trim().split(/\s+/).map((n) => minCss(read(join(SRC, 'css', `${n}.css`)))).join('')}</style>`)
    .replace(/(\/assets\/js\/([\w-]+\.js))"/g, (m, url, name) =>
      jsVersion[name] ? `${url}?v=${jsVersion[name]}"` : m)
    .replace(/\{\{SITE_URL\}\}/g, SITE_URL);
}

for (const f of readdirSync(join(SRC, 'pages'))) {
  writeFileSync(join(OUT, f), render(read(join(SRC, 'pages', f))));
}
for (const p of PAGES) {
  writeFileSync(join(OUT, `${p.slug}.html`), render(contentPage(p)));
}

// Sitemap. lastmod is the day a page's main content last changed, tracked by content hash in
// src/content/lastmod.json (committed), so unchanged pages keep their date between builds.
const today = new Date().toISOString().slice(0, 10);
const LASTMOD_FILE = 'src/content/lastmod.json';
let lastmod = {};
try { lastmod = JSON.parse(readFileSync(LASTMOD_FILE, 'utf8')); } catch { /* first build */ }
const xmlEsc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const entries = SITEMAP.map((p) => {
  const html = readFileSync(join(OUT, p.path === '/' ? 'index.html' : `${p.path.slice(1)}.html`), 'utf8');
  const main = (html.match(/<main[\s\S]*<\/main>/) || [html])[0].replace(/\?v=[0-9a-f]{8}/g, '');
  const h = hash(main);
  if (!lastmod[p.path] || lastmod[p.path].hash !== h) lastmod[p.path] = { hash: h, date: today };
  const images = [...new Set([...main.matchAll(/<img[^>]+src="(\/assets\/img\/[^"]+)"/g)].map((m) => m[1]))]
    .filter((src) => !/-thumb\.|logo\.webp/.test(src)).slice(0, 20);
  return `  <url>\n    <loc>${SITE_URL}${p.path}</loc>\n    <lastmod>${lastmod[p.path].date}</lastmod>\n` +
    images.map((src) => `    <image:image><image:loc>${xmlEsc(SITE_URL + src)}</image:loc></image:image>\n`).join('') + '  </url>';
});
try { writeFileSync(LASTMOD_FILE, JSON.stringify(Object.fromEntries(SITEMAP.map((p) => [p.path, lastmod[p.path]])), null, 1) + '\n'); } catch { /* read-only build */ }
writeFileSync(join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n` +
  entries.join('\n') + `\n</urlset>\n`);
writeFileSync(join(OUT, 'robots.txt'), `# Rockstar Roofing, Inc.\n# Every public page may be crawled. /reviews carries a noindex tag and must stay crawlable for it to be seen.\nUser-agent: *\nAllow: /\nDisallow: /404\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

console.log(`Built ${readdirSync(OUT).filter((f) => f.endsWith('.html')).length} pages for ${SITE_URL}`);
