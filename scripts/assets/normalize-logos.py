#!/usr/bin/env python3
"""Trim empty padding from every brand logo (in place) and flag logos whose ink is white/very pale.
Usage: python3 scripts/assets/normalize-logos.py [--dry]
Writes src/data/logoMeta.json: { "<file name>": { "light": bool, "w": int, "h": int } }
Originals stay recoverable from git history. Colours, fonts and shapes are never touched, only blank borders are cropped."""
import json, os, sys
from PIL import Image

DIR = 'public/brands'
dry = '--dry' in sys.argv
meta = {}
for name in sorted(os.listdir(DIR)):
    path = os.path.join(DIR, name)
    if not name.lower().endswith(('.png', '.webp', '.jpg', '.jpeg')):
        continue
    try:
        im = Image.open(path)
        im.load()
    except Exception as e:
        print('SKIP', name, e); continue
    rgba = im.convert('RGBA')
    px = rgba.load()
    w, h = rgba.size
    has_alpha = any(px[x, y][3] < 250 for x in range(0, w, max(1, w // 40)) for y in range(0, h, max(1, h // 40)))
    def is_ink(p):
        r, g, b, a = p
        if a < 40: return False
        if not has_alpha and r > 242 and g > 242 and b > 242: return False
        return True
    lum_sum, n, light_px = 0.0, 0, 0
    step = 1 if w * h < 400000 else 2
    minx, miny, maxx, maxy = w, h, 0, 0
    for y in range(0, h, step):
        for x in range(0, w, step):
            p = px[x, y]
            if is_ink(p):
                minx, miny, maxx, maxy = min(minx, x), min(miny, y), max(maxx, x), max(maxy, y)
                lum_sum += (0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2]) / 255
                n += 1
                if (0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2]) / 255 > 0.8: light_px += 1
    if n == 0:
        print('EMPTY', name); continue
    pad = 1
    box = (max(0, minx - pad), max(0, miny - pad), min(w, maxx + pad + step), min(h, maxy + pad + step))
    mean_lum = lum_sum / n
    full_bleed = (maxx - minx) * (maxy - miny) > 0.9 * w * h
    light = has_alpha and not full_bleed and (light_px / n) >= 0.55 and mean_lum >= 0.78
    cw, ch = box[2] - box[0], box[3] - box[1]
    meta[name] = {'light': light, 'w': cw, 'h': ch}
    if (cw, ch) != (w, h) and not dry and cw > 8 and ch > 8:
        im.crop(box).save(path)
    print(('LIGHT ' if light else '      ') + name, f'{w}x{h} -> {cw}x{ch}', f'lum={mean_lum:.2f} lightshare={light_px/n:.2f}')
if not dry:
    json.dump(meta, open('src/data/logoMeta.json', 'w'), indent=1, sort_keys=True)
print(len(meta), 'logos;', sum(1 for m in meta.values() if m['light']), 'light-ink')
