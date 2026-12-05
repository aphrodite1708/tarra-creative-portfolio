import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import PdfViewer from './PdfViewer'
import { resolveVideo, isDriveImage, driveImageUrl } from '../data/videoHosting'

export function getDriveFileId(url: string): string | null {
  const m = url.match(/\/file\/d\/([^/?#]+)/)
  return m ? m[1] : null
}

export interface AssetModalAsset {
  title: string
  type: string
  file?: string
  url?: string
}

interface Props {
  asset: AssetModalAsset
  onClose: () => void
}

const LOAD_TIMEOUT_MS = 15000
const CLOSE_MS = 180

type LoadState = 'loading' | 'ready' | 'failed'

function Skeleton({ label }: { label: string }) {
  return (
    <div className="asset-modal-skeleton" aria-live="polite">
      <span className="asset-modal-skeleton-label">{label}</span>
    </div>
  )
}

function FailedState({ onRetry }: { onRetry?: () => void }) {
  return (
    <div className="asset-modal-failed" role="alert">
      <span className="asset-modal-stamp">Couldn't open</span>
      <p>This file didn't load. Try again, or close it and open another.</p>
      {onRetry && (
        <button type="button" className="asset-modal-retry" onClick={onRetry}>Try again</button>
      )}
    </div>
  )
}

export default function AssetModal({ asset, onClose }: Props) {
  const { title, type, file, url } = asset
  const driveFileId = url ? getDriveFileId(url) : null
  const driveEmbed = driveFileId ? `https://drive.google.com/file/d/${driveFileId}/preview` : null
  const driveIsImage = !!driveFileId && isDriveImage(driveFileId)
  const isVideoLike = (type === 'link' || type === 'video') && !!driveEmbed && !driveIsImage
  const [r2Failed, setR2Failed] = useState(false)
  const video = isVideoLike && driveFileId ? resolveVideo(driveFileId) : null
  const useR2 = video?.kind === 'r2' && !r2Failed
  const isPdfFile = type === 'pdf' && !!file && /\.pdf($|\?)/i.test(file)
  // Some images are registered as type 'pdf'; the file extension decides how to show it.
  const isImage = driveIsImage || (!!file && (type === 'image' || /\.(png|jpe?g|webp|gif)($|\?)/i.test(file)))
  const imageSrc = driveIsImage && driveFileId ? driveImageUrl(driveFileId) : file
  const isOfficeFile = !!file && /\.(docx?|pptx?|xlsx?)($|\?)/i.test(file)

  const [closing, setClosing] = useState(false)
  const [state, setState] = useState<LoadState>('loading')
  const [attempt, setAttempt] = useState(0)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const openerRef = useRef<Element | null>(null)

  const requestClose = useCallback(() => {
    setClosing(true)
    window.setTimeout(onClose, CLOSE_MS)
  }, [onClose])

  useEffect(() => {
    openerRef.current = document.activeElement
    closeBtnRef.current?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') requestClose() }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      if (openerRef.current instanceof HTMLElement) openerRef.current.focus()
    }
  }, [requestClose])

  const needsTimer = (isVideoLike && !useR2) || isImage || (!isPdfFile && !isOfficeFile && !!(file ?? url))
  useEffect(() => {
    setState('loading')
    if (!needsTimer) return
    const t = window.setTimeout(() => setState(s => (s === 'loading' ? 'failed' : s)), LOAD_TIMEOUT_MS)
    return () => window.clearTimeout(t)
  }, [attempt, needsTimer, file, url, r2Failed])

  const retry = () => setAttempt(a => a + 1)
  const ready = () => setState('ready')
  const failed = () => setState('failed')

  let boxModifier = 'doc'
  let body: React.ReactNode

  if (isVideoLike && useR2 && video?.kind === 'r2') {
    // Self-hosted on R2: native player, the custom cursor keeps working. Any error falls back to the Drive player below.
    boxModifier = 'video'
    body = (
      <div className="asset-modal-frame-wrap asset-modal-frame-wrap--video">
        {state === 'loading' && <Skeleton label="fetching the reel…" />}
        <video
          key={attempt}
          className={`asset-modal-video${state === 'ready' ? ' is-ready' : ''}`}
          src={video.src}
          poster={video.poster}
          controls
          playsInline
          preload="metadata"
          controlsList="nodownload"
          onContextMenu={e => e.preventDefault()}
          onLoadedMetadata={ready}
          onError={() => { setR2Failed(true); setState('loading') }}
        />
      </div>
    )
  } else if (isVideoLike) {
    boxModifier = 'video'
    body = (
      <div
        className="asset-modal-frame-wrap asset-modal-frame-wrap--video"
        onMouseEnter={() => window.dispatchEvent(new Event('app:cursor-hide'))}
        onMouseLeave={e => window.dispatchEvent(new CustomEvent('app:cursor-show', { detail: { x: e.clientX, y: e.clientY } }))}
      >
        {state === 'loading' && <Skeleton label="fetching the reel…" />}
        {state === 'failed' && <FailedState onRetry={retry} />}
        {state !== 'failed' && (
          <iframe
            key={`${attempt}-${r2Failed}`}
            src={driveEmbed!}
            title={title}
            className={`asset-modal-iframe${state === 'ready' ? ' is-ready' : ''}`}
            allow="autoplay"
            allowFullScreen
            onLoad={ready}
          />
        )}
        {/* Hides Google's own "open in Drive" pop-out arrow in the player's top-right corner */}
        <div className="asset-modal-popout-cover" aria-hidden="true" />
      </div>
    )
  } else if (isImage) {
    boxModifier = 'image'
    body = (
      <div className="asset-modal-frame-wrap asset-modal-frame-wrap--image">
        {state === 'loading' && <Skeleton label="developing the photo…" />}
        {state === 'failed' && <FailedState onRetry={retry} />}
        {state !== 'failed' && (
          <img
            key={attempt}
            src={imageSrc}
            alt={title}
            className={`asset-modal-image${state === 'ready' ? ' is-ready' : ''}`}
            onLoad={ready}
            onError={failed}
            onContextMenu={e => e.preventDefault()}
            draggable={false}
          />
        )}
      </div>
    )
  } else if (isPdfFile) {
    // Rendered to canvas — no native browser PDF toolbar (no download/print/save-as)
    boxModifier = 'doc'
    body = (
      <div className="asset-modal-frame-wrap asset-modal-frame-wrap--doc">
        <PdfViewer file={file!} />
      </div>
    )
  } else if (isOfficeFile) {
    boxModifier = 'doc'
    body = <div className="asset-modal-frame-wrap asset-modal-frame-wrap--doc"><FailedState /></div>
  } else if (file || url) {
    // Any other document type the browser can render inline (e.g. plain text)
    boxModifier = 'doc'
    body = (
      <div className="asset-modal-frame-wrap asset-modal-frame-wrap--doc">
        {state === 'loading' && <Skeleton label="turning to page 1…" />}
        {state === 'failed' && <FailedState onRetry={retry} />}
        {state !== 'failed' && (
          <iframe
            key={attempt}
            src={file ?? url}
            className={`asset-modal-iframe${state === 'ready' ? ' is-ready' : ''}`}
            title={title}
            onLoad={ready}
          />
        )}
      </div>
    )
  } else {
    body = <FailedState />
  }

  return createPortal(
    <div
      className={`asset-modal-overlay${closing ? ' is-closing' : ''}`}
      onClick={requestClose}
    >
      <div
        className={`asset-modal-box asset-modal-box--${boxModifier}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={e => e.stopPropagation()}
      >
        <div className="asset-modal-head">
          <div className="asset-modal-title">{title}</div>
          <button ref={closeBtnRef} className="asset-modal-close" onClick={requestClose} aria-label="Close">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        {body}
      </div>
    </div>,
    document.body
  )
}
