#!/usr/bin/env python3
"""One-off migration helper: pull every GHL / Unsplash image referenced in src/
into public/assets/img as optimised WebP (plus a small thumbnail) and rewrite the
references. Safe to re-run after pasting new GHL image URLs into src/.

    python3 scripts/localize-assets.py [download_dir]
"""
import re, subprocess, sys, pathlib, urllib.request, hashlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC, IMG = ROOT / 'src', ROOT / 'public/assets/img'
TMP = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '/tmp/rockstar-assets')
TMP.mkdir(parents=True, exist_ok=True); IMG.mkdir(parents=True, exist_ok=True)

URL = re.compile(r'https://(?:assets\.cdn\.filesafe\.space|storage\.googleapis\.com/msgsndr|images\.unsplash\.com)/[^\s"\'<>)]+')
LOGO = '65e897b18d3ac71900b55aa0'

def name_for(url):
    m = re.search(r'/media/([0-9a-f]+)\.\w+$', url)
    if m: return 'logo' if m.group(1) == LOGO else m.group(1)
    m = re.search(r'/(photo-[\w-]+)', url)
    return m.group(1) if m else hashlib.sha1(url.encode()).hexdigest()[:16]

def ffmpeg(src, dst, vf, q):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(src), '-vf', vf, '-frames:v', '1',
                    '-c:v', 'libwebp', '-q:v', str(q), str(dst)], check=True)

files = [p for p in SRC.rglob('*') if p.suffix in ('.html', '.js', '.css')]
urls = sorted({u for p in files for u in URL.findall(p.read_text())})
mapping = {}
for url in urls:
    if url.endswith('.mp4'): continue
    name = name_for(url)
    raw = TMP / name
    if not raw.exists():
        req = urllib.request.Request(url.replace('&amp;', '&'), headers={'User-Agent': 'Mozilla/5.0'})
        raw.write_bytes(urllib.request.urlopen(req, timeout=60).read())
    out = IMG / f'{name}.webp'
    if name == 'logo':
        ffmpeg(raw, out, "scale=-2:'min(168,ih)'", 90)
    else:
        ffmpeg(raw, out, "scale='min(1200,iw)':-2", 68)
        ffmpeg(raw, IMG / f'{name}-thumb.webp', "scale='min(160,iw)':-2", 70)
    mapping[url] = f'/assets/img/{name}.webp'
    print(f'{raw.stat().st_size//1024:>6} KB -> {out.stat().st_size//1024:>4} KB  {name}')

for p in files:
    text = p.read_text(); new = text
    for url, local in mapping.items(): new = new.replace(url, local)
    if new != text: p.write_text(new)
print(f'{len(mapping)} images localised')
