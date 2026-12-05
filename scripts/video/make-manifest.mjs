// Builds src/data/videoManifest.json from samples.ts (one row per Drive video).
// Existing rows keep their driveFileName/status, so re-running after adding videos is safe.
// node scripts/video/make-manifest.mjs
import fs from 'node:fs'
const src = fs.readFileSync('src/data/samples.ts', 'utf8')
const out = 'src/data/videoManifest.json'
const prev = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : []
const prevById = new Map(prev.map(r => [r.driveId, r]))
const rows = new Map()
const blockRe = /\{\s*id:\s*'([^']+)'[\s\S]*?\n\s{6}\}/g
for (const m of src.matchAll(blockRe)) {
  const block = m[0]
  const type = block.match(/\btype:\s*'([^']+)'/)?.[1]
  const url = block.match(/\burl:\s*'([^']+)'/)?.[1]
  if (!url || !(type === 'link' || type === 'video')) continue
  const driveId = url.match(/\/file\/d\/([^/?#]+)/)?.[1]
  if (!driveId) continue
  const row = rows.get(driveId) ?? { driveId, sampleIds: [], driveFileName: prevById.get(driveId)?.driveFileName ?? '', status: prevById.get(driveId)?.status ?? 'pending', ...(prevById.get(driveId)?.kind ? { kind: prevById.get(driveId).kind } : {}) }
  row.sampleIds.push(m[1])
  rows.set(driveId, row)
}
const list = [...rows.values()]
fs.writeFileSync(out, JSON.stringify(list, null, 1) + '\n')
console.log(list.length, 'videos;', list.filter(r => r.driveFileName).length, 'have a file name;', list.filter(r => r.status === 'uploaded').length, 'uploaded')
