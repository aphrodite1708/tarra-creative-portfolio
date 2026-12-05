#!/usr/bin/env python3
"""Rebuild the brand logos supplied in December 2026 so they all follow the same principle as the rest of the wall:
trimmed to the mark, clean flat background (transparent where the logo is ink on white), large enough to be shown big.
Colours, fonts and shapes are never altered. Small sources are enlarged with Lanczos resampling plus edge cleanup
(no AI upscaler is available offline, so very low-resolution sources stay softer than vector ones).

Usage: python3 scripts/assets/process-new-logos.py <originals-dir> <svg-render-dir>
Writes public/brands/<slug>.png and patches src/data/logoMeta.json."""
import json, os, sys
import numpy as np
from PIL import Image, ImageFilter

SRC = sys.argv[1]            # folder holding the supplied originals
SVG = sys.argv[2]            # folder holding PNG renders of the supplied SVGs
OUT = 'public/brands'

# slug -> (source file, mode). mode: auto | keep (opaque, only trim) | block (keep the brand colour field)
LOGOS = {
    'tirtir': ('tirtir logo.jpeg', 'auto'),
    'google': ('google logo.webp', 'auto'),
    'tresemme': ('@tresemme.png', 'auto'),
    'tomo-kenko': ('tomo kenko activgluta logo.png', 'auto'),
    'ciara': ('ciara logo.png', 'auto'),
    'glad2glow': ('@glad2glow.png', 'auto'),
    'grace-and-glow': ('grace and glow logo.png', 'auto'),
    'kaila-beaute': ('kaila beaute logo.avif', 'auto'),
    'rovve': ('rove logo.png', 'auto'),
    'scarlett': ('scarlett logo.jpeg', 'auto'),
    'the-originote': ('the originote logo.png', 'auto'),
    'nukka': ('nukka logo v2.png', 'auto'),
    'paxmolly': ('paxmolly logo.png', 'auto'),
    'sovia-jewelry': ('sovia jewelry logo.jpeg', 'block'),
    'bodimax': ('bodimax logo.jpeg', 'auto'),
    'kiva': ('kiva logo.jpeg', 'auto'),
    'skinmurch': ('skinmurch logo.jpeg', 'block'),
    'number76': ('number76 logo.avif', 'auto'),
    'vaseline': ('vaseline logo.png', 'auto'),
    'glowtech': ('glowtech logo.jpeg', 'block'),
    'female-secret': ('female secret logo.png', 'auto'),
    'dsavior': ("d'savior logo.png", 'auto'),
    'astro': ('astro logo.webp', 'auto'),
    'sunlight': ('sunlight logo.avif', 'auto'),
    'picora': ('picora logo.jpg', 'flood'),
    'xixiu': ('xixiu logo.jpg', 'auto'),
    'tansofficial': ('tansofficial logo.png', 'block'),
    'focallure': ('FOCALLURE logo.png', 'auto'),
    'unilever': ('Unilever logo.png', 'auto'),
    'somethinc': ('somethinc logo.webp', 'auto'),
    'pullman': ('pullman logo.png', 'auto'),
    'proem': ('proem logo.png', 'auto'),
    'novo': ('novo logo.jpg', 'auto'),
    'goute': ('goute logo.jpg', 'auto'),
    'elformula': ('elformula logo.webp', 'auto'),
    'mop': ('MOP logo.png', 'auto'),
    'localu': ('localu logo v2.png', 'key'),
    'cazi-brand': ('cazi logo v2.png', 'block'),
    'salsa': ('salsa logo.png', 'auto'),
    'dorskin': ('dorskin logo.png', 'auto'),   # not re-supplied; enlarged from the existing file, needed for the Ciara x dorskin pair
}
EDGE = {'dsavior': 4}   # supplied file has a thin grey frame around the artwork
LIGHT = {'tomo-kenko'}   # white ink: the site shows these on its burgundy card
GRADIENT = {'google', 'vaseline', 'number76'}  # no edge-sharpening curve, they carry gradients/fine shading


def load(name):
    p = os.path.join(SVG, name[1:]) if name.startswith('@') else os.path.join(SRC, name)
    im = Image.open(p)
    im.load()
    return im.convert('RGBA')


def border_colour(a):
    h, w = a.shape[:2]
    b = np.concatenate([a[0, :, :3], a[-1, :, :3], a[:, 0, :3], a[:, -1, :3]])
    return np.median(b, axis=0)


def smooth(x, lo=0.18, hi=0.82):
    t = np.clip((x - lo) / (hi - lo), 0, 1)
    return t * t * (3 - 2 * t)


def upscale_factor(w, h):
    if w > 1600 or h > 900:
        return min(1600 / w, 900 / h)
    return max(1.0, min(4.0, min(1000 / w, 450 / h)))


def resize(im, s):
    if abs(s - 1) < 0.01:
        return im
    return im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.LANCZOS)


def process(slug, fname, mode):
    im = load(fname)
    e = EDGE.get(slug, 0)
    if e:
        im = im.crop((e, e, im.width - e, im.height - e))
    a = np.asarray(im).astype(np.float32)
    h, w = a.shape[:2]
    alpha = a[:, :, 3] / 255
    if mode == 'key':
        # artwork was exported with a fake checkerboard "transparency": keep only the saturated (coloured) ink
        mx, mn = a[:, :, :3].max(axis=2), a[:, :, :3].min(axis=2)
        sat = (mx - mn) / np.maximum(mx, 1)
        ink = sat > 0.12
        col = np.median(a[:, :, :3][sat > 0.3], axis=0)
        alpha = np.clip((sat - 0.10) / 0.25, 0, 1)
        a = np.dstack([np.broadcast_to(col, a[:, :, :3].shape), alpha * 255])
        mode = 'auto'
    has_alpha = (alpha < 0.98).mean() > 0.02
    if has_alpha:
        kind = 'alpha'
    else:
        bg = border_colour(a)
        if mode == 'flood': kind = 'flood'
        elif mode == 'keep': kind = 'keep'
        elif mode == 'block': kind = 'block'
        elif bg.min() > 200: kind = 'white'
        elif bg.max() < 40: kind = 'black'
        else: kind = 'block'

    rgb = a[:, :, :3]
    if kind == 'flood':
        # opaque artwork on a white page: make only the page (white connected to the border) transparent
        from PIL import ImageDraw
        m = Image.new('L', im.size, 255)
        src = Image.fromarray(a[:, :, :3].astype(np.uint8)).convert('RGB')
        for pt in [(0, 0), (im.width - 1, 0), (0, im.height - 1), (im.width - 1, im.height - 1)]:
            ImageDraw.floodfill(src, pt, (255, 0, 255), thresh=28)
        pg = (np.asarray(src) == [255, 0, 255]).all(axis=2)
        alpha = np.where(pg, 0.0, 1.0)
        kind = 'alpha'
        rgb = a[:, :, :3]
    if kind == 'white':
        bgc = border_colour(a)
        rgb = np.clip(rgb / np.maximum(bgc, 1) * 255, 0, 255)   # off-white / cream field becomes pure white first
        cov = np.clip((255 - rgb.min(axis=2)) / 255, 0, 1)
        cov = np.where(cov < 0.05, 0, cov)                          # JPEG noise
        safe = np.maximum(cov, 1e-3)[:, :, None]
        col = np.clip((rgb - 255 * (1 - safe)) / safe, 0, 255)
        alpha = cov
        rgb = col
    elif kind == 'black':
        cov = np.clip(rgb.max(axis=2) / 255, 0, 1)
        cov = np.where(cov < 0.08, 0, cov)
        safe = np.maximum(cov, 1e-3)[:, :, None]
        rgb = np.clip(rgb / safe, 0, 255)
        alpha = cov

    # bounding box of the mark
    if kind in ('white', 'black', 'alpha'):
        ink = alpha > 0.12
    else:
        bg = border_colour(a)
        ink = np.abs(a[:, :, :3] - bg).sum(axis=2) > (30 if kind == 'keep' else 60)
        if kind == 'keep':
            ink = a[:, :, :3].min(axis=2) < 238
    ys, xs = np.where(ink)
    if len(xs) == 0:
        raise SystemExit(f'{slug}: nothing found')
    x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    if kind == 'block':
        pad = int(0.16 * (y1 - y0)) + 6
        # a mark that already touches the edges (full-bleed field) keeps the field as it is
        x0, x1, y0, y1 = max(0, x0 - pad), min(w, x1 + pad), max(0, y0 - pad), min(h, y1 + pad)
    else:
        pad = max(2, int(0.02 * max(x1 - x0, y1 - y0)))
        x0, x1, y0, y1 = max(0, x0 - pad), min(w, x1 + pad), max(0, y0 - pad), min(h, y1 + pad)

    rgb = rgb[y0:y1, x0:x1]
    alpha = alpha[y0:y1, x0:x1]
    cw, ch = x1 - x0, y1 - y0
    s = upscale_factor(cw, ch)

    if kind in ('white', 'black', 'alpha'):
        ia = Image.fromarray((alpha * 255).astype(np.uint8))
        ic = Image.fromarray(rgb.astype(np.uint8))
        # colour under transparent pixels would bleed dark/light fringes: spread the nearest ink colour first
        ic = ic.filter(ImageFilter.MaxFilter(3)) if kind == 'black' else ic
        ia, ic = resize(ia, s), resize(ic, s)
        al = np.asarray(ia).astype(np.float32) / 255
        if slug not in GRADIENT and al.max() > 0:
            peak = np.percentile(al[al > 0.1], 95) if (al > 0.1).any() else 1
            al = smooth(np.clip(al / max(peak, 0.2), 0, 1)) * min(peak, 1)
        out = np.dstack([np.asarray(ic), (al * 255).astype(np.uint8)])
        result = Image.fromarray(out.astype(np.uint8))
    else:
        im2 = Image.fromarray(rgb.astype(np.uint8))
        im2 = resize(im2, s)
        if s > 1.05:
            im2 = im2.filter(ImageFilter.UnsharpMask(radius=1.4, percent=90, threshold=2))
        result = im2.convert('RGBA')
    return result, kind, (w, h), s


def collab(slugs, height=360, gap=0.5):
    """Two logos side by side at the same height with a drawn X between them."""
    from PIL import ImageDraw
    ims = []
    for sl in slugs:
        im = Image.open(os.path.join(OUT, sl + '.png')).convert('RGBA')
        hh = height if sl != 'dorskin' else int(height * 0.62)   # dorskin's tall letters otherwise outweigh the other mark
        ims.append(im.resize((round(im.width * hh / im.height), hh), Image.LANCZOS))
    xs = int(height * 0.34)                      # size of the X
    g = int(height * gap)
    W = sum(i.width for i in ims) + g * 2 + xs
    c = Image.new('RGBA', (W, height), (0, 0, 0, 0))
    x = 0
    c.alpha_composite(ims[0], (x, 0)); x += ims[0].width + g // 1
    S = 4
    big = Image.new('RGBA', (xs * S, xs * S), (0, 0, 0, 0))
    d = ImageDraw.Draw(big)
    w = max(2, int(xs * S * 0.07))
    d.line([(w, w), (xs * S - w, xs * S - w)], fill=(48, 35, 35, 255), width=w)
    d.line([(xs * S - w, w), (w, xs * S - w)], fill=(48, 35, 35, 255), width=w)
    c.alpha_composite(big.resize((xs, xs), Image.LANCZOS), (x, (height - xs) // 2)); x += xs + g
    c.alpha_composite(ims[1], (x, (height - ims[1].height) // 2))
    return c


def main():
    meta_path = 'src/data/logoMeta.json'
    meta = json.load(open(meta_path))
    for slug, (fname, mode) in LOGOS.items():
        res, kind, src_size, s = process(slug, fname, mode)
        res.save(os.path.join(OUT, slug + '.png'), optimize=True)
        meta[slug + '.png'] = {'light': slug in LIGHT, 'w': res.width, 'h': res.height}
        print(f'{slug:16} {kind:6} src {src_size[0]}x{src_size[1]}  x{s:.2f}  -> {res.width}x{res.height}')
    pair = collab(['ciara', 'dorskin'])
    pair.save(os.path.join(OUT, 'ciara-dorskin.png'), optimize=True)
    meta['ciara-dorskin.png'] = {'light': False, 'w': pair.width, 'h': pair.height}
    print('ciara-dorskin (collab)', pair.size)
    json.dump(meta, open(meta_path, 'w'), indent=1, sort_keys=True)


if __name__ == '__main__':
    main()
