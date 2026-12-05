import manifest from './videoManifest.json'

// Staged migration of UGC videos from Google Drive to Cloudflare R2.
// A video plays from R2 only when ALL of these hold:
//   1. VITE_R2_BASE_URL is set (empty = migration off, everything stays on Drive)
//   2. its manifest row has status "uploaded" and a driveFileName
// Otherwise (and whenever the R2 file fails to play) the Google Drive player is used,
// so a partial upload can never leave a broken tile.
// R2 object keys are the Drive file names exactly; the poster is the same name with .jpg.

export interface VideoRow {
  driveId: string
  sampleIds: string[]
  driveFileName: string
  status: 'pending' | 'uploaded'
  /** What the Drive file really is. Image-only UGC is shown as a photo, with no play button. */
  kind?: 'video' | 'image'
}

const R2_BASE_URL = ((import.meta.env.VITE_R2_BASE_URL as string | undefined) ?? '').replace(/\/$/, '')
const rows = new Map((manifest as VideoRow[]).map(r => [r.driveId, r]))

export type ResolvedVideo =
  | { kind: 'r2'; src: string; poster: string; thumbnail: string }
  | { kind: 'drive'; iframeUrl: string; thumbnail: string }

export function resolveVideo(driveId: string): ResolvedVideo {
  const row = rows.get(driveId)
  if (R2_BASE_URL && row && row.status === 'uploaded' && row.driveFileName) {
    const name = row.driveFileName
    const stem = name.replace(/\.[^.]+$/, '')
    return {
      kind: 'r2',
      src: `${R2_BASE_URL}/${encodeURIComponent(name)}`,
      poster: `${R2_BASE_URL}/${encodeURIComponent(stem)}.jpg`,
      thumbnail: `https://drive.google.com/thumbnail?id=${driveId}&sz=w400`,
    }
  }
  return {
    kind: 'drive',
    iframeUrl: `https://drive.google.com/file/d/${driveId}/preview`,
    thumbnail: `https://drive.google.com/thumbnail?id=${driveId}&sz=w400`,
  }
}

/** True when the Drive file is a picture (no play button, shown as an image). */
export function isDriveImage(driveId: string): boolean {
  return rows.get(driveId)?.kind === 'image'
}

export function driveImageUrl(driveId: string, width = 1600): string {
  return `https://drive.google.com/thumbnail?id=${driveId}&sz=w${width}`
}
