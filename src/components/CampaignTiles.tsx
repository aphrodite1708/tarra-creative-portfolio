import { useState } from 'react'
import { motion } from 'framer-motion'
import AssetModal, { getDriveFileId } from './AssetModal'
import PdfThumbnail from './PdfThumbnail'
import { resolveVideo, isDriveImage } from '../data/videoHosting'
import { DOC_ROLE_LABEL, getDocRole } from '../data/campaignLayout'
import type { CampaignUnit } from '../data/campaignLayout'
import type { Sample } from '../data/samples'

interface TileProps {
  sample: Sample
  onCaseStudyOpen?: (id: string) => void
}

function PlayIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <polygon points="7 4 20 12 7 20 7 4" />
    </svg>
  )
}

export function VideoTile({ sample }: TileProps) {
  const [open, setOpen] = useState(false)
  const [thumbFailed, setThumbFailed] = useState(false)
  const [posterFallback, setPosterFallback] = useState(false)
  const driveId = sample.url ? getDriveFileId(sample.url) : null
  const resolved = driveId ? resolveVideo(driveId) : null
  const isPhoto = !!driveId && isDriveImage(driveId)
  const poster = resolved ? (resolved.kind === 'r2' && !posterFallback ? resolved.poster : resolved.thumbnail) : null

  return (
    <>
      <motion.button
        type="button"
        className="video-tile"
        onClick={() => setOpen(true)}
        whileHover={{ y: -4, rotate: -0.6 }}
        whileTap={{ scale: 0.98 }}
        aria-label={`${isPhoto ? 'View image' : 'Play video'}: ${sample.title}`}
      >
        <span className="tile-tape" aria-hidden="true" />
        {poster && !thumbFailed && (
          <img
            src={poster}
            alt=""
            className="video-tile-poster"
            loading="lazy"
            decoding="async"
            onError={() => (resolved?.kind === 'r2' && !posterFallback ? setPosterFallback(true) : setThumbFailed(true))}
          />
        )}
        {!isPhoto && <span className="video-tile-play"><PlayIcon /></span>}
        <span className="video-tile-caption">Published UGC{sample.year ? ` · ${sample.year}` : ''}</span>
      </motion.button>
      {open && (
        <AssetModal
          asset={{ title: sample.title, type: sample.type, file: sample.file, url: sample.url }}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  )
}

export function DocTile({ sample, onCaseStudyOpen }: TileProps) {
  const [open, setOpen] = useState(false)
  const role = getDocRole(sample)
  const isCase = sample.type === 'case-study'
  const kindText = isCase ? 'case study' : DOC_ROLE_LABEL[role]
  const meta = sample.type === 'pdf' ? 'PDF' : sample.type === 'image' ? 'Image' : isCase ? 'Case study' : 'Document'

  const handleOpen = () => {
    if (isCase && sample.caseStudyId) onCaseStudyOpen?.(sample.caseStudyId)
    else setOpen(true)
  }

  return (
    <>
      <motion.button
        type="button"
        className="doc-tile"
        onClick={handleOpen}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.98 }}
      >
        <span className="doc-tile-thumb" aria-hidden="true">
          {sample.type === 'pdf' && sample.file ? (
            <PdfThumbnail file={sample.file} className="doc-tile-pdf" />
          ) : sample.type === 'image' && sample.file ? (
            <img src={sample.file} alt="" loading="lazy" decoding="async" className="doc-tile-img" />
          ) : (
            <span className="doc-tile-lines"><i /><i /><i /><i /></span>
          )}
        </span>
        <span className="doc-tile-text">
          <span className="doc-tile-kind">{kindText}</span>
          <span className="doc-tile-name">{sample.title}</span>
          <span className="doc-tile-meta">{meta}{sample.year ? ` · ${sample.year}` : ''}</span>
        </span>
      </motion.button>
      {open && (
        <AssetModal
          asset={{ title: sample.title, type: sample.type, file: sample.file, url: sample.url }}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  )
}

export function DocGrid({ docs, onCaseStudyOpen }: { docs: Sample[]; onCaseStudyOpen?: (id: string) => void }) {
  if (docs.length === 0) return null
  return (
    <div className="doc-grid">
      {docs.map(d => <DocTile key={d.id} sample={d} onCaseStudyOpen={onCaseStudyOpen} />)}
    </div>
  )
}

export function CampaignUnitView({ unit, compact, onCaseStudyOpen }: { unit: CampaignUnit; compact?: boolean; onCaseStudyOpen?: (id: string) => void }) {
  const many = unit.docs.length > 3
  return (
    <div className={`campaign-unit${unit.docs.length === 0 ? ' campaign-unit--solo' : ''}${compact ? ' campaign-unit--compact' : ''}`}>
      <VideoTile sample={unit.video} />
      {unit.docs.length > 0 && (
        <div className={`campaign-unit-docs${many ? ' campaign-unit-docs--many' : ''}`}>
          {unit.docs.map(d => <DocTile key={d.id} sample={d} onCaseStudyOpen={onCaseStudyOpen} />)}
        </div>
      )}
    </div>
  )
}
