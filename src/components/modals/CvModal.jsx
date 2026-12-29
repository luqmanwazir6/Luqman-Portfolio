import React, { useEffect, useRef, useState } from 'react'
import { ExternalLink, Download, X, Copy, FileText } from 'lucide-react'
import { CV_FILENAME, getCvPdfBytes, getCvPdfUrl } from '../../utils/cv.js'

export default function CvModal({ isOpen, onClose, copyToClipboard, onShowToast }) {
  const pagesContainerRef = useRef(null)
  const [status, setStatus] = useState('idle') // 'idle' | 'loading' | 'ready' | 'fallback'
  const [pageCount, setPageCount] = useState(0)

  const cvUrl = getCvPdfUrl()

  useEffect(() => {
    if (!isOpen) return undefined

    let cancelled = false
    let loadingTask = null
    let pdfDoc = null
    const container = pagesContainerRef.current

    async function renderPdfPages() {
      setStatus('loading')
      try {
        const bytes = getCvPdfBytes()
        const [pdfjsLib, workerMod] = await Promise.all([
          import('pdfjs-dist'),
          import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
        ])
        if (cancelled) return

        pdfjsLib.GlobalWorkerOptions.workerSrc = workerMod.default
        // Pass a fresh copy because pdf.js transfers/detaches the underlying ArrayBuffer to its worker
        loadingTask = pdfjsLib.getDocument({ data: bytes.slice() })
        pdfDoc = await loadingTask.promise
        if (cancelled) {
          if (typeof loadingTask?.destroy === 'function') {
            Promise.resolve(loadingTask.destroy()).catch(() => {})
          }
          return
        }

        setPageCount(pdfDoc.numPages)
        if (!container) return
        container.innerHTML = ''

        const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
        const availWidth = Math.max((container.clientWidth || 780) - 32, 280)

        for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum += 1) {
          const page = await pdfDoc.getPage(pageNum)
          if (cancelled) break

          const baseViewport = page.getViewport({ scale: 1 })
          const cssScale = Math.min(1.6, availWidth / baseViewport.width)
          const renderViewport = page.getViewport({ scale: cssScale * dpr })
          const displayViewport = page.getViewport({ scale: cssScale })

          const pageWrap = document.createElement('div')
          pageWrap.className = 'cv-pdf-page-card'

          const canvas = document.createElement('canvas')
          canvas.className = 'cv-pdf-page-canvas'
          canvas.width = Math.floor(renderViewport.width)
          canvas.height = Math.floor(renderViewport.height)
          canvas.style.width = `${Math.floor(displayViewport.width)}px`
          canvas.style.maxWidth = '100%'
          canvas.style.height = 'auto'
          canvas.setAttribute('aria-label', `CV Page ${pageNum} of ${pdfDoc.numPages}`)

          const ctx = canvas.getContext('2d', { alpha: false })
          await page.render({ canvasContext: ctx, viewport: renderViewport }).promise

          pageWrap.appendChild(canvas)
          container.appendChild(pageWrap)
        }

        if (!cancelled) setStatus('ready')
      } catch (err) {
        console.error('CvModal PDF render error:', err)
        if (!cancelled) setStatus('fallback')
      }
    }

    renderPdfPages()

    return () => {
      cancelled = true
      if (typeof loadingTask?.destroy === 'function') {
        Promise.resolve(loadingTask.destroy()).catch(() => {})
      } else if (typeof pdfDoc?.destroy === 'function') {
        Promise.resolve(pdfDoc.destroy()).catch(() => {})
      }
      if (container) container.innerHTML = ''
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div
      className="modal-backdrop cv-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Muhammad Luqman Curriculum Vitae"
    >
      <div className="modal-content cv-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-drag-handle" aria-hidden="true" />
        <div className="cv-modal-header">
          <div className="cv-header-left">
            <div className="cv-header-icon" aria-hidden="true">
              <FileText size={17} />
            </div>
            <div>
              <h3 className="cv-modal-title">Muhammad Luqman — Curriculum Vitae</h3>
              <small className="cv-modal-subtitle">
                Full Stack Web Developer{pageCount > 0 ? ` · ${pageCount} ${pageCount === 1 ? 'Page' : 'Pages'}` : ''}
              </small>
            </div>
          </div>
          <div className="cv-header-actions">
            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
              title="Open Muhammad Luqman's CV in new tab"
            >
              <ExternalLink size={15} />
              <span>Open CV</span>
            </a>
            <a
              href={cvUrl}
              download={CV_FILENAME}
              onClick={() => onShowToast?.(`Downloading ${CV_FILENAME}...`)}
              className="btn btn-secondary btn-sm"
              title={`Download ${CV_FILENAME}`}
            >
              <Download size={14} />
              <span>Download</span>
            </a>
            <button
              type="button"
              className="cv-close-btn"
              onClick={onClose}
              aria-label="Close CV Preview"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="cv-modal-body">
          {status === 'loading' && (
            <div className="cv-pdf-loading" role="status" aria-live="polite">
              <span className="loading-spinner" aria-hidden="true" />
              <span>Rendering CV PDF…</span>
            </div>
          )}

          {status === 'fallback' ? (
            <iframe
              src={`${cvUrl}#toolbar=1&view=FitH`}
              title="Muhammad Luqman Curriculum Vitae"
              style={{
                width: '100%',
                height: '76vh',
                minHeight: '460px',
                border: 'none',
                display: 'block',
                background: '#ffffff',
              }}
            />
          ) : (
            <div ref={pagesContainerRef} className="cv-pdf-pages" />
          )}
        </div>

        <div className="cv-modal-footer">
          <div className="cv-footer-meta">
            <span>luqmandevelper@gmail.com</span>
            <span>+92 336 3100606</span>
            <span>D.I. Khan, Pakistan</span>
          </div>
          <div className="cv-footer-btns">
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => copyToClipboard('luqmandevelper@gmail.com', 'Developer Email')}
            >
              <Copy size={13} />
              <span>Copy Email</span>
            </button>
            <a
              href={cvUrl}
              download={CV_FILENAME}
              onClick={() => onShowToast?.(`Downloading ${CV_FILENAME}...`)}
              className="btn btn-primary btn-sm"
            >
              <Download size={14} />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
