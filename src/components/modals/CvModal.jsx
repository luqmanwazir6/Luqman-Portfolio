import React, { useState } from 'react'
import { ExternalLink, Download, X, Copy, FileText } from 'lucide-react'
import { CV_FILENAME, downloadCvPdf, getCvPdfUrl } from '../../utils/cv.js'

export default function CvModal({ isOpen, onClose, copyToClipboard, onShowToast }) {
  const [downloading, setDownloading] = useState(false)

  if (!isOpen) return null

  const cvUrl = getCvPdfUrl()

  const handleDownload = async (e) => {
    e.preventDefault()
    if (downloading) return
    setDownloading(true)
    try {
      await downloadCvPdf(onShowToast)
    } finally {
      setDownloading(false)
    }
  }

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
                Full Stack Web Developer &amp; Web Development Trainer at Saylani Mass IT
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
              onClick={handleDownload}
              className="btn btn-secondary btn-sm"
              title="Download Official PDF"
            >
              <Download size={14} />
              <span>{downloading ? 'Downloading...' : 'Download'}</span>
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

        <div className="cv-modal-body" style={{ padding: 0 }}>
          <object
            data={`${cvUrl}#toolbar=1&view=FitH`}
            type="application/pdf"
            aria-label="Muhammad Luqman Curriculum Vitae PDF Preview"
            style={{
              width: '100%',
              height: '76vh',
              minHeight: '460px',
              border: 'none',
              display: 'block',
              background: '#ffffff',
            }}
          >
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
            >
              <div className="cv-embed-fallback">
                <p>Inline PDF preview is not supported by this browser view.</p>
                <div className="cv-footer-btns">
                  <a
                    href={cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <ExternalLink size={14} />
                    <span>Open CV</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleDownload}
                    className="btn btn-secondary btn-sm"
                  >
                    <Download size={14} />
                    <span>Download CV</span>
                  </button>
                </div>
              </div>
            </iframe>
          </object>
        </div>

        <div className="cv-modal-footer">
          <div className="cv-footer-meta">
            <span>luqmandevelper@gmail.com</span>
            <span>+92 345 0541641</span>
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
              onClick={handleDownload}
              className="btn btn-primary btn-sm"
            >
              <Download size={14} />
              <span>{downloading ? 'Downloading...' : 'Download CV'}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
