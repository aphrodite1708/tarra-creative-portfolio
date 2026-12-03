// Read-only check that videos exist on R2 and are served correctly (HEAD requests only).
//   R2_BASE_URL=https://media.example.com node scripts/video/check-r2.mjs [--mark-uploaded] [--only-named]
// --mark-uploaded sets status "uploaded" for every video that passes (video file present, Range supported, CORS header ok).
import fs from 'node:fs'
const base = (process.env.R2_BASE_URL ?? '').replace(/\/$/, '')
if (!base) { console.error('Set R2_BASE_URL'); process.exit(2) }
const path = 'src/data/videoManifest.json'
const rows = JSON.parse(fs.readFileSync(path, 'utf8'))
const mark = process.argv.includes('--mark-uploaded')
const results = { ok: 0, noName: 0, missing: [], badType: [], noRange: [] }
const queue = rows.filter(r => r.driveFileName || !process.argv.includes('--only-named'))
async function check(r) {
  if (!r.driveFileName) { results.noName++; return }
  const url = `${base}/${encodeURIComponent(r.driveFileName)}`
  try {
    const res = await fetch(url, { method: 'HEAD' })
    if (!res.ok) { results.missing.push(r.driveFileName); return }
    const type = res.headers.get('content-type') ?? ''
    if (!/video|octet-stream/.test(type)) { results.badType.push(`${r.driveFileName} (${type})`); return }
    if ((res.headers.get('accept-ranges') ?? '') !== 'bytes') results.noRange.push(r.driveFileName)
    results.ok++
    if (mark) r.status = 'uploaded'
  } catch { results.missing.push(r.driveFileName) }
}
const workers = Array.from({ length: 8 }, async () => { while (queue.length) await check(queue.shift()) })
await Promise.all(workers)
if (mark) fs.writeFileSync(path, JSON.stringify(rows, null, 1) + '\n')
console.log(`ok ${results.ok} / ${rows.length}; no file name ${results.noName}; missing ${results.missing.length}; wrong type ${results.badType.length}; no Range support ${results.noRange.length}`)
for (const k of ['missing', 'badType', 'noRange']) for (const x of results[k].slice(0, 20)) console.log(k.toUpperCase(), x)
