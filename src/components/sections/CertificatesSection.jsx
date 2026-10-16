import React from 'react'
import { Eye } from 'lucide-react'
import { CERTS } from '../../data/certificates.js'

export default function CertificatesSection({
  certCategory,
  setCertCategory,
  onSelectCert,
}) {
  const filteredCerts =
    certCategory === 'all' ? CERTS : CERTS.filter((c) => c.category === certCategory)

  return (
    <section className="fade-section" id="certificates">
      <div className="wrap">
        <div className="section-head fade-item">
          <h2 className="section-title">
            Certifications &amp; <span className="gradient-text">Achievements</span>
          </h2>
          <p className="section-desc">
            Professional technical training, leadership boot camps, and athletic championships.
            Click on any credential to view the original certificate in high resolution.
          </p>
        </div>

        <div className="fade-item">
          <div className="filter-tabs">
            <button
              type="button"
              className={`filter-tab ${certCategory === 'all' ? 'active' : ''}`}
              onClick={() => setCertCategory('all')}
            >
              All Credentials ({CERTS.length})
            </button>
            <button
              type="button"
              className={`filter-tab ${certCategory === 'tech' ? 'active' : ''}`}
              onClick={() => setCertCategory('tech')}
            >
              Tech &amp; Design
            </button>
            <button
              type="button"
              className={`filter-tab ${certCategory === 'leadership' ? 'active' : ''}`}
              onClick={() => setCertCategory('leadership')}
            >
              Leadership &amp; Community
            </button>
            <button
              type="button"
              className={`filter-tab ${certCategory === 'sports' ? 'active' : ''}`}
              onClick={() => setCertCategory('sports')}
            >
              Athletics &amp; Sports
            </button>
          </div>

          <div className="certs-grid">
            {filteredCerts.map((cert) => (
              <div
                className="card cert-card"
                key={cert.id}
                onClick={() => onSelectCert(cert)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onSelectCert(cert)}
              >
                <div className="cert-img-container">
                  <img
                    src={`${import.meta.env.BASE_URL}certificates/${cert.image}`}
                    alt={cert.title}
                    loading="lazy"
                  />
                  <div className="cert-zoom-overlay">
                    <Eye size={28} />
                  </div>
                </div>

                <div className="cert-info">
                  <div className="cert-meta">
                    <span>{cert.categoryLabel}</span>
                    {cert.year && <span>{cert.year}</span>}
                  </div>
                  <h3>{cert.title}</h3>
                  <p className="cert-desc">{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
