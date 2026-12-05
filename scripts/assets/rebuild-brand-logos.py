#!/usr/bin/env python3
"""One clean logo per brand: transparent background, trimmed to the mark, high resolution, one PNG named after the brand.

Source priority per brand: 1) the owner's finished files in the 'Logos transparent' folder, 2) logos rebuilt earlier from
the owner's originals (process-new-logos.py), 3) the file the site used before.
Everything else in public/brands is deleted (duplicates, raw uploads, older low-res versions).
Same-size look on the site: files are only trimmed here; src/data/logoMeta.json records width/height and the components
size every logo to the same visual weight (see logoSize.ts).

Usage: python3 scripts/assets/rebuild-brand-logos.py <folder with owner's transparent logos> <originals dir for archiving>"""
import importlib.util, json, os, re, shutil, sys, unicodedata
import numpy as np
from PIL import Image

TRANSPARENT_DIR, ARCHIVE = sys.argv[1], sys.argv[2]
OUT = 'public/brands'
spec = importlib.util.spec_from_file_location('pn', 'scripts/assets/process-new-logos.py')
pn = importlib.util.module_from_spec(spec); spec.loader.exec_module(pn)
pn.SRC, pn.SVG = '/', '/'

# file in the owner's folder -> brand name used in src/data/brands.ts
FOLDER = {
    'ariul': 'Ariul', 'asthin': 'Asthin', 'azarine': 'Azarine', 'bi-es': 'BI·ES', 'bio-beauty-lab': 'Bio Beauty Lab',
    'bio-oil': 'Bio-Oil', 'bioaqua': 'BIOAQUA', 'bodimax': 'BODimax', 'brighty': 'Brighty', 'cazi': 'CAZI Brand',
    'dew-me': 'Dew Me', 'dorskin': 'dörskin', 'eileen-grace': 'Eileen Grace', 'elsheskin': 'ElsheSkin',
    'embryolisse': 'Embryolisse', 'emelyne': 'Emelyne', 'energen': 'Energen', 'esqa': 'ESQA', 'glafidsya': 'Glafidsya',
    'glow-tech': 'GlowTech', 'grace-and-glow': 'Grace and Glow', 'haruharu-wonder': 'HaruHaru Wonder',
    'herbilogy': 'Herbilogy', 'herborist': 'Herborist', 'holigrels': 'Holigrels', 'iswhite': 'Iswhite',
    'jergens': 'Jergens', 'judydoll': 'Judydoll', 'kanzler': 'Kanzler', 'kime-skincare': 'Kimeskincare',
    'la-tulipe': 'Latulipe', 'lab-on-hair': 'Lab On Hair', 'leka': 'Leka', 'lencir': 'Lencir', 'lg': 'LG',
    'life-buddy': 'Lifebuddy', 'luxcrime': 'Luxcrime', 'msglow': 'MS Glow', 'natur-e': 'Natur-E', 'newlab': 'Newlab',
    'nuface': 'Nuface', 'numbuzin': 'Numbuzin', 'ownskin': 'OWNSKIN', 'picora': 'Picora', 'pink-rabbit-lens': 'PinkRabbit Lens',
    'ponds final logo': "Pond's", 'pureco': 'Pureco', 'putih-by-dentist': 'Putih by Dentist', 'rose-all-day': 'Rosé All Day', 'sculpt-skin_rough': 'Sculpt Skin',
    'saff-and-co': 'Saff&co', 'sariayu': 'Sariayu', 'senus': 'Senus', 'sh-rd': 'SH-RD',
    'skin-murch': 'Skinmurch', 'sovia-jewelry': 'Sovia Jewelry', 'spotify': 'Spotify', 'sushiro': 'Sushiro',
    'tansofficial': 'Tansofficial', 'teddie-clubs': 'Teddie Clubs', 'tirtir final logo': 'TIRTIR', 'trueve': 'Trueve',
    'wonderlux': 'Wonderlux', 'yellow-fit-kitchen': 'Yellow Fit Kitchen',
    # these four were dropped straight into public/brands
    '@dove final logo': 'Dove', '@erha final logo': 'Erha', '@makeover final logo': 'Make Over', '@safi final logo': 'Safi',
}
# brands rebuilt earlier by process-new-logos.py (output slug file in public/brands)
EARLIER = {v[0]: k for k, v in pn.LOGOS.items()}
EARLIER_BRAND = {
    'tirtir': 'TIRTIR', 'google': 'Google', 'tresemme': 'TRESemmé', 'tomo-kenko': 'Tomo Kenko', 'ciara': 'Ciara',
    'glad2glow': 'G2G', 'grace-and-glow': 'Grace and Glow', 'kaila-beaute': 'Kaila Beauté', 'rovve': 'Rovve',
    'scarlett': 'Scarlett', 'the-originote': 'The Originote', 'nukka': 'NUKKA', 'paxmolly': 'Paxmoly',
    'sovia-jewelry': 'Sovia Jewelry', 'bodimax': 'BODimax', 'kiva': 'KIVA', 'skinmurch': 'Skinmurch', 'number76': 'Number76',
    'vaseline': 'Vaseline', 'glowtech': 'GlowTech', 'female-secret': 'Female Secret', 'dsavior': "D'Savior", 'astro': 'Astro',
    'sunlight': 'Sunlight', 'picora': 'Picora', 'xixiu': 'Xi Xiu Cosmetic', 'tansofficial': 'Tansofficial',
    'focallure': 'Focallure', 'unilever': 'Unilever', 'somethinc': 'Somethinc', 'pullman': 'Pullman Hotel', 'proem': 'Proem',
    'novo': 'Novo', 'goute': 'Goute', 'elformula': 'Elformula', 'mop': 'MOP Beauty', 'salsa': 'Salsa',
    'localu': 'Localu', 'cazi-brand': 'CAZI Brand', 'dorskin': 'dörskin',
}
Q = r"(?:'((?:[^'\\]|\\.)*)'|\"([^\"]*)\")"


def slug(name):
    n = unicodedata.normalize('NFKD', name).encode('ascii', 'ignore').decode().lower().replace("'", '').replace('&', ' and ').replace('×', ' ')
    return re.sub(r'[^a-z0-9]+', '-', n).strip('-')


def trim(im, thr=0.06):
    a = np.asarray(im)[:, :, 3] / 255
    ys, xs = np.where(a > thr)
    if not len(xs):
        return im
    return im.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))


def finish(im):
    im = trim(im)
    w, h = im.size
    m = max(w, h)
    if m > 1600:
        s = 1600 / m
    elif max(w, h) < 900:
        s = min(3.0, 900 / m)
    else:
        s = 1
    if abs(s - 1) > .01:
        im = im.resize((max(1, round(w * s)), max(1, round(h * s))), Image.LANCZOS)
    return im


KEY_DARK = {'ponds', 'tirtir'}   # owner files with a checkerboard 'transparency' baked into the pixels: keep only the dark ink


def load_logo(path, sl):
    im = Image.open(path)
    im.load()
    im = im.convert('RGBA')
    if sl in KEY_DARK:
        a = np.asarray(im).astype(np.float32)
        lum = 0.2126 * a[:, :, 0] + 0.7152 * a[:, :, 1] + 0.0722 * a[:, :, 2]
        al = np.clip((135 - lum) / 70, 0, 1)
        al = np.where(al < 0.14, 0, al)
        out = np.dstack([np.clip(a[:, :, :3] * 0.6, 0, 255), al * 255]).astype(np.uint8)
        return finish(Image.fromarray(out))
    a = np.asarray(im)[:, :, 3]
    if (a < 250).mean() > 0.02:
        return finish(im)                       # already transparent: only trim
    res, kind, _, _ = pn.process(sl, path, 'auto')   # opaque: remove the flat background first
    return finish(res)


def is_light(im):
    a = np.asarray(im).astype(np.float32)
    al = a[:, :, 3] / 255
    m = al > 0.4
    if not m.any():
        return False
    lum = (0.2126 * a[:, :, 0] + 0.7152 * a[:, :, 1] + 0.0722 * a[:, :, 2])[m] / 255
    return (lum > 0.8).mean() >= 0.55 and lum.mean() >= 0.78


def main():
    src = open('src/data/brands.ts', encoding='utf8').read()
    entries = {}
    for m in re.finditer(r"^\s*" + Q + r":\s*" + Q + r",?\s*$", src, flags=re.M):
        name = m.group(1) or m.group(2); path = (m.group(3) or m.group(4)).replace("\\'", "'")
        entries[name] = path
    for m in re.finditer(r"\{\s*name:\s*" + Q + r",\s*logo:\s*" + Q + r"\s*\}", src):
        entries.setdefault(m.group(1) or m.group(2), (m.group(3) or m.group(4)).replace("\\'", "'"))
    os.makedirs(ARCHIVE, exist_ok=True)
    # rendered svg for Pepsodent
    pepsodent_svg = os.path.join(ARCHIVE, 'svg-renders', 'pepsodent.png')

    folder = {}
    for f in os.listdir(TRANSPARENT_DIR):
        k = os.path.splitext(f)[0]
        if k in FOLDER: folder[FOLDER[k]] = os.path.join(TRANSPARENT_DIR, f)
    for k, b in FOLDER.items():
        if k.startswith('@'):
            p = os.path.join(TRANSPARENT_DIR, k[1:] + '.png')
            if os.path.exists(p): folder[b] = p
    earlier = {EARLIER_BRAND[s]: os.path.join(ARCHIVE, 'built', s + '.png') for s in EARLIER_BRAND if os.path.exists(os.path.join(ARCHIVE, 'built', s + '.png'))}

    newpath, meta, report = {}, {}, []
    used = set()
    for name, old in entries.items():
        sl = slug(name)
        if name == 'Ciara × dörskin':
            continue
        if name in folder: srcp, why = folder[name], 'owner folder'
        elif name in earlier: srcp, why = earlier[name], 'rebuilt earlier'
        else:
            srcp, why = os.path.abspath('public' + old), 'previous file'
            if old.endswith('.svg'): srcp = pepsodent_svg
        if not os.path.exists(srcp):
            report.append(f'MISSING {name}: {srcp}'); continue
        im = load_logo(srcp, sl)
        newpath[name] = (sl, im, why)
    return entries, newpath, report


if __name__ == '__main__':
    entries, newpath, report = main()
    # write results to a staging dir first
    stage = os.path.join(ARCHIVE, 'stage'); shutil.rmtree(stage, ignore_errors=True); os.makedirs(stage)
    meta = {}
    for name, (sl, im, why) in newpath.items():
        im.save(os.path.join(stage, sl + '.png'), optimize=True)
        meta[sl + '.png'] = {'light': bool(is_light(im)), 'w': im.width, 'h': im.height}
    json.dump({n: [v[0], v[2]] for n, v in newpath.items()}, open(os.path.join(stage, '_map.json'), 'w'), indent=1, ensure_ascii=False)
    json.dump(meta, open(os.path.join(stage, '_meta.json'), 'w'), indent=1)
    print(len(newpath), 'logos staged;', len(report), 'problems')
    for r in report: print(r)
    from collections import Counter
    print(Counter(v[2] for v in newpath.values()))
