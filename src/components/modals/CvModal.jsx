import React from 'react'
import { ExternalLink, Download, X, Copy } from 'lucide-react'

export default function CvModal({ isOpen, onClose, copyToClipboard }) {
  if (!isOpen) return null

  return (
    <div
      className="modal-backdrop cv-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div className="modal-content cv-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-drag-handle" aria-hidden="true" />
        <div className="cv-modal-header">
          <div className="cv-header-left">
            <div className="brand-badge" style={{ width: 40, height: 40, fontSize: 14 }}>
              ML
            </div>
            <div>
              <h3 className="cv-modal-title">Muhammad Luqman — Curriculum Vitae</h3>
              <small className="cv-modal-subtitle">
                MERN Stack Developer &amp; Web Development Trainer at Saylani Mass IT · D.I. Khan
              </small>
            </div>
          </div>
          <div className="cv-header-actions">
            <a
              href={`${import.meta.env.BASE_URL}cv.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm cv-download-btn"
              title="Open Muhammad Luqman's CV in new tab"
            >
              <ExternalLink size={15} />
              <span>Open CV</span>
            </a>
            <a
              href={`${import.meta.env.BASE_URL}cv.pdf`}
              download="Muhammad_Luqman_CV.pdf"
              className="btn btn-secondary btn-sm"
              title="Download Official PDF"
            >
              <Download size={14} />
              <span>Download CV</span>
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

        <div className="cv-modal-body" style={{ padding: 0, background: '#181b18' }}>
          <iframe
            src={`${import.meta.env.BASE_URL}cv.pdf#toolbar=1`}
            title="Muhammad Luqman Curriculum Vitae"
            style={{
              width: '100%',
              height: '82vh',
              minHeight: '520px',
              border: 'none',
              display: 'block',
              background: '#ffffff',
            }}
          />
        </div>

        <div className="cv-modal-footer">
          <div className="cv-footer-meta">
            <span>📧 luqmandevelper@gmail.com</span>
            <span>📱 +92 345 0541641</span>
            <span>📍 D.I. Khan, KP, Pakistan</span>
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
              href={`${import.meta.env.BASE_URL}cv.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <ExternalLink size={14} />
              <span>Open CV</span>
            </a>
            <a
              href={`${import.meta.env.BASE_URL}cv.pdf`}
              download="Muhammad_Luqman_CV.pdf"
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
