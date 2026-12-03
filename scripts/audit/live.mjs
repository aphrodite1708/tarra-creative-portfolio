// Browser audit against a running site (local preview or production), shardable.
// node scripts/audit/live.mjs --base http://localhost:4173 [--shard 1/10] [--limit 5] [--out report.json]
// Opens each brand, checks campaign year order, opens every sample card in the modal,
// and records load time, size and console errors. Needs Playwright (resolved from cwd or PLAYWRIGHT_PATH).
import fs from 'node:fs'
import { createRequire } from 'node:module'

const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > -1 ? process.argv[i + 1] : d }
const base = arg('base', 'http://localhost:4173').replace(/\/$/, '')
const [si, sn] = arg('shard', '1/1').split('/').map(Number)
const limit = Number(arg('limit', 0))
const out = arg('out', '')
const require = createRequire(import.meta.url)
let chromium
for (const p of [process.env.PLAYWRIGHT_PATH, 'playwright', `${process.cwd()}/node_modules/playwright`].filter(Boolean)) {
  try { ({ chromium } = require(p)); break } catch {}
}
if (!chromium) { console.error('Playwright not found; set PLAYWRIGHT_PATH'); process.exit(2) }

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1400, height: 1000 } })
const errors = []
page.on('console', m => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)) })
page.on('pageerror', e => errors.push('PAGEERROR ' + e.message.slice(0, 200)))

const goBrandWall = async () => {
  await page.goto(base + '/', { waitUntil: 'domcontentloaded' })
  await page.getByText('Brand Work').first().click()
  await page.waitForSelector('.brand-logo-card', { timeout: 15000 })
}
await goBrandWall()
const names = await page.$$eval('.brand-logo-card', els => [...new Set(els.map(e => e.getAttribute('title')).filter(Boolean))])
const only = arg('brands', '').split('|').filter(Boolean)
const mine = (only.length ? names.filter(n => only.includes(n)) : names.filter((_, i) => i % sn === si - 1)).slice(0, limit || undefined)

const report = { base, brands: [] }
for (const name of mine) {
  const rec = { name, campaigns: 0, years: [], yearOrderOk: true, samples: [] }
  try {
    const openBrand = async () => {
      await goBrandWall()
      await page.locator(`.brand-logo-card[title="${name.replace(/"/g, '\\"')}"]`).first().click()
      await page.waitForSelector('.campaign-section', { timeout: 15000 })
    }
    await openBrand()
    rec.years = await page.$$eval('.campaign-section-year', els => els.map(e => Number(e.textContent)))
    rec.campaigns = rec.years.length
    rec.yearOrderOk = rec.years.every((y, i) => i === 0 || !(y > rec.years[i - 1]))
    let needReopen = false
    const n = await page.locator('.campaign-section :is(.video-tile, .doc-tile, .sample-card)').count()
    for (let i = 0; i < n; i++) {
      const card = page.locator('.campaign-section :is(.video-tile, .doc-tile, .sample-card)').nth(i)
      const title = (await card.locator('.sample-card-title, .doc-tile-name').first().textContent().catch(() => '')) || (await card.getAttribute('aria-label').catch(() => '')) || `#${i}`
      if (needReopen) { await openBrand(); needReopen = false }
      const t0 = Date.now()
      const before = errors.length
      let status = 'ok', detail = ''
      try {
        await card.scrollIntoViewIfNeeded()
        await card.click({ timeout: 5000 })
        await page.waitForSelector('.asset-modal-box', { timeout: 8000 })
        const kind = await page.$eval('.asset-modal-box', e => e.className.match(/--(\w+)/)?.[1])
        detail = kind
        if (kind === 'doc' || kind === 'image') {
          await page.waitForFunction(() => {
            const c = document.querySelector('.asset-modal-box canvas.is-ready'); const im = document.querySelector('.asset-modal-box img.asset-modal-image')
            return (c && c.width > 300) || (im && im.complete && im.naturalWidth > 0) || document.querySelector('.asset-modal-failed')
          }, null, { timeout: 15000 })
        } else await page.waitForTimeout(400)
        if (await page.$('.asset-modal-failed')) status = 'preview-unavailable'
        await page.keyboard.press('Escape').catch(() => {})
        if (await page.$('.asset-modal-box')) await page.locator('.asset-modal-close').click({ timeout: 2000 }).catch(() => {})
      } catch (e) { status = 'fail'; needReopen = true; detail = String(e.message).split('\n')[0].slice(0, 120); await page.locator('.asset-modal-close').click({ timeout: 1000 }).catch(() => {}) }
      rec.samples.push({ title: title.trim(), status, detail, ms: Date.now() - t0, errors: errors.slice(before) })
    }
  } catch (e) { rec.fatal = String(e.message).split('\n')[0] }
  report.brands.push(rec)
  const bad = rec.samples.filter(s => s.status !== 'ok').length
  console.log(`${rec.fatal ? 'FATAL' : bad ? 'ISSUES' : 'ok'} ${name} campaigns=${rec.campaigns} samples=${rec.samples.length} bad=${bad} yearOrder=${rec.yearOrderOk}`)
}
await browser.close()
if (out) fs.writeFileSync(out, JSON.stringify(report, null, 2))
