import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

// First-visit intro video. Configure with VITE_INTRO_VIDEO_URL (and optionally VITE_INTRO_POSTER_URL,
// VITE_INTRO_CAPTIONS_URL, a .vtt file). With no URL set nothing renders. Shown once per browser: closing
// it or finishing the video means it never shows again.
const SRC = (import.meta.env.VITE_INTRO_VIDEO_URL as string | undefined) || '/intro.mp4'
const POSTER = (import.meta.env.VITE_INTRO_POSTER_URL as string | undefined) ?? ''
const CAPTIONS = (import.meta.env.VITE_INTRO_CAPTIONS_URL as string | undefined) ?? ''
const KEY = 'tarra-intro-seen'
export const OPEN_EVENT = 'app:open-intro'
const CLOSE_MS = 180

function alreadySeen(): boolean {
  try { return localStorage.getItem(KEY) === '1' } catch { return false }
}
function markSeen() {
  try { localStorage.setItem(KEY, '1') } catch { /* private mode: it may show again, which is harmless */ }
}

export default function IntroVideoPopup() {
  const [open, setOpen] = useState(() => !!SRC && !alreadySeen())
  const [closing, setClosing] = useState(false)
  const [failed, setFailed] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)

  const close = useCallback(() => {
    markSeen()
    setClosing(true)
    window.setTimeout(() => setOpen(false), CLOSE_MS)
  }, [])

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, close])

  // The "watch my intro" link on the page can bring the popup back at any time.
  useEffect(() => {
    const reopen = () => { setClosing(false); setFailed(false); setOpen(true) }
    window.addEventListener(OPEN_EVENT, reopen)
    return () => window.removeEventListener(OPEN_EVENT, reopen)
  }, [])

  // If the file cannot be played, skip the popup silently rather than show a broken player.
  useEffect(() => { if (failed) setOpen(false) }, [failed])

  if (!open) return null

  return createPortal(
    <div className={`intro-overlay${closing ? ' is-closing' : ''}`} onClick={close}>
      <div className="intro-card" role="dialog" aria-modal="true" aria-label="Introduction video" onClick={e => e.stopPropagation()}>
        <span className="tile-tape intro-tape" aria-hidden="true" />
        <div className="intro-head">
          <span className="intro-title">Hello, watch me :)</span>
          <button ref={closeRef} type="button" className="asset-modal-close" onClick={close} aria-label="Close introduction video">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <video
          className="intro-video"
          src={SRC}
          poster={POSTER || undefined}
          controls
          playsInline
          preload="metadata"
          controlsList="nodownload"
          onEnded={markSeen}
          onError={() => setFailed(true)}
        >
          {CAPTIONS && <track kind="captions" src={CAPTIONS} srcLang="en" label="English" default />}
        </video>
      </div>
    </div>,
    document.body,
  )
}
