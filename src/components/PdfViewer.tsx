import { useEffect, useRef, useState } from 'react'
import type { PDFDocumentProxy } from 'pdfjs-dist'

interface Props {
  file: string
}

export default function PdfViewer({ file }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const pdfRef = useRef<PDFDocumentProxy | null>(null)
  const touchStartRef = useRef<{ x: number; y: number } | null>(null)
  const [status, setStatus] = useState<'loading' | 'done' | 'error'>('loading')
  const [numPages, setNumPages] = useState(0)
  const [pageNum, setPageNum] = useState(1)
  const [hasRendered, setHasRendered] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    setStatus('loading')
    setPageNum(1)
    setNumPages(0)
    setHasRendered(false)

    async function load() {
      try {
        const pdfjsLib = await import('pdfjs-dist')
        pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
          'pdfjs-dist/build/pdf.worker.min.mjs',
          import.meta.url
        ).href
        const pdf = await pdfjsLib.getDocument({ url: file }).promise
        if (cancelled) return
        pdfRef.current = pdf
        setNumPages(pdf.numPages)
        setStatus('done')
      } catch {
        if (!cancelled) setStatus('error')
      }
    }

    load()
    return () => { cancelled = true }
  }, [file, attempt])

  useEffect(() => {
    if (numPages <= 1) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setPageNum(p => Math.min(numPages, p + 1))
      if (e.key === 'ArrowLeft') setPageNum(p => Math.max(1, p - 1))
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [numPages])

  useEffect(() => {
    if (status !== 'done' || !pdfRef.current) return
    let cancelled = false

    async function renderPage() {
      const pdf = pdfRef.current
      if (!pdf) return
      const page = await pdf.getPage(pageNum)
      if (cancelled) return
      const canvas = canvasRef.current
      if (!canvas) return
      const containerWidth = wrapRef.current?.clientWidth ?? 800
      const base = page.getViewport({ scale: 1 })
      const scale = Math.min((containerWidth - 24) / base.width, 2.2)
      const viewport = page.getViewport({ scale })
      // Render off-screen, then swap in one step so the visible canvas never flashes blank or resizes mid-render.
      const buffer = document.createElement('canvas')
      buffer.width = viewport.width
      buffer.height = viewport.height
      await page.render({ canvas: buffer, viewport }).promise
      if (cancelled) return
      canvas.width = buffer.width
      canvas.height = buffer.height
      canvas.getContext('2d')?.drawImage(buffer, 0, 0)
      setHasRendered(true)
    }

    renderPage().catch(() => { if (!cancelled) setStatus('error') })
    return () => { cancelled = true }
  }, [status, pageNum])

  if (status === 'error') {
    return (
      <div className="asset-modal-failed" role="alert">
        <span className="asset-modal-stamp">Couldn't open</span>
        <p>This file didn't load. Try again, or close it and open another.</p>
        <button type="button" className="asset-modal-retry" onClick={() => setAttempt(a => a + 1)}>Try again</button>
      </div>
    )
  }

  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0]
    touchStartRef.current = { x: t.clientX, y: t.clientY }
  }

  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartRef.current
    touchStartRef.current = null
    if (!start || numPages <= 1) return
    const t = e.changedTouches[0]
    const dx = t.clientX - start.x
    const dy = t.clientY - start.y
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.5) return
    if (dx < 0) setPageNum(p => Math.min(numPages, p + 1))
    else setPageNum(p => Math.max(1, p - 1))
  }

  return (
    <div className="pdf-viewer">
      <div
        className="pdf-viewer-canvas-wrap"
        ref={wrapRef}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <canvas
          ref={canvasRef}
          className={`pdf-viewer-canvas${hasRendered ? ' is-ready' : ''}`}
          onContextMenu={e => e.preventDefault()}
        />
        {!hasRendered && (
          <div className="asset-modal-skeleton" aria-live="polite">
            <span className="asset-modal-skeleton-label">turning to page 1…</span>
          </div>
        )}
      </div>
      {numPages > 1 && (
        <div className="pdf-viewer-nav">
          <button
            className="pdf-viewer-nav-btn"
            onClick={() => setPageNum(p => Math.max(1, p - 1))}
            disabled={pageNum <= 1}
            aria-label="Previous page"
          >
            ‹
          </button>
          <span className="pdf-viewer-nav-label">{pageNum} / {numPages}</span>
          <button
            className="pdf-viewer-nav-btn"
            onClick={() => setPageNum(p => Math.min(numPages, p + 1))}
            disabled={pageNum >= numPages}
            aria-label="Next page"
          >
            ›
          </button>
          <span className="pdf-viewer-nav-hint">Swipe or tap the arrows to browse pages</span>
        </div>
      )}
    </div>
  )
}
