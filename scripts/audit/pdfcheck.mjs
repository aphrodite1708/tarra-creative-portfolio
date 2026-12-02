// Parses every PDF registered in samples.ts with pdf.js (no browser): node scripts/audit/pdfcheck.mjs [--json out.json]
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
const root = process.cwd()
const src = fs.readFileSync(path.join(root, 'src/data/samples.ts'), 'utf8')
const files = [...new Set([...src.matchAll(/\bfile:\s*'([^']+)'/g)].map(m => m[1]))].filter(f => !/\.(png|jpe?g|webp|gif|svg|mp4)$/i.test(f))
const pdfjs = await import(path.join(root, 'node_modules/pdfjs-dist/legacy/build/pdf.mjs'))
const out = []
for (const f of files) {
  const p = path.join(root, 'public', f)
  const rec = { file: f }
  try {
    const st = fs.statSync(p); rec.mb = +(st.size / 1048576).toFixed(1)
    if (!/\.pdf$/i.test(f)) { rec.problem = 'not-a-pdf-extension'; out.push(rec); continue }
    const head = fs.readFileSync(p).subarray(0, 5).toString()
    if (!head.startsWith('%PDF')) { rec.problem = 'bad-header'; out.push(rec); continue }
    const t0 = Date.now()
    const task = pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(p)), useSystemFonts: true, verbosity: 0 })
    const doc = await task.promise
    rec.pages = doc.numPages
    const page = await doc.getPage(1); const v = page.getViewport({ scale: 1 }); rec.w = Math.round(v.width); rec.h = Math.round(v.height)
    rec.ms = Date.now() - t0
    await task.destroy()
  } catch (e) { rec.problem = 'parse-error: ' + String(e.message).slice(0, 80) }
  out.push(rec)
}
const bad = out.filter(r => r.problem)
const big = out.filter(r => !r.problem && r.mb > 20)
console.log(JSON.stringify({ checked: out.length, broken: bad.length, over20MB: big.length }))
for (const r of bad) console.log('BROKEN', r.file, r.problem)
for (const r of big.sort((a, b) => b.mb - a.mb).slice(0, 15)) console.log('BIG', r.file, r.mb + 'MB', (r.ms ?? '') + 'ms')
const i = process.argv.indexOf('--json'); if (i > -1) fs.writeFileSync(process.argv[i + 1], JSON.stringify(out, null, 2))
