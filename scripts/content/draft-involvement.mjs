// First-pass "what I did" drafts for every campaign, built only from the evidence registered for it
// (which document types exist, how many videos, numbers written in its insight descriptions).
// node scripts/content/draft-involvement.mjs   -> src/data/involvementDrafts.json
// Existing entries marked reviewed:true or edited by hand are never overwritten.
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const { build } = require(path.resolve('node_modules/esbuild'))
const tmp = path.resolve('node_modules/.cache-draft'); fs.mkdirSync(tmp, { recursive: true })
fs.writeFileSync(path.join(tmp, 'entry.ts'), `
import { BRAND_CAMPAIGNS, getCampaignSamples } from '${path.resolve('src/data/brandCampaigns').replace(/\\/g, '/')}'
import { getDocRole, isVideoSample } from '${path.resolve('src/data/campaignLayout').replace(/\\/g, '/')}'
export const run = () => BRAND_CAMPAIGNS.map(c => {
  const s = getCampaignSamples(c)
  return { id: c.id, brand: c.brand, title: c.title, videos: s.filter(isVideoSample).length,
    docs: s.filter(x => !isVideoSample(x)).map(x => ({ role: getDocRole(x), title: x.title, desc: x.description ?? '', sourcing: /sourcing|talent list|creator list/i.test(x.id + x.title) })) }
})`)
await build({ entryPoints: [path.join(tmp, 'entry.ts')], bundle: true, platform: 'node', format: 'cjs', outfile: path.join(tmp, 'out.cjs'), logLevel: 'error' })
const { run } = require(path.join(tmp, 'out.cjs'))

const num = '(\\d{1,3}(?:[.,]\\d{3})+|\\d+(?:\\.\\d+)?\\s?[KkMm]?)'
function topMetric(docs) {
  let best = null
  for (const d of docs.filter(x => x.role === 'insight')) {
    for (const m of d.desc.matchAll(new RegExp(`${num}\\s*(plays|views|accounts reached|impressions)`, 'gi'))) {
      let v = parseFloat(m[1].replace(/,/g, '')); if (/k/i.test(m[1])) v *= 1e3; if (/m/i.test(m[1])) v *= 1e6
      if (!best || v > best.v) best = { v, label: `${m[1].trim()} ${m[2].toLowerCase()}` }
    }
  }
  return best?.label
}
const out = path.resolve('src/data/involvementDrafts.json')
const prev = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : {}
const result = { ...prev }
let drafted = 0, kept = 0
for (const c of run()) {
  if (prev[c.id]?.reviewed) { kept++; continue }
  const has = r => c.docs.some(d => d.role === r)
  const parts = []
  if (has('brief')) parts.push('wrote the campaign brief')
  if (has('storyline')) parts.push('scripted the content')
  if (c.docs.some(d => d.sourcing)) parts.push('sourced and shortlisted the creators')
  if (has('ticket')) parts.push('handled creator travel and bookings')
  if (c.videos > 0) parts.push(c.videos === 1 ? 'directed the creator through to the published video' : `directed ${c.videos} creators through to published videos`)
  const metric = topMetric(c.docs)
  if (has('insight')) parts.push(metric ? `reported the results back to the brand (up to ${metric})` : 'reported the results back to the brand')
  if (parts.length === 0) continue
  const text = `I ${parts.length > 1 ? parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1] : parts[0]}.`
  result[c.id] = { text: text.charAt(0).toUpperCase() === 'I' ? text : text, reviewed: false }
  drafted++
}
fs.writeFileSync(out, JSON.stringify(result, null, 1) + '\n')
console.log(`drafted ${drafted}, kept ${kept} reviewed, total ${Object.keys(result).length}`)
const ids = Object.keys(result); for (const id of [ids[0], ids[40], ids[200]]) console.log('-', id, '=>', result[id]?.text)
