// Text contrast scan of the rendered site (WCAG 2.x). node scripts/audit/contrast.mjs --base http://localhost:4173 [--json out.json]
// Visits home, brand wall, a brand page, a creator page, an open popup. Flags text under 4.5:1 (3:1 for large text).
import fs from 'node:fs'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > -1 ? process.argv[i + 1] : d }
const base = arg('base', 'http://localhost:4173')
let chromium
for (const p of [process.env.PLAYWRIGHT_PATH, 'playwright', `${process.cwd()}/node_modules/playwright`].filter(Boolean)) { try { ({ chromium } = require(p)); break } catch {} }
if (!chromium) { console.error('Playwright not found; set PLAYWRIGHT_PATH'); process.exit(2) }

const scan = () => {
  const parse = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const [r, g, b, a = 1] = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return { r, g, b, a } }
  const blend = (f, b) => ({ r: f.r * f.a + b.r * (1 - f.a), g: f.g * f.a + b.g * (1 - f.a), b: f.b * f.a + b.b * (1 - f.a), a: 1 })
  const lum = c => { const v = [c.r, c.g, c.b].map(x => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4 }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2] }
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
  const bgOf = el => {
    const stack = []
    for (let e = el; e; e = e.parentElement) {
      const cs = getComputedStyle(e)
      if (cs.backgroundImage !== 'none' && !cs.backgroundImage.includes('repeating') && !cs.backgroundImage.includes('linear-gradient(rgba')) return null
      const c = parse(cs.backgroundColor); if (c && c.a > 0) { stack.push(c); if (c.a === 1) break }
    }
    let out = { r: 255, g: 255, b: 255, a: 1 }
    for (const c of stack.reverse()) out = blend(c, out)
    return out
  }
  const opacityOf = el => { let o = 1; for (let e = el; e; e = e.parentElement) o *= parseFloat(getComputedStyle(e).opacity); return o }
  const res = []
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  const seen = new Set()
  while (walker.nextNode()) {
    const t = walker.currentNode; const txt = t.textContent.trim(); const el = t.parentElement
    if (!txt || !el || seen.has(el)) continue
    seen.add(el)
    const cs = getComputedStyle(el); const r = el.getBoundingClientRect()
    if (cs.visibility === 'hidden' || cs.display === 'none' || r.width < 2 || r.height < 2) continue
    if (r.bottom < 0 || r.top > innerHeight * 3) continue
    if (opacityOf(el) < 0.05) continue
    const cx = Math.min(innerWidth - 1, Math.max(0, r.left + r.width / 2)), cy = Math.min(innerHeight - 1, Math.max(0, r.top + r.height / 2))
    if (r.top >= innerHeight || r.bottom <= 0) { /* below the fold: keep, it is scrollable content */ } else { const top = document.elementFromPoint(cx, cy); if (top && !el.contains(top) && !top.contains(el)) continue }
    const bg = bgOf(el); if (!bg) continue
    let fg = parse(cs.color); if (!fg) continue
    fg = { ...fg, a: fg.a * opacityOf(el) }
    const f = blend(fg, bg)
    const size = parseFloat(cs.fontSize), bold = parseInt(cs.fontWeight) >= 700
    const large = size >= 24 || (size >= 18.66 && bold)
    const cr = ratio(f, bg)
    const key = txt.slice(0, 40) + '|' + (el.className?.toString?.() || el.tagName)
    if (cr < (large ? 3 : 4.5) && !res.some(x => x.key === key)) res.push({ key, ...{} }) && (res[res.length - 1] ={ key, text: txt.slice(0, 40), ratio: +cr.toFixed(2), size: Math.round(size), cls: (el.className?.toString?.() || el.tagName).slice(0, 60) })
  }
  return res
}

const browser = await chromium.launch()
const p = await browser.newPage({ viewport: { width: 1400, height: 900 } })
const all = {}
const record = async name => { all[name] = await p.evaluate(scan) }
await p.goto(base + '/', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(1500); await record('home')
await p.getByText('Brand Work').first().click(); await p.waitForSelector('.brand-logo-card'); await p.waitForTimeout(3500); await record("brand-wall")
await p.locator('.brand-logo-card[title="Wardah"]').first().click(); await p.waitForSelector('.campaign-section'); await p.waitForTimeout(3500); await record("brand-page")
const doc = p.locator('.doc-tile').first(); if (await doc.count()) { await doc.click(); await p.waitForSelector('.asset-modal-box'); await p.waitForTimeout(1500); await record('popup'); await p.keyboard.press('Escape') }
await p.goto(base + '/', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(800)
await p.locator('.folder-panel').nth(1).click({ force: true }); await p.waitForSelector('.creator-video-wall'); await p.waitForTimeout(3500); await record("creator")
await browser.close()
let total = 0
for (const [k, v] of Object.entries(all)) { total += v.length; console.log(`\n${k}: ${v.length} failing`); for (const x of v.slice(0, 25)) console.log(`  ${x.ratio}  ${x.size}px  "${x.text}"  .${x.cls}`) }
const j = process.argv.indexOf('--json'); if (j > -1) fs.writeFileSync(process.argv[j + 1], JSON.stringify(all, null, 2))
console.log('\nTOTAL failing:', total)
