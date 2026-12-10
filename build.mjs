// Static build: src/ + public/ -> dist/
// Usage: node build.mjs            (SITE_URL env sets the canonical domain)
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { PAGES as CORE_PAGES, COLORS } from './src/content/pages.mjs';
import { CITY_PAGES, CORE_CITIES } from './src/content/cities.mjs';
import { LEGAL_PAGES } from './src/content/legal.mjs';
import { SALES_PAGES } from './src/content/sales.mjs';
import { POSTS_A } from './src/content/blog.a.mjs';
import { POSTS_B } from './src/content/blog.b.mjs';
import { RELATED, NEXT_STEP, OFFICIAL, autolink } from './src/content/links.mjs';
// Later guide batches are optional so a missing file never breaks the build.
const POSTS_C = await import('./src/content/blog.c.mjs').then((m) => m.POSTS_C).catch(() => []);
const POSTS_D = await import('./src/content/blog.d.mjs').then((m) => m.POSTS_D).catch(() => []);
import { ES, ES_PATTERNS } from './src/i18n/es.mjs';
import { PAGES_ES_A } from './src/content/pages.es.a.mjs';
import { PAGES_ES_B } from './src/content/pages.es.b.mjs';
import { CITY_PAGES_ES } from './src/content/cities.es.mjs';

const PAGES = [...CORE_PAGES, ...CITY_PAGES];
const POSTS = [...POSTS_A, ...POSTS_B, ...POSTS_C, ...POSTS_D];
import { JOBS, STATS } from './src/content/jobstats.mjs';
// The company's public Google My Maps map of completed jobs.
const MYMAP_ID = '1zU9CAPQlaOzWDZs-_nHgT-RuLzzju_k';
const MYMAP_VIEW = `https://www.google.com/maps/d/viewer?mid=${MYMAP_ID}`;
const MYMAP_EMBED = `https://www.google.com/maps/d/embed?mid=${MYMAP_ID}&ehbc=2E312F`;

// Rating and review count, refreshed by scripts/update-reviews.mjs before each production build.
const REVIEWS = JSON.parse(readFileSync('src/content/reviews.json', 'utf8'));
const REVIEW_VARS = {
  RATING: Number(REVIEWS.rating).toFixed(1),
  REVIEWS: REVIEWS.count.toLocaleString('en-US'),
  REVIEWS_RAW: String(REVIEWS.count),
};
const reviewText = (s) => s.replace(/\{\{(RATING|REVIEWS|REVIEWS_RAW)\}\}/g, (_, k) => REVIEW_VARS[k]);
// The Spanish dictionary is keyed on the English text as built, so it gets the same numbers.
for (const [k, v] of Object.entries(ES)) {
  const k2 = reviewText(k);
  if (k2 !== k) { delete ES[k]; ES[k2] = reviewText(v); }
}
// Spanish text for each content page, keyed by slug. Images, links and structure come from the English page.
const ES_PAGES = Object.fromEntries([...PAGES_ES_A, ...PAGES_ES_B, ...CITY_PAGES_ES].map((p) => [p.slug, p]));

const SITE_URL = (process.env.SITE_URL || 'https://rockstarfl.com').replace(/\/+$/, '');
const SRC = 'src', OUT = 'dist';

// Pages listed in sitemap.xml. The top navigation stays a single landing page; the
// footer, in-page links and this sitemap are how visitors and crawlers reach the rest.
const SITEMAP = [
  { path: '/', priority: '1.0' },
  ...PAGES.map((p) => ({ path: `/${p.slug}`, priority: p.kind === 'city' ? '0.7' : '0.8' })),
  { path: '/manufacturers', priority: '0.8' },
  { path: '/before-and-after', priority: '0.6' },
  { path: '/es', priority: '0.9' },
  ...PAGES.filter((p) => ES_PAGES[p.slug]).map((p) => ({ path: `/es/${p.slug}` })),
  ...LEGAL_PAGES.map((p) => ({ path: `/${p.slug}`, priority: '0.3' })),
  ...SALES_PAGES.map((p) => ({ path: `/${p.slug}` })),
  { path: '/pembroke-falls' },
  { path: '/blog' },
  ...POSTS.map((p) => ({ path: `/blog/${p.slug}` })),
  { path: '/sitemap', priority: '0.3' },
];

const KNOWN = new Set(SITEMAP.map((s) => s.path));
const short = (t) => t.replace(/ \| Rockstar Roofing$/, '').replace(/^Rockstar Roofing \| /, '');
const LABEL = new Map([
  ['/', 'Home'], ['/before-and-after', 'Roof visualizer'], ['/manufacturers', 'Manufacturers we install'], ['/blog', 'Roofing guides'],
  ['/pembroke-falls', 'Our Pembroke Falls roofs'],
  ...PAGES.map((p) => [`/${p.slug}`, p.label]),
  ...SALES_PAGES.map((p) => [`/${p.slug}`, short(p.title)]),
  ...POSTS.map((p) => [`/blog/${p.slug}`, short(p.title)]),
]);
const linkList = (paths) => paths.filter((h) => KNOWN.has(h)).map((h) => `<li><a href="${h}">${LABEL.get(h) || h}</a></li>`).join('');
const officialList = (key) => (OFFICIAL[key] || []).map((o) =>
  `<li><a href="${o.href}" target="_blank" rel="noopener">${o.label}</a><span>${o.note}</span></li>`).join('');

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
const LABELS_ES = { manufacturers: 'Fabricantes que instalamos', ...Object.fromEntries(Object.values(ES_PAGES).map((p) => [p.slug, p.label])) };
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
// Topic clusters: each guide names the service page it supports (its pillar). Service pages
// link down to their guides and guides link up, so long-tail wins lend weight to the head terms.
const PILLAR_OF = {
  'florida-15-year-roof-rule': 'roof-inspection', 'tile-vs-shingle-vs-metal-roof': 'roof-replacement',
  'repair-or-replace-roof': 'roof-repair', 'roof-checklist-after-hurricane': 'roof-repair',
  'pembroke-falls-roof-colors': 'tile-roofing', 'miami-dade-noa-roofing': 'roof-replacement',
  'make-roof-last-longer': 'roof-maintenance',
};
const pillarOf = (post) => post.pillar || PILLAR_OF[post.slug];
const guidesFor = (p) => {
  const own = POSTS.filter((g) => pillarOf(g) === p.slug);
  // City pages get the local guides (permits, cost, HOA, Pembroke Falls).
  const local = p.kind === 'city' ? POSTS.filter((g) => /pembroke|permit|cost|hoa/.test(g.slug)) : [];
  return [...new Set([...own, ...local])].slice(0, 4);
};
function guidesBlock(p) {
  const g = guidesFor(p), next = NEXT_STEP[p.slug], off = officialList(p.slug);
  return `${next && KNOWN.has(next) ? `
  <aside class="pg-next"><p>Next step</p><a href="${next}">${LABEL.get(next)}<span aria-hidden="true">→</span></a></aside>` : ''}${off ? `
  <section class="pg-official" aria-labelledby="official-title">
    <h2 id="official-title">Official sources</h2>
    <ul>${off}</ul>
  </section>` : ''}${g.length ? `
  <section class="pg-guides" aria-labelledby="guides-title">
    <h2 id="guides-title">Guides on this topic</h2>
    <ul>${g.map((x) => `<li><a href="/blog/${x.slug}"><strong>${short(x.title)}</strong><span>${x.lead}</span></a></li>`).join('')}</ul>
  </section>` : ''}
`;
}

function contentPage(p, lang = 'en') {
  const es = lang === 'es';
  const labels = es ? LABELS_ES : LABELS;
  const url = `{{SITE_URL}}${es ? '/es' : ''}/${p.slug}`;
  const hasEs = Boolean(ES_PAGES[p.slug]);
  const img = `/assets/img/${p.img}.webp`;
  const [w, h] = IMG_SIZES[img] || [1200, 900];
  const business = { '@id': '{{SITE_URL}}/#business' };
  const schema = [
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: es ? 'Inicio' : 'Home', item: `{{SITE_URL}}/${es ? 'es' : ''}` },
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
  const body = (es ? p.body : autolink(p.body, `/${p.slug}`, KNOWN, 4)).replace('<!--@colors-->', () => (p.colors ? swatches(p.colors) : ''));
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
  ${hasEs ? `<link rel="alternate" hreflang="en" href="{{SITE_URL}}/${p.slug}">
  <link rel="alternate" hreflang="es" href="{{SITE_URL}}/es/${p.slug}">
  <link rel="alternate" hreflang="x-default" href="{{SITE_URL}}/${p.slug}">
  ${es ? '' : langRedirect(`/es/${p.slug}`)}` : ''}
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escAttr(p.title)}">
  <meta property="og:description" content="${escAttr(p.desc)}">
  <meta property="og:url" content="${url}">
  <meta property="og:site_name" content="Rockstar Roofing">
  <!--@og ${es ? 'es/' : ''}${p.slug}-->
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
      <p class="pg-proof"><span aria-hidden="true">★★★★★</span> <strong>{{RATING}}</strong> from {{REVIEWS}} customer reviews</p>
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
        <ul>${p.related.slice(0, 4).map((s) => `<li><a href="/${s}">${labels[s]}</a></li>`).join('')}</ul>
      </div>
    </aside>
  </div>

  <section class="pg-faq" aria-labelledby="faq-title">
    <h2 id="faq-title">Questions people ask us</h2>
    ${p.faqs.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary><h3>${q}</h3></summary><p>${a}</p></details>`).join('\n    ')}
  </section>

${es ? '' : guidesBlock(p)}
  <section class="pg-related" aria-labelledby="related-title">
    <h2 id="related-title">Keep reading</h2>
    <ul>${p.related.map((s) => `<li><a href="/${s}">${labels[s]}</a></li>`).join('')}</ul>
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

// Privacy, terms and accessibility share one plain template.
function legalPage(p) {
  const url = `{{SITE_URL}}/${p.slug}`;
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
  <!--@og home-->
  <meta name="theme-color" content="#4a90c4">
  ${jsonLd({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: p.title, description: p.desc, inLanguage: 'en-US',
      isPartOf: { '@id': '{{SITE_URL}}/#website' }, publisher: { '@id': '{{SITE_URL}}/#business' } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: '{{SITE_URL}}/' },
      { '@type': 'ListItem', position: 2, name: p.h1 || p.title.split(' | ')[0], item: url }] }] })}
  <!--@head-->
  <!--@css nav content footer-->
</head>
<body class="has-bar">

<!--@include nav-->

<main class="pg">
  <nav class="pg-crumbs" aria-label="Breadcrumb">
    <ol><li><a href="/">Home</a></li><li aria-current="page">${p.label}</li></ol>
  </nav>
  <article class="pg-legal">
    <h1>${p.h1}</h1>
    <p class="pg-legal-date">Last updated ${p.updated}</p>
    <p class="pg-lead">${p.lead}</p>
    <div class="pg-body">${p.body}</div>
  </article>
</main>

<a class="pg-bar" href="tel:+19545591847">Call (954) 559-1847</a>

<!--@include footer-->

<script src="/assets/js/nav.js" defer></script>
</body>
</html>
`;
}

// ── Spanish landing page ─────────────────────────────────────────────
// The English page is rendered first, then its text and labels are swapped using the
// dictionary in src/i18n/es.mjs. Anything missing from the dictionary stays in English
// and is listed at the end of the build.
const esMissing = new Set();
const norm = (s) => s.replace(/\s+/g, ' ').trim();
function esText(raw) {
  const key = norm(raw);
  if (!key || !/[A-Za-z]{2}/.test(key)) return raw;
  let out = ES[key];
  if (out === undefined) {
    for (const [src, to] of ES_PATTERNS) { const re = new RegExp(src); if (re.test(key)) { out = key.replace(re, to); break; } }
  }
  if (out === undefined) { esMissing.add(key); return raw; }
  return raw.replace(/^(\s*)[\s\S]*?(\s*)$/, (_, a, z) => a + out + z);
}
function toSpanish(html, { enPath = '/', home = false } = {}) {
  const parts = html.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->)/);
  return parts.map((part, i) => {
    if (i % 2) return home && /"@type":"FAQPage"/.test(part) ? '' : part;
    return part
      .replace(/>([^<>]+)</g, (_, t) => `>${esText(t)}<`)
      .replace(/\b(alt|aria-label|title|content)="([^"]*)"/g, (m, attr, v) => {
        if (attr === 'content' && (/^(https?:|#|width=|index)/.test(v) || !/ /.test(v))) return m;
        return `${attr}="${esText(v)}"`;
      })
      .replace(/<a ([^>]*?)href="\/([\w-]*)(#[\w-]+)?"/g, (m, pre, slug, frag) => {
        if (/data-lang=/.test(m)) return m;
        if (slug && !ES_PAGES[slug]) return m;
        return `<a ${pre}href="/es${slug ? `/${slug}` : ''}${frag || ''}"`;
      })
      .replace('data-lang="en" lang="en" href="/"', `data-lang="en" lang="en" href="${enPath}"`)
      .replace(/(data-lang="es" lang="es" href=")[^"]*"/, `$1/es${enPath === '/' ? '' : enPath}"`);
  }).join('')
    .replace('<html lang="en"', '<html lang="es"')
    .replace(`<link rel="canonical" href="${SITE_URL}/">`, `<link rel="canonical" href="${SITE_URL}/es">`)
    .replace(`<meta property="og:url" content="${SITE_URL}/">`, `<meta property="og:url" content="${SITE_URL}/es">`)
    .replace('"inLanguage":"en-US"', '"inLanguage":"es-US"')
    .replace(ogTags('home'), home ? ogTags('es') : ogTags('home'))
    .replace('</body>', `<script src="/assets/js/es.js?v=${jsVersion['es.js']}" defer></script>\n</body>`);
}

// Browser half: translates what scripts draw after load (roof cards, product sheet, open badge).
const unEnt = (s) => s.replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&middot;/g, '·').replace(/&rarr;/g, '→').replace(/&copy;/g, '©').replace(/&mdash;/g, '—').replace(/&ndash;/g, '–');
const esClient = `(function(){var D=${JSON.stringify(Object.fromEntries(Object.entries(ES).map(([k, v]) => [norm(unEnt(k)), unEnt(v)])))};
var P=[${ES_PATTERNS.map(([src, to]) => `[${new RegExp(src)},${JSON.stringify(unEnt(to))}]`).join(',')}];
function tr(s){var k=s.replace(/\\s+/g,' ').trim();if(!k)return null;var o=D[k];if(o===undefined){for(var i=0;i<P.length;i++){if(P[i][0].test(k)){o=k.replace(P[i][0],P[i][1]);break}}}
if(o===undefined||o===k)return null;return s.replace(/^(\\s*)[\\s\\S]*?(\\s*)$/,function(_,a,z){return a+o+z})}
var A=['alt','aria-label','title'];
function walk(n){if(n.nodeType===3){var t=tr(n.nodeValue);if(t!==null)n.nodeValue=t;return}
if(n.nodeType!==1||/^(SCRIPT|STYLE|IFRAME)$/.test(n.tagName))return;
for(var i=0;i<A.length;i++){var v=n.getAttribute(A[i]);if(v){var t2=tr(v);if(t2!==null)n.setAttribute(A[i],t2)}}
for(var c=n.firstChild;c;c=c.nextSibling)walk(c)}
var busy=false;
new MutationObserver(function(ms){if(busy)return;busy=true;for(var i=0;i<ms.length;i++){var m=ms[i];if(m.type==='characterData')walk(m.target);else for(var j=0;j<m.addedNodes.length;j++)walk(m.addedNodes[j])}busy=false}).observe(document.body,{childList:true,subtree:true,characterData:true});
walk(document.body)})();
`;
jsVersion['es.js'] = hash(esClient);
writeFileSync(join(OUT, 'assets/js', 'es.js'), esClient);

function langRedirect(to) { return `<script>(function(){try{if(!localStorage.getItem('rs-lang')&&/^es\\b/i.test(navigator.language||''))location.replace('${to}'+location.hash)}catch(e){}})();</script>`; }
const LANG_REDIRECT = langRedirect('/es');

// Share cards (scripts/og.mjs). Every page gets image, size, alt text and the large-card hint.
const OG = JSON.parse(readFileSync('src/content/og.json', 'utf8'));
// Share images load from the live domain; SHARE_IMAGE_BASE can point them elsewhere if ever needed.
const OG_BASE = (process.env.SHARE_IMAGE_BASE || SITE_URL).replace(/\/+$/, '');
function ogTags(key) {
  const c = OG[key] || OG.home;
  const alt = escAttr(c.alt);
  return [
    `<meta property="og:image" content="${OG_BASE}${c.src}">`,
    '<meta property="og:image:type" content="image/jpeg">',
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${alt}">`,
    `<meta property="og:locale" content="${key === 'es' || key.startsWith('es/') ? 'es_US' : 'en_US'}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:image" content="${OG_BASE}${c.src}">`,
    `<meta name="twitter:image:alt" content="${alt}">`,
  ].join('\n  ');
}

// Page list for the 404 page's "closest match" and quick links.
const PAGE_INDEX = JSON.stringify({
  en: [{ path: '/', label: 'Homepage' }, ...PAGES.map((p) => ({ path: `/${p.slug}`, label: p.label })),
    { path: '/manufacturers', label: 'Manufacturers we install' }, { path: '/before-and-after', label: 'Roof visualizer' },
    { path: '/reviews', label: 'Leave a review' }, ...LEGAL_PAGES.map((p) => ({ path: `/${p.slug}`, label: p.label }))],
  es: [{ path: '/es', label: 'Página principal' }, ...PAGES.filter((p) => ES_PAGES[p.slug]).map((p) => ({ path: `/es/${p.slug}`, label: ES_PAGES[p.slug].label })),
    { path: '/manufacturers', label: 'Fabricantes que instalamos' }, { path: '/before-and-after', label: 'Visualizador de techos' }],
  top: ['/', '/roof-replacement', '/roof-repair', '/roof-inspection', '/tile-roofing', '/shingle-roofing', '/metal-roofing', '/service-areas'],
}).replace(/</g, '\\u003c');

// ── Standalone landing pages (sales pages and Pembroke Falls) ─────────────
function landingShell({ slug, title, desc, og, photo, photoAlt, eyebrow, h1, sub, main, cta, schema = [], scripts = '' }) {
  const url = `{{SITE_URL}}/${slug}`;
  const img = photo.startsWith('/') ? photo : `/assets/img/${photo}.webp`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escAttr(title)}</title>
  <meta name="description" content="${escAttr(desc)}">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escAttr(title)}">
  <meta property="og:description" content="${escAttr(desc)}">
  <meta property="og:url" content="${url}">
  <meta property="og:site_name" content="Rockstar Roofing">
  <!--@og ${og || slug}-->
  <meta name="theme-color" content="#11283f">
  ${[{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: '{{SITE_URL}}/' },
    { '@type': 'ListItem', position: 2, name: eyebrow, item: url }] }, ...schema].map(jsonLd).join('\n  ')}
  <!--@head-->
  <link rel="preload" as="image" href="${img}" fetchpriority="high">
  <!--@css nav landing footer${scripts.includes('roof-check') ? ' home' : ''}-->
</head>
<body class="lp">
<!--@include lphead-->
<main id="main">
  <section class="lp-hero">
    <img src="${img}" alt="${escAttr(photoAlt || '')}" fetchpriority="high">
    <div class="lp-hero-in">
      <p class="lp-eyebrow">${eyebrow}</p>
      <h1>${h1}</h1>
      <p class="lp-sub">${sub}</p>
      <div class="lp-hero-actions">
        <a class="lp-btn" href="tel:+19545591847">Call (954) 559-1847</a>
        <p class="lp-proof"><b aria-hidden="true">★★★★★</b>{{RATING}} from {{REVIEWS}} customer reviews</p>
      </div>
    </div>
  </section>
${main}${RELATED[slug] ? `
  <section class="lp-sec lp-more">
    <h2>Keep reading</h2>
    <ul class="lp-more-list">${linkList(RELATED[slug])}</ul>${OFFICIAL[slug] ? `
    <h3>Official sources</h3>
    <ul class="lp-official">${officialList(slug)}</ul>` : ''}
  </section>` : ''}
  <section class="lp-cta">
    <h2>${cta}</h2>
    <p>Free estimates. Monday to Friday, 8am to 6pm. 24-hour response for storm emergencies.</p>
    <a class="lp-btn" href="tel:+19545591847">Call (954) 559-1847</a>
  </section>
</main>
<a class="lp-bar" href="tel:+19545591847">Call (954) 559-1847</a>
<!--@include footer-->
<script src="/assets/js/nav.js" defer></script>
${scripts}
</body>
</html>
`;
}

const salesPage = (p) => landingShell({
  ...p, photoAlt: '', main: p.body,
  scripts: p.roofCheck ? '<script src="/assets/js/roof-check.js" defer></script>' : '',
  schema: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: p.h1, url: `{{SITE_URL}}/${p.slug}`, description: p.desc, about: { '@id': '{{SITE_URL}}/#business' } }],
});

// Pembroke Falls: every roof from the company's completed-jobs map, by neighborhood.
function pembrokeFallsPage() {
  const { done, tile, metal } = STATS, byHood = STATS.hoods;
  const swatch = new Map([...COLORS.tile, ...COLORS.metal].map(([series, name, id]) => [name, { series, id }]));
  const withImg = STATS.colors.filter(([k]) => swatch.has(k.split('|')[1]));
  const noImg = STATS.colors.filter(([k]) => !swatch.has(k.split('|')[1]));
  const roofs = (n) => `${n} roof${n === 1 ? '' : 's'}`;
  const main = `
  <section class="lp-sec">
    <h2>Pembroke Falls, one roof at a time</h2>
    <ul class="pf-stats">
      <li><strong>${done}</strong><span>roofs finished in Pembroke Falls</span></li>
      <li><strong>${byHood.length}</strong><span>neighborhoods</span></li>
      <li><strong>${tile}</strong><span>tile roofs</span></li>
      <li><strong>${metal}</strong><span>standing seam metal roofs</span></li>
    </ul>
    <p class="lp-fine">${STATS.scheduled} more are sold and scheduled. Data from our own job map.</p>
  </section>
  <section class="lp-sec lp-sec-wash">
    <h2>The colors your neighbors chose</h2>
    <ul class="pf-colors">${withImg.map(([k, n]) => { const [type, name] = k.split('|'); const s = swatch.get(name);
      return `<li><img src="/assets/img/${s.id}-thumb.webp" alt="${escAttr(`${s.series} in ${name}`)}" width="160" height="120" loading="lazy" decoding="async"><p>${name}<small>${type} · ${roofs(n)}</small></p></li>`; }).join('')}</ul>
    <p class="pf-sub">Also chosen</p>
    <ul class="pf-chips">${noImg.map(([k, n]) => `<li>${k.split('|')[1]} · ${n}</li>`).join('')}</ul>
    <p class="lp-fine">Check with your association before you pick a color. Want to see one on your own house? Try the <a href="/before-and-after">roof visualizer</a>.</p>
  </section>
  <section class="lp-sec">
    <h2>See every roof on the map</h2>
    <div class="pf-map">
      <iframe data-consent-src="${MYMAP_EMBED}" title="Map of Rockstar Roofing jobs in Pembroke Falls" loading="lazy" referrerpolicy="no-referrer-when-downgrade" hidden></iframe>
      <div class="rs-map-ph"><button type="button" class="rs-map-load">Load Google Map</button><p>The map is provided by Google and may set cookies.</p></div>
    </div>
    <a class="pf-maplink" href="${MYMAP_VIEW}" target="_blank" rel="noopener">Open the full map in Google Maps</a>
  </section>
  <section class="lp-sec lp-sec-wash">
    <h2>Roofs by neighborhood</h2>
    <div class="pf-hoods">${byHood.map(([hood, n]) => `
      <details><summary><h3>${hood}</h3><span>${roofs(n)}${(sc => sc ? ` + ${sc} scheduled` : '')(JOBS.filter((j) => j.neighborhood === hood && !j.done).length)}</span></summary><ul>${JOBS.filter((j) => j.neighborhood === hood)
        .map((j) => `<li><b>${j.street}</b><span>${j.done ? `${j.color} ${j.type.toLowerCase()}` : '<em>Scheduled</em>'}</span></li>`).join('')}</ul></details>`).join('')}
    </div>
  </section>`;
  return landingShell({
    slug: 'pembroke-falls', og: 'pembroke-falls',
    title: `Pembroke Falls Roofing: ${done} Roofs Done | Rockstar Roofing`,
    desc: `Rockstar Roofing has finished ${done} tile and metal roofs in Pembroke Falls, Pembroke Pines. See every roof by neighborhood and color. Call (954) 559-1847.`,
    photo: '/assets/img/hero-tile-poster.webp', photoAlt: 'Aerial view of tile roofs in Pembroke Pines',
    eyebrow: 'Pembroke Falls · Pembroke Pines', h1: `${done} new roofs in Pembroke Falls.`,
    sub: 'Yours could be next. See what your neighbors chose, street by street.',
    main, cta: 'Ask for the roof your neighbor has',
    schema: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: `${done} new roofs in Pembroke Falls`, url: '{{SITE_URL}}/pembroke-falls',
      about: { '@id': '{{SITE_URL}}/#business' }, contentLocation: { '@type': 'Place', name: 'Pembroke Falls, Pembroke Pines, FL', hasMap: MYMAP_VIEW } }],
  });
}

// ── Blog ───────────────────────────────────────────────────────────────
const fmtDate = (d) => new Date(`${d}T12:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
function blogShell({ url, title, desc, og, head = '', body }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escAttr(title)}</title>
  <meta name="description" content="${escAttr(desc)}">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="{{SITE_URL}}${url}">
  <meta property="og:type" content="${url === '/blog' ? 'website' : 'article'}">
  <meta property="og:title" content="${escAttr(title)}">
  <meta property="og:description" content="${escAttr(desc)}">
  <meta property="og:url" content="{{SITE_URL}}${url}">
  <meta property="og:site_name" content="Rockstar Roofing">
  <!--@og ${og}-->
  <meta name="theme-color" content="#4a90c4">
  ${head}
  <!--@head-->
  <!--@css nav content blog footer-->
</head>
<body class="has-bar">
<!--@include nav-->
${body}
<a class="pg-bar" href="tel:+19545591847">Call (954) 559-1847</a>
<!--@include footer-->
<script src="/assets/js/nav.js" defer></script>
</body>
</html>
`;
}
const postCard = (p) => `<li class="bl-card"><a href="/blog/${p.slug}">
  <img src="/assets/img/${p.img}.webp" alt="" width="640" height="420" loading="lazy" decoding="async">
  <span class="bl-cat">${p.category}</span><h2>${p.h1}</h2><p>${p.lead}</p><span class="bl-more">${p.readMins} min read</span></a></li>`;
function blogIndex() {
  return blogShell({ url: '/blog', og: 'blog', title: 'Roofing Guides for South Florida Homeowners | Rockstar Roofing',
    desc: 'Plain answers on roof insurance, materials, storms and upkeep in South Florida, from a licensed Pembroke Pines roofing contractor.',
    head: jsonLd({ '@context': 'https://schema.org', '@type': 'Blog', name: 'Rockstar Roofing guides', url: '{{SITE_URL}}/blog', publisher: { '@id': '{{SITE_URL}}/#business' },
      blogPost: POSTS.map((p) => ({ '@type': 'BlogPosting', headline: p.h1, url: `{{SITE_URL}}/blog/${p.slug}`, datePublished: p.date })) }),
    body: `<main class="bl">
  <header class="bl-head">
    <p class="bl-eyebrow">Roofing guides</p>
    <h1>Straight answers about your roof</h1>
    <p>Insurance rules, materials, storms and upkeep, written for South Florida homes.</p>
  </header>
  <ul class="bl-grid">${POSTS.map(postCard).join('')}</ul>
</main>` });
}
function blogPost(p) {
  const url = `/blog/${p.slug}`;
  const more = [...new Set([...POSTS.filter((x) => x.slug !== p.slug && pillarOf(x) === pillarOf(p)), ...POSTS.filter((x) => x.slug !== p.slug && x.category === p.category), ...POSTS.filter((x) => x.slug !== p.slug)])].slice(0, 3);
  const [w, h] = IMG_SIZES[`/assets/img/${p.img}.webp`] || [1200, 800];
  return blogShell({ url, og: `blog/${p.slug}`, title: p.title, desc: p.desc,
    head: [jsonLd({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.h1, inLanguage: 'en-US', articleSection: p.category, speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.bl-lead'] }, description: p.desc, datePublished: p.date, dateModified: p.updated || p.date,
      image: `{{SITE_URL}}/assets/img/${p.img}.webp`, mainEntityOfPage: `{{SITE_URL}}${url}`, author: { '@id': '{{SITE_URL}}/#business' }, publisher: { '@id': '{{SITE_URL}}/#business' } }),
    jsonLd({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: '{{SITE_URL}}/' }, { '@type': 'ListItem', position: 2, name: 'Guides', item: '{{SITE_URL}}/blog' },
      { '@type': 'ListItem', position: 3, name: p.h1, item: `{{SITE_URL}}${url}` }] }),
    jsonLd({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })].join('\n  '),
    body: `<main class="bl bl-post">
  <nav class="pg-crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><a href="/blog">Guides</a></li><li aria-current="page">${p.category}</li></ol></nav>
  <article>
    <header class="bl-post-head">
      <p class="bl-eyebrow">${p.category} · ${p.readMins} min read</p>
      <h1>${p.h1}</h1>
      <p class="bl-lead">${p.lead}</p>
      <p class="bl-meta">Rockstar Roofing · <time datetime="${p.date}">${fmtDate(p.date)}</time></p>
    </header>
    <figure class="bl-photo"><img src="/assets/img/${p.img}.webp" alt="${escAttr(p.imgAlt)}" width="${w}" height="${h}" fetchpriority="high"></figure>
    <div class="bl-body pg-body">${autolink(p.body, url, KNOWN, 6)}</div>
    <aside class="bl-call"><p class="bl-call-title">Questions about your roof?</p><p>Talk to a licensed roofer. Free estimates, no pressure.</p><a class="pg-call" href="tel:+19545591847">Call (954) 559-1847</a></aside>
    <section class="bl-faq pg-faq" aria-labelledby="faq-title"><h2 id="faq-title">Quick answers</h2>
      ${p.faqs.map(([q, a]) => `<details><summary><h3>${q}</h3></summary><p>${a}</p></details>`).join('\n      ')}
    </section>
  </article>
  <section class="bl-more-sec" aria-labelledby="more-title"><h2 id="more-title">Keep reading</h2><ul class="bl-grid">${more.map(postCard).join('')}</ul></section>
</main>` });
}

function render(html) {
  return html
    .replace('<!--@faq-schema-->', () => faqSchema(html))
    .replace('<!--@lang-redirect-->', () => LANG_REDIRECT)
    .replace('<!--@page-index-->', () => PAGE_INDEX)
    .replace(/<!--@og ([\w/-]+)-->/g, (_, k) => ogTags(k))
    .replace(/<!--@head-->/g, () => partial('head'))
    .replace(/<!--@include (\w+)-->/g, (_, n) => partial(n))
    .replace(/<!--@include (\w+)-->/g, (_, n) => partial(n))
    .replace(/<!--@css ([\w -]+)-->/g, (_, names) =>
      `<style>${names.trim().split(/\s+/).map((n) => minCss(read(join(SRC, 'css', `${n}.css`)))).join('')}</style>`)
    .replace(/(\/assets\/js\/([\w-]+\.js))"/g, (m, url, name) =>
      jsVersion[name] ? `${url}?v=${jsVersion[name]}"` : m)
    .replace(/<html lang="(\w+)">/, `<html lang="$1" data-reviews="${REVIEWS.count}">`)
    .replace(/\{\{SITE_URL\}\}/g, SITE_URL)
    .replace(/\{\{(RATING|REVIEWS|REVIEWS_RAW)\}\}/g, (_, k) => REVIEW_VARS[k]);
}

for (const f of readdirSync(join(SRC, 'pages'))) {
  writeFileSync(join(OUT, f), render(read(join(SRC, 'pages', f))));
}
mkdirSync(join(OUT, 'es'), { recursive: true });
for (const p of PAGES) {
  const t = ES_PAGES[p.slug];
  // English pages point their ES switch at their own translation.
  const en = render(contentPage(p)).replace(/(data-lang="es" lang="es" href=")\/es"/g, t ? `$1/es/${p.slug}"` : '$1/es"');
  writeFileSync(join(OUT, `${p.slug}.html`), en);
  if (t) {
    const before = new Set(esMissing);
    writeFileSync(join(OUT, 'es', `${p.slug}.html`), toSpanish(render(contentPage({ ...p, ...t }, 'es')), { enPath: `/${p.slug}` }));
    // Translated copy is not in the dictionary by design; only the homepage reports gaps.
    esMissing.clear(); before.forEach((s) => esMissing.add(s));
  }
}
for (const p of SALES_PAGES) writeFileSync(join(OUT, `${p.slug}.html`), render(salesPage(p)));
writeFileSync(join(OUT, 'pembroke-falls.html'), render(pembrokeFallsPage()));
mkdirSync(join(OUT, 'blog'), { recursive: true });
writeFileSync(join(OUT, 'blog.html'), render(blogIndex()));
for (const p of POSTS) writeFileSync(join(OUT, 'blog', `${p.slug}.html`), render(blogPost(p)));
for (const p of LEGAL_PAGES) {
  writeFileSync(join(OUT, `${p.slug}.html`), render(legalPage(p)));
}
writeFileSync(join(OUT, 'es.html'), toSpanish(readFileSync(join(OUT, 'index.html'), 'utf8'), { home: true }).replace(LANG_REDIRECT, ''));

// HTML sitemap: every public page on one screen, grouped, for visitors and crawlers alike.
{
  const titleOf = (path) => {
    const f = join(OUT, path === '/' ? 'index.html' : `${path.slice(1)}.html`);
    return decode((read(f).match(/<title>([^<]*)<\/title>/) || [, path])[1]).replace(/\s*\|\s*Rockstar Roofing$/, '').replace(/^Rockstar Roofing \|\s*/, '');
  };
  const group = (h, paths) => `<section class="sm-group"><h2>${h}</h2><ul>${paths.map((p) =>
    `<li><a href="${p}"${p.startsWith('/es') ? ' lang="es" hreflang="es"' : ''}>${escAttr(titleOf(p))}</a></li>`).join('')}</ul></section>`;
  const body = `<div class="sm-grid">
${group('Main pages', ['/', '/before-and-after', '/manufacturers', '/service-areas'].filter((p) => p === '/' || SITEMAP.some((s) => s.path === p)))}
${group('Roofing services', PAGES.filter((p) => !p.kind).map((p) => `/${p.slug}`))}
${group('Roof types', PAGES.filter((p) => p.kind === 'type').map((p) => `/${p.slug}`))}
${group('Areas we serve', PAGES.filter((p) => p.kind === 'city').map((p) => `/${p.slug}`))}
${group('Free estimates and help', [...SALES_PAGES.map((p) => `/${p.slug}`), '/pembroke-falls'])}
${group('Roofing guides', ['/blog', ...POSTS.map((p) => `/blog/${p.slug}`)])}
${group('En español', ['/es', ...PAGES.filter((p) => ES_PAGES[p.slug]).map((p) => `/es/${p.slug}`)])}
${group('Policies', LEGAL_PAGES.map((p) => `/${p.slug}`))}
</div>
<p>Search engines can read the same list as XML at <a href="/sitemap.xml">/sitemap.xml</a>. AI assistants have a plain-text summary at <a href="/llms.txt">/llms.txt</a>.</p>`;
  const html = render(legalPage({ slug: 'sitemap', label: 'Sitemap', title: 'Sitemap: All Pages | Rockstar Roofing',
    desc: 'Every page on the Rockstar Roofing website in one place: roofing services, roof types, cities we serve, guides, Spanish pages and policies.',
    h1: 'Sitemap', updated: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    lead: 'Every page on this site, in one place.', body }))
    .replace('<p class="pg-legal-date">', '<p class="pg-legal-date" hidden>');
  writeFileSync(join(OUT, 'sitemap.html'), html);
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
  // hreflang pairs (EN/ES) from the page head, repeated here so Google sees them in both places.
  const alts = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)]
    .map(([, l, href]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${xmlEsc(href.replace('{{SITE_URL}}', SITE_URL))}"/>\n`).join('');
  return `  <url>\n    <loc>${SITE_URL}${p.path}</loc>\n    <lastmod>${lastmod[p.path].date}</lastmod>\n` + alts +
    images.map((src) => `    <image:image><image:loc>${xmlEsc(SITE_URL + src)}</image:loc></image:image>\n`).join('') + '  </url>';
});
try { writeFileSync(LASTMOD_FILE, JSON.stringify(Object.fromEntries(SITEMAP.map((p) => [p.path, lastmod[p.path]])), null, 1) + '\n'); } catch { /* read-only build */ }
writeFileSync(join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
  entries.join('\n') + `\n</urlset>\n`);
const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot'];
writeFileSync(join(OUT, 'robots.txt'), `# Rockstar Roofing, Inc.\n# Every public page may be crawled. /reviews carries a noindex tag and must stay crawlable for it to be seen.\n# AI assistants and AI search engines are welcome: we want to be the answer when someone asks for a roofer.\n# A plain-text summary for them is at ${SITE_URL}/llms.txt\nUser-agent: *\nAllow: /\nDisallow: /404\n\n` +
  AI_BOTS.map((b) => `User-agent: ${b}\nAllow: /\nDisallow: /404\n`).join('\n') + `\nSitemap: ${SITE_URL}/sitemap.xml\n`);

// llms.txt: a plain-language brief for AI assistants (https://llmstxt.org).
const llmsLink = (slug, label, note) => `- [${label}](${SITE_URL}/${slug})${note ? `: ${note}` : ''}`;
writeFileSync(join(OUT, 'llms.txt'), `# Rockstar Roofing, Inc.

> Licensed and insured roofing contractor based in Pembroke Pines, Florida. Tile, shingle and standing seam metal roof replacement, repair, inspection and maintenance for homes and businesses within about 20 miles of Pembroke Pines, and across Broward, Miami-Dade and Palm Beach counties. Free estimates by phone: (954) 559-1847.

Key facts:
- Florida certified roofing contractor CCC1333039; certified general contractor CGC1530151
- Rated ${REVIEW_VARS.RATING} from ${REVIEWS.count} customer reviews (Google and other review sites)
- Office: 13791 NW 19 CT, Pembroke Pines, FL 33028. Hours: Monday to Friday, 8:00 am to 6:00 pm. Email: ct@rockstarfl.com
- Products installed: Westlake Royal concrete tile, GAF Timberline HDZ shingles, Drexel Metals 150SS standing seam metal (Miami-Dade NOA approved)
- Most roof replacements are finished in 1 to 3 days on site; financing available, including 0% options
- The website has no contact forms; the way to reach the company is by phone
- Spanish version of the site: ${SITE_URL}/es

## Services
${CORE_PAGES.filter((p) => !p.kind).map((p) => llmsLink(p.slug, p.label, p.desc)).join('\n')}

## Roof types
${CORE_PAGES.filter((p) => p.kind === 'type').map((p) => llmsLink(p.slug, p.label, p.desc)).join('\n')}
- [Manufacturers we install](${SITE_URL}/manufacturers)

## Areas served
${[...CORE_PAGES.filter((p) => p.kind === 'area'), ...CITY_PAGES].map((p) => llmsLink(p.slug, p.label)).join('\n')}

## Tools
- [Roof visualizer](${SITE_URL}/before-and-after): upload a photo of a house and try roof styles and colors on it
- [30-second roof check](${SITE_URL}/#roof-check): roof age, typical lifespan and Florida's 15-year roof insurance rule

## Free estimates and help
${SALES_PAGES.map((p) => llmsLink(p.slug, p.title.replace(/ \| Rockstar Roofing$/, ''), p.desc)).join('\n')}

## Local proof: Pembroke Falls
- [Pembroke Falls roofs](${SITE_URL}/pembroke-falls): ${STATS.done} completed roofs (${STATS.tile} concrete tile, ${STATS.metal} standing seam metal) and ${STATS.scheduled} scheduled across ${STATS.hoods.length} neighborhoods in Pembroke Falls, Pembroke Pines, FL 33028. Most chosen color: ${STATS.colors[0][0].split('|')[1]} (${STATS.colors[0][1]} roofs).

## Roofing guides
${POSTS.map((p) => llmsLink(`blog/${p.slug}`, p.title.replace(/ \| Rockstar Roofing$/, ""), p.desc)).join('\n')}

## Quick answers
${POSTS.flatMap((p) => p.faqs.map(([q, a]) => `- Q: ${decode(q)}\n  A: ${decode(a)} (Source: ${SITE_URL}/blog/${p.slug})`)).join('\n')}

## Policies
${LEGAL_PAGES.map((p) => llmsLink(p.slug, p.label)).join('\n')}
- [All pages (HTML sitemap)](${SITE_URL}/sitemap)
- [XML sitemap](${SITE_URL}/sitemap.xml)
`);


if (esMissing.size) console.log(`Spanish page: ${esMissing.size} strings left in English:\n  ` + [...esMissing].join('\n  '));
console.log(`Built ${readdirSync(OUT).filter((f) => f.endsWith('.html')).length} pages for ${SITE_URL}`);
