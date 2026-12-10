// Local preview of dist/ (production uses Caddy; see Caddyfile).
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const PORT = process.env.PORT || 8080;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.xml': 'application/xml', '.txt': 'text/plain' };

createServer(async (req, res) => {
  let path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (path.endsWith('/')) path += 'index.html';
  for (const candidate of [path, `${path}.html`]) {
    try {
      const body = await readFile(join('dist', candidate));
      res.writeHead(200, { 'Content-Type': TYPES[extname(candidate)] || 'application/octet-stream' });
      return res.end(body);
    } catch {}
  }
  res.writeHead(404, { 'Content-Type': TYPES['.html'] });
  res.end(await readFile('dist/404.html'));
}).listen(PORT, () => console.log(`http://localhost:${PORT}`));
