import type { Sample } from './samples'
import { getSampleStep } from './brandCampaigns'

// Turns a campaign's flat sample list into the layout units the brand page draws:
// one big 9:16 video per unit with its own supporting documents beside it.

export type DocRole = 'brief' | 'storyline' | 'insight' | 'ticket' | 'data' | 'other'

export const DOC_ROLE_LABEL: Record<DocRole, string> = {
  brief: 'brief',
  storyline: 'storyline',
  insight: 'insight',
  ticket: 'booking',
  data: 'data',
  other: 'document',
}

export interface CampaignUnit {
  video: Sample
  docs: Sample[]
}

export interface CampaignLayout {
  /** Documents that apply to every video in a multi-video campaign. */
  shared: Sample[]
  units: CampaignUnit[]
  /** Campaigns with no video: documents only. */
  docsOnly: Sample[]
}

export function isVideoSample(s: Sample): boolean {
  return (s.type === 'link' || s.type === 'video') && !!s.url
}

export function getDocRole(s: Sample): DocRole {
  const id = `${s.id} ${s.title}`.toLowerCase()
  if (id.includes('data collection') || id.includes('data-collection')) return 'data'
  if (id.includes('ticket') || id.includes('itinerary') || id.includes('booking')) return 'ticket'
  const step = getSampleStep(s)
  if (step === 'brief') return 'brief'
  if (step === 'reporting') return 'insight'
  if (step === 'creative') return 'storyline'
  return 'other'
}

const DOC_ORDER: DocRole[] = ['brief', 'storyline', 'insight', 'ticket', 'data', 'other']
const sortDocs = (docs: Sample[]) =>
  [...docs].sort((a, b) => DOC_ORDER.indexOf(getDocRole(a)) - DOC_ORDER.indexOf(getDocRole(b)))

const STOP = new Set(['the', 'and', 'for', 'ugc', 'video', 'published', 'creator', 'reel', 'reels', 'story', 'stories', 'ig', 'tiktok', 'brief', 'insight', 'script', 'storyline', 'campaign', 'content', 'set', 'x'])

function tokens(s: Sample): Set<string> {
  const brand = s.brand.toLowerCase()
  return new Set(
    `${s.title}`
      .toLowerCase()
      .replace(/[^a-z0-9À-ɏ ]+/g, ' ')
      .split(/\s+/)
      .filter(t => t.length > 2 && !STOP.has(t) && !brand.includes(t) && !/^\d+$/.test(t)),
  )
}

export function buildCampaignLayout(samples: Sample[], unitDocs?: Record<string, string[]>): CampaignLayout {
  const videos = samples.filter(isVideoSample)
  const docs = samples.filter(s => !isVideoSample(s))

  if (videos.length === 0) return { shared: [], units: [], docsOnly: sortDocs(docs) }
  if (videos.length === 1) return { shared: [], units: [{ video: videos[0], docs: sortDocs(docs) }], docsOnly: [] }

  // Multi-video: a document belongs to a video only when it mentions a token that is
  // unique to that video's title (e.g. a creator name). Everything else is shared.
  const vTokens = videos.map(tokens)
  const unique = vTokens.map((set, i) =>
    new Set([...set].filter(t => vTokens.every((other, j) => j === i || !other.has(t)))),
  )
  const units: CampaignUnit[] = videos.map(video => ({ video, docs: [] }))
  const shared: Sample[] = []
  const manual = new Map<string, number>()
  videos.forEach((v, i) => (unitDocs?.[v.id] ?? []).forEach(id => manual.set(id, i)))
  for (const doc of docs) {
    if (manual.has(doc.id)) { units[manual.get(doc.id)!].docs.push(doc); continue }
    const dt = `${doc.title} ${doc.id}`.toLowerCase()
    const owners = unique.map((set, i) => ([...set].some(t => dt.includes(t)) ? i : -1)).filter(i => i >= 0)
    if (owners.length === 1) units[owners[0]].docs.push(doc)
    else shared.push(doc)
  }
  return { shared: sortDocs(shared), units: units.map(u => ({ ...u, docs: sortDocs(u.docs) })), docsOnly: [] }
}
