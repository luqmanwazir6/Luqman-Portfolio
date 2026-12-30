import React, { useEffect, useRef } from 'react'
import { X, ExternalLink, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react'

export default function CertificateModal({
  cert,
  certList,
  certIndex,
  onNavigate,
  onClose,
}) {
  const closeBtnRef = useRef(null)

  useEffect(() => {
    if (!cert) return undefined

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    const handleKey = (e) => {
      const hasList = Array.isArray(certList) && certList.length > 1
      if (e.key === 'ArrowLeft' && hasList && certIndex > 0) {
        onNavigate(certIndex - 1)
      } else if (e.key === 'ArrowRight' && hasList && certIndex < certList.length - 1) {
        onNavigate(certIndex + 1)
      }
    }

    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [cert, certList, certIndex, onNavigate])

  if (!cert) return null

  const hasList = Array.isArray(certList) && certList.length > 1
  const hasPrev = hasList && certIndex > 0
  const hasNext = hasList && certIndex < certList.length - 1

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={cert.title}
    >
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-drag-handle" aria-hidden="true" />
        <button
          ref={closeBtnRef}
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
            alt={`${cert.title} certificate issued to Muhammad Luqman by ${cert.issuer}`}
            width={cert.width || 1400}
            height={cert.height || 1082}
            decoding="async"
          />
        </div>

        <div className="modal-body">
          <div className="cert-meta" style={{ marginBottom: '8px' }}>
            <span>{cert.categoryLabel}</span>
            <span>{cert.completed || cert.duration || cert.year || 'Verified'}</span>
          </div>

          <h3>{cert.title}</h3>
          <p className="cert-modal-issuer">Issued by: {cert.issuer}</p>
          <p className="cert-desc">{cert.description}</p>

          {cert.credentialNo && (
            <p className="cert-credential-id" style={{ marginTop: '10px' }}>
              Credential ID: {cert.credentialNo}
            </p>
          )}

          {(cert.verifyUrl || hasList) && (
            <div className="modal-actions-row">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {hasList && (
                  <>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      disabled={!hasPrev}
                      style={{ opacity: hasPrev ? 1 : 0.45 }}
                      onClick={() => hasPrev && onNavigate(certIndex - 1)}
                    >
                      <ChevronLeft size={15} />
                      <span>Previous</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      disabled={!hasNext}
                      style={{ opacity: hasNext ? 1 : 0.45 }}
                      onClick={() => hasNext && onNavigate(certIndex + 1)}
                    >
                      <span>Next</span>
                      <ChevronRight size={15} />
                    </button>
                  </>
                )}
              </div>

              {cert.verifyUrl && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <CheckCircle2 size={15} />
                  <span>Verify Credential</span>
                  <ExternalLink size={13} />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
