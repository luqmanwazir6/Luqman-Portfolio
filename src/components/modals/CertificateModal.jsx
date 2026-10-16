import React from 'react'
import { X } from 'lucide-react'

export default function CertificateModal({ cert, onClose }) {
  if (!cert) return null

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-drag-handle" aria-hidden="true" />
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close Certificate Preview"
        >
          <X size={20} />
        </button>

        <div className="modal-img-wrap">
          <img
            src={`${import.meta.env.BASE_URL}certificates/${cert.image}`}
            alt={cert.title}
          />
        </div>

        <div className="modal-body">
          <div className="cert-meta" style={{ marginBottom: '8px' }}>
            <span>{cert.categoryLabel}</span>
            <span>{cert.year || 'Certified'}</span>
          </div>
          <h3>{cert.title}</h3>
          <p style={{ color: 'var(--palette-primary)', fontWeight: 600, marginBottom: '10px' }}>
            Issued by: {cert.issuer}
          </p>
          <p className="cert-desc">{cert.description}</p>
        </div>
      </div>
    </div>
  )
}
