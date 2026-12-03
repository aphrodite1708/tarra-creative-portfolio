// Static data audit: node scripts/audit/integrity.mjs [--json out.json]
// Checks samples.ts + brandCampaigns.ts against public/ without running the app.
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const read = p => fs.readFileSync(path.join(root, p), 'utf8')

function blocks(src, open = '{', close = '}', pred = () => true) {
  const out = []
  const stack = []
  for (let i = 0; i < src.length; i++) {
    const c = src[i]
    if (c === open) stack.push(i)
    else if (c === close) {
      const s = stack.pop()
      if (s === undefined) continue
      const b = src.slice(s, i + 1)
      if (pred(b)) out.push(b)
    }
  }
  return out
}

const pick = (b, k) => b.match(new RegExp(`\\b${k}:\\s*(['"])((?:\\\\.|(?!\\1).)*)\\1`))?.[2] ?? null

const samples = blocks(read('src/data/samples.ts'), '{', '}', b => /^\{\s*id:\s*'/.test(b)).map(b => ({
  id: pick(b, 'id'), brand: pick(b, 'brand'), type: pick(b, 'type'),
  file: pick(b, 'file'), url: pick(b, 'url'), thumbnail: pick(b, 'thumbnail'), year: pick(b, 'year'),
}))

const campSrc = read('src/data/brandCampaigns.ts')
const campaigns = blocks(campSrc, '{', '}', b => /\bsampleIds:\s*\[/.test(b)).map(b => ({
  id: pick(b, 'id'), brand: pick(b, 'brand'), year: pick(b, 'year'),
  ids: [...(b.match(/sampleIds:\s*\[([^\]]*)\]/s)?.[1] ?? '').matchAll(/'([^']+)'/g)].map(m => m[1]),
}))

const ids = new Map()
const dupIds = []
for (const s of samples) { if (ids.has(s.id)) dupIds.push(s.id); ids.set(s.id, s) }

const missingFiles = samples.filter(s => s.file && !fs.existsSync(path.join(root, 'public', s.file)))
const missingThumbs = samples.filter(s => s.thumbnail && !s.thumbnail.startsWith('http') && !fs.existsSync(path.join(root, 'public', s.thumbnail)))
const dangling = campaigns.flatMap(c => c.ids.filter(i => !ids.has(i)).map(i => ({ campaign: c.id, sample: i })))

const refCount = new Map()
for (const c of campaigns) for (const i of c.ids) refCount.set(i, (refCount.get(i) ?? 0) + 1)
const unreferenced = samples.filter(s => !refCount.has(s.id))
const multiCampaign = [...refCount].filter(([, n]) => n > 1).map(([id, n]) => ({ sample: id, campaigns: n }))

const driveId = u => u?.match(/\/file\/d\/([^/]+)/)?.[1] ?? u?.match(/[?&]id=([^&]+)/)?.[1] ?? null
const drive = samples.filter(s => s.url && /drive\.google|docs\.google/.test(s.url))
const nonStandardDrive = drive.filter(s => !/\/file\/d\/[^/]+\/(view|preview)/.test(s.url))
const otherHosts = samples.filter(s => s.url && !/drive\.google|docs\.google/.test(s.url)).map(s => ({ id: s.id, url: s.url }))

const registeredFiles = new Set(samples.flatMap(s => [s.file, s.thumbnail]).filter(Boolean))
const walk = d => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]) : []
const diskFiles = walk(path.join(root, 'public/samples')).map(f => '/' + path.relative(path.join(root, 'public'), f).split(path.sep).join('/')).filter(f => !f.endsWith('.DS_Store'))
const unregisteredFiles = diskFiles.filter(f => !registeredFiles.has(f))

const brandCounts = {}
for (const c of campaigns) {
  const b = (brandCounts[c.brand] ??= { campaigns: 0, assets: 0, video: 0, pdf: 0, image: 0, other: 0 })
  b.campaigns++
  for (const i of c.ids) {
    const s = ids.get(i)
    if (!s) continue
    b.assets++
    if (s.type === 'video' || (s.type === 'link' && driveId(s.url))) b.video++
    else if (s.type === 'pdf') b.pdf++
    else if (s.type === 'image') b.image++
    else b.other++
  }
}

const report = {
  totals: { samples: samples.length, campaigns: campaigns.length, brands: Object.keys(brandCounts).length, driveMedia: drive.filter(s => s.type !== 'pdf' && s.type !== 'image').length },
  unregisteredFiles, dupIds, missingFiles: missingFiles.map(s => ({ id: s.id, file: s.file })),
  missingThumbs: missingThumbs.map(s => ({ id: s.id, thumbnail: s.thumbnail })),
  dangling, unreferenced: unreferenced.map(s => s.id), multiCampaign,
  nonStandardDrive: nonStandardDrive.map(s => ({ id: s.id, url: s.url })), otherHosts,
  brandCounts,
}

const outIdx = process.argv.indexOf('--json')
if (outIdx > -1) fs.writeFileSync(process.argv[outIdx + 1], JSON.stringify(report, null, 2))
console.log(JSON.stringify({
  totals: report.totals,
  dupIds: dupIds.length, missingFiles: missingFiles.length, missingThumbs: missingThumbs.length,
  unregisteredFiles: unregisteredFiles.length, dangling: dangling.length, unreferenced: unreferenced.length, multiCampaign: multiCampaign.length,
  nonStandardDrive: nonStandardDrive.length, otherHosts: otherHosts.length,
}, null, 2))
for (const f of unregisteredFiles.slice(0, 20)) console.log('unregisteredFile', f)
for (const k of ['missingFiles', 'dangling', 'nonStandardDrive']) for (const r of report[k].slice(0, 20)) console.log(k, JSON.stringify(r))
process.exitCode = dupIds.length + missingFiles.length + dangling.length ? 1 : 0
