// Static build: src/ + public/ -> dist/
// Usage: node build.mjs            (SITE_URL env sets the canonical domain)
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const SITE_URL = (process.env.SITE_URL || 'https://rockstarfl.com').replace(/\/+$/, '');
const SRC = 'src', OUT = 'dist';

// Pages listed in sitemap.xml. Nothing on the homepage links to them, so visitors
// stay on the landing page while search engines still discover them.
const SITEMAP = [
  { path: '/', priority: '1.0' },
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

for (const f of readdirSync(join(SRC, 'pages'))) {
  let html = read(join(SRC, 'pages', f));
  html = html
    .replace('<!--@faq-schema-->', () => faqSchema(html))
    .replace(/<!--@head-->/g, () => partial('head'))
    .replace(/<!--@include (\w+)-->/g, (_, n) => partial(n))
    .replace(/<!--@css ([\w -]+)-->/g, (_, names) =>
      `<style>${names.trim().split(/\s+/).map((n) => minCss(read(join(SRC, 'css', `${n}.css`)))).join('')}</style>`)
    .replace(/(\/assets\/js\/([\w-]+\.js))"/g, (m, url, name) =>
      jsVersion[name] ? `${url}?v=${jsVersion[name]}"` : m)
    .replace(/\{\{SITE_URL\}\}/g, SITE_URL);
  writeFileSync(join(OUT, f), html);
}

const today = new Date().toISOString().slice(0, 10);
writeFileSync(join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  SITEMAP.map((p) => `  <url><loc>${SITE_URL}${p.path}</loc><lastmod>${today}</lastmod><priority>${p.priority}</priority></url>`).join('\n') +
  `\n</urlset>\n`);
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

console.log(`Built ${readdirSync(OUT).filter((f) => f.endsWith('.html')).length} pages for ${SITE_URL}`);
