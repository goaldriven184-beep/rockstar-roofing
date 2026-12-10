// Renders the share cards (Open Graph images) shown when a page link is sent in iMessage,
// WhatsApp, Facebook, Slack and so on: one 1200x630 card per page, English and Spanish.
// Run after changing page headlines or photos:  node scripts/og.mjs
// Needs Playwright with Chromium. Writes public/assets/og/*.jpg and src/content/og.json,
// which build.mjs reads. File names carry a content hash because /assets is cached forever.
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { PAGES } from '../src/content/pages.mjs';
import { CITY_PAGES } from '../src/content/cities.mjs';
import { PAGES_ES_A } from '../src/content/pages.es.a.mjs';
import { PAGES_ES_B } from '../src/content/pages.es.b.mjs';
import { CITY_PAGES_ES } from '../src/content/cities.es.mjs';
import { SALES_PAGES } from '../src/content/sales.mjs';
import { POSTS_A } from '../src/content/blog.a.mjs';
import { POSTS_B } from '../src/content/blog.b.mjs';
const POSTS_C = await import('../src/content/blog.c.mjs').then((m) => m.POSTS_C).catch(() => []);
const POSTS_D = await import('../src/content/blog.d.mjs').then((m) => m.POSTS_D).catch(() => []);

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const ROOT = resolve('.');
const OUT = join(ROOT, 'public/assets/og');
const ES = Object.fromEntries([...PAGES_ES_A, ...PAGES_ES_B, ...CITY_PAGES_ES].map((p) => [p.slug, p]));
const img = (id) => `/assets/img/${id}.webp`;

const T = {
  en: { stars: 'Rated 5.0 by our customers', free: 'Free estimates', lic: 'Licensed &amp; insured · CCC1333039', where: 'Pembroke Pines, FL' },
  es: { stars: 'Calificación 5.0 de nuestros clientes', free: 'Estimados gratis', lic: 'Con licencia y seguro · CCC1333039', where: 'Pembroke Pines, FL' },
};

const cards = [
  { key: 'home', lang: 'en', eyebrow: 'Roofing contractor', title: 'Tile, shingle and metal roofs, built for South Florida', photo: '/assets/img/hero-tile-poster.webp' },
  { key: 'es', lang: 'es', eyebrow: 'Contratista de techos', title: 'Techos de teja, shingle y metal, hechos para el sur de la Florida', photo: '/assets/img/hero-tile-poster.webp' },
  { key: 'manufacturers', lang: 'en', eyebrow: 'Manufacturers we install', title: 'GAF, Westlake and Drexel: Miami-Dade approved roofs', photo: img(PAGES.find((p) => p.slug === 'tile-roofing').img) },
  { key: 'before-and-after', lang: 'en', eyebrow: 'Roof visualizer', title: 'See the new roof on your house before you pay for it', photo: img(PAGES.find((p) => p.slug === 'residential-roofing').img) },
  { key: 'pembroke-falls', lang: 'en', eyebrow: 'Pembroke Falls', title: `${JSON.parse(readFileSync(join(ROOT, 'src/content/jobs.json'), 'utf8')).filter((j) => j.done).length} new roofs in Pembroke Falls. Yours could be next.`, photo: '/assets/img/hero-tile-poster.webp' },
  { key: 'blog', lang: 'en', eyebrow: 'Roofing guides', title: 'Straight answers about your South Florida roof', photo: img(PAGES.find((p) => p.slug === 'roof-inspection').img) },
  ...SALES_PAGES.map((p) => ({ key: p.slug, lang: 'en', eyebrow: p.eyebrow, title: p.h1, photo: img(p.photo) })),
  ...[...POSTS_A, ...POSTS_B, ...POSTS_C, ...POSTS_D].map((p) => ({ key: `blog/${p.slug}`, lang: 'en', eyebrow: `Guide · ${p.category}`, title: p.h1, photo: img(p.img) })),
  ...[...PAGES, ...CITY_PAGES].flatMap((p) => [
    { key: p.slug, lang: 'en', eyebrow: p.kind === 'city' ? 'Roofing contractor' : p.label, title: p.h1, photo: img(p.img) },
    ...(ES[p.slug] ? [{ key: `es/${p.slug}`, lang: 'es', eyebrow: p.kind === 'city' ? 'Contratista de techos' : ES[p.slug].label, title: ES[p.slug].h1, photo: img(p.img) }] : []),
  ]),
];

const fileUrl = (p) => 'file://' + join(ROOT, 'public', p);
function html(c) {
  const t = T[c.lang];
  const size = c.title.length <= 45 ? 66 : c.title.length <= 66 ? 56 : 50;
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Inter; src: url('${fileUrl('/assets/fonts/inter.woff2')}') format('woff2'); font-weight: 100 900; }
* { margin: 0; padding: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; overflow: hidden; font-family: Inter, sans-serif; background: #11283f; }
.card { position: relative; width: 1200px; height: 630px; }
.photo { position: absolute; inset: 0 0 0 330px; background: url('${fileUrl(c.photo)}') center / cover; }
.shade { position: absolute; inset: 0; background: linear-gradient(90deg, #11283f 0%, #11283f 34%, rgba(17,40,63,.92) 50%, rgba(17,40,63,.55) 70%, rgba(17,40,63,.08) 100%); }
.glow { position: absolute; left: -120px; bottom: -160px; width: 520px; height: 520px; border-radius: 50%; background: radial-gradient(circle, rgba(74,144,196,.35), transparent 65%); }
.body { position: absolute; left: 64px; top: 56px; bottom: 56px; width: 700px; display: flex; flex-direction: column; }
.top { display: flex; align-items: center; gap: 18px; }
.logo { background: #fff; border-radius: 16px; padding: 10px 16px; box-shadow: 0 10px 30px rgba(0,0,0,.25); }
.logo img { display: block; height: 92px; }
.eyebrow { color: #8cc4ec; font-size: 20px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; line-height: 1.3; }
.eyebrow span { display: block; color: #c7d5e3; font-weight: 500; letter-spacing: .06em; font-size: 17px; margin-top: 4px; }
h1 { margin-top: auto; color: #fff; font-size: ${size}px; line-height: 1.04; font-weight: 800; letter-spacing: -0.035em; text-wrap: balance; text-shadow: 0 2px 24px rgba(0,0,0,.25); }
.stars { margin-top: 22px; display: flex; align-items: center; gap: 12px; color: #fff; font-size: 22px; font-weight: 600; }
.stars b { color: #f5b800; letter-spacing: 3px; font-size: 26px; }
.foot { margin-top: 30px; display: flex; align-items: center; gap: 18px; }
.phone { background: #4a90c4; color: #fff; font-size: 30px; font-weight: 800; letter-spacing: -0.01em; padding: 14px 26px; border-radius: 12px; box-shadow: 0 10px 30px rgba(74,144,196,.4); white-space: nowrap; }
.facts { color: #c7d5e3; font-size: 18px; line-height: 1.45; font-weight: 500; }
.facts strong { color: #fff; font-weight: 700; display: block; font-size: 20px; }
.bar { position: absolute; left: 0; right: 0; bottom: 0; height: 8px; background: linear-gradient(90deg, #4a90c4, #8cc4ec 60%, #f5b800); }
</style></head><body><div class="card">
<div class="photo"></div><div class="shade"></div><div class="glow"></div>
<div class="body">
  <div class="top"><div class="logo"><img src="${fileUrl('/assets/img/logo.webp')}"></div>
    <p class="eyebrow">${c.eyebrow}<span>${t.where}</span></p></div>
  <h1>${c.title}</h1>
  <p class="stars"><b>★★★★★</b>${t.stars}</p>
  <div class="foot"><div class="phone">(954) 559-1847</div><p class="facts"><strong>${t.free}</strong>${t.lic}</p></div>
</div>
<div class="bar"></div>
</div></body></html>`;
}

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
const tmp = join(tmpdir(), `og-${process.pid}.html`);
const index = {}, keep = new Set();
for (const c of cards) {
  const doc = html(c);
  const name = `${c.key.replace(/\//g, '-')}-${createHash('sha1').update(doc + readFileSync(join(ROOT, 'public', c.photo)).length).digest('hex').slice(0, 8)}.jpg`;
  keep.add(name);
  index[c.key] = { src: `/assets/og/${name}`, alt: `${c.title.replace(/&amp;/g, '&')}. Rockstar Roofing, (954) 559-1847.` };
  if (readdirSync(OUT).includes(name)) continue;
  writeFileSync(tmp, doc);
  await page.goto('file://' + tmp);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => [...document.images].every((i) => i.complete));
  await page.screenshot({ path: join(OUT, name), type: 'jpeg', quality: 84 });
  console.log('rendered', name);
}
await browser.close();
rmSync(tmp, { force: true });
for (const f of readdirSync(OUT)) if (!keep.has(f)) rmSync(join(OUT, f));
writeFileSync(join(ROOT, 'src/content/og.json'), JSON.stringify(index, null, 1) + '\n');
console.log(`${cards.length} share cards`);
