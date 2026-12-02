#!/usr/bin/env python3
"""Render page 1 of every registered PDF to a small WebP card thumbnail (macOS `sips`).
Usage: python3 scripts/assets/make-pdf-thumbs.py
Output: public/thumbs/pdf/<slug>.webp and src/data/pdfThumbs.json { "/samples/x.pdf": "/thumbs/pdf/<slug>.webp" }
Source PDFs are never modified. Re-running skips thumbnails that already exist."""
import json, os, re, subprocess, tempfile, hashlib
from PIL import Image

src = open('src/data/samples.ts', encoding='utf8').read()
files = sorted({m for m in re.findall(r"\bfile:\s*'([^']+\.pdf)'", src)})
os.makedirs('public/thumbs/pdf', exist_ok=True)
out = {}
failed = []
for f in files:
    slug = re.sub(r'[^a-z0-9]+', '-', os.path.splitext(os.path.basename(f))[0].lower()).strip('-')[:60] + '-' + hashlib.md5(f.encode()).hexdigest()[:6]
    dest = f'public/thumbs/pdf/{slug}.webp'
    out[f] = f'/thumbs/pdf/{slug}.webp'
    if os.path.exists(dest):
        continue
    with tempfile.TemporaryDirectory() as d:
        png = os.path.join(d, 'p.png')
        r = subprocess.run(['sips', '-s', 'format', 'png', 'public' + f, '--out', png], capture_output=True)
        if r.returncode != 0 or not os.path.exists(png):
            failed.append(f); del out[f]; continue
        im = Image.open(png).convert('RGB')
        im.thumbnail((560, 560))
        im.save(dest, 'WEBP', quality=78, method=4)
json.dump(out, open('src/data/pdfThumbs.json', 'w'), indent=1, sort_keys=True)
print(len(out), 'thumbnails;', len(failed), 'failed')
for f in failed: print('FAILED', f)
