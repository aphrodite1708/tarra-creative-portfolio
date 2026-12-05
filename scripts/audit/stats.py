#!/usr/bin/env python3
"""Recompute the home-page headline numbers from the written insight descriptions in src/data/samples.ts.
Organic views / reach only (highest single figure per insight, duplicates counted once); paid-amplified posts are
reported separately. Writes a line-by-line CSV so every number can be checked against its insight.
Usage: python3 scripts/audit/stats.py <out.csv>"""
import csv, re, sys
s = open('src/data/samples.ts', encoding='utf8').read()
pat = re.compile(r"      \{\n        id: '([^']+)',\n        title: (?:'((?:[^'\\]|\\.)*)'|\"([^\"]*)\"),\n        brand: (?:'((?:[^'\\]|\\.)*)'|\"([^\"]*)\"),\n(.*?)\n      \},\n", re.S)
def num(t):
    t = t.replace(',', '').strip().rstrip('.')
    m = re.match(r"([\d.]+)\s*([KkMm]?)", t)
    return float(m.group(1).rstrip('.') or 0) * {'k': 1e3, 'm': 1e6, '': 1}[m.group(2).lower()]
N = r"~?(\d[\d,]*(?:\.\d+)?\s?[KkMm]?)\+?"
VP = [N + r"\s*(?:total\s)?(?:video\s)?(?:views|plays)\b", r"(?:Views|Plays)\s*[:=]\s*" + N,
      r"views per slide\s*" + N + r"\s*[–-]\s*" + N, r"(?:Combined|Total)\s*~?" + N + r"\s*views"]
RP = [N + r"\s*(?:total\s)?accounts reached", r"(?:Reach|reached)\s*[:=]\s*" + N, N + r"\s*reach\b",
      r"accounts reached(?: ranging)?\s*~?" + N + r"(?:\s*[–/-]\s*~?" + N + r")?", r"reaching\s*" + N, r"(?:up to|ranging)\s*~?" + N + r"\s*accounts"]
def best(pats, d):
    vals = []
    for p in pats:
        for t in re.findall(p, d):
            for x in (t if isinstance(t, tuple) else (t,)):
                if x and re.search(r"\d", x): vals.append(num(x))
    return int(max(vals)) if vals else 0
rows = []; seen = set()
for m in pat.finditer(s):
    sid, title, brand, body = m.group(1), m.group(2) or m.group(3), m.group(4) or m.group(5), m.group(6)
    if not ('insight' in sid.lower() or 'insight' in title.lower()): continue
    d = re.search(r"description: (?:'((?:[^'\\]|\\.)*)'|\"([^\"]*)\")", body)
    d = (d.group(1) or d.group(2)) if d else ''
    paid = 'paid' in d.lower() and ('amplif' in d.lower() or 'paid media' in d.lower())
    big = set(re.findall(r"\d{1,3}(?:,\d{3}){2}", d))
    dup = bool(big & seen); seen |= big
    rows.append(dict(id=sid, brand=brand, views=best(VP, d), reach=best(RP, d), paid=paid, duplicate=dup, description=d[:200]))
org = [r for r in rows if not r['duplicate'] and not r['paid']]
paid = [r for r in rows if r['paid']]
print('insights', len(rows), '| with a number', sum(1 for r in rows if r['views'] or r['reach']),
      '| without', sum(1 for r in rows if not (r['views'] or r['reach'])))
print('ORGANIC views', sum(r['views'] for r in org), 'reach', sum(r['reach'] for r in org))
print('PAID', [(r['id'], r['views'], r['reach']) for r in paid])
with open(sys.argv[1], 'w', newline='', encoding='utf8') as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0])); w.writeheader(); w.writerows(rows)
