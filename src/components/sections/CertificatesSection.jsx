import React, { useState } from 'react'
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Eye,
} from 'lucide-react'
import {
  FEATURED_AI_CERT,
  GOOGLE_AI_COURSES,
  CERTS,
} from '../../data/certificates.js'

function GoogleGMark({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  )
}

export default function CertificatesSection({
  certCategory,
  setCertCategory,
  onSelectCert,
}) {
  const [coursesOpen, setCoursesOpen] = useState(false)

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
            Industry-recognized specializations in artificial intelligence, full-stack web
            application engineering, visual design, and community leadership.
          </p>
        </div>

        {/* 1. Primary Featured Achievement: Google AI Professional Certificate */}
        <div className="featured-ai-wrapper fade-item">
          <div className="featured-ai-card">
            <div>
              <div className="featured-ai-badges">
                <span className="featured-issuer-pill">
                  <GoogleGMark size={15} />
                  <span>{FEATURED_AI_CERT.issuer}</span>
                </span>
              </div>

              <h3 className="featured-ai-title">{FEATURED_AI_CERT.title}</h3>
              <p className="featured-ai-desc">{FEATURED_AI_CERT.description}</p>

              <div className="featured-ai-meta-grid">
                <div className="featured-meta-box">
                  <span className="featured-meta-label">Completed</span>
                  <span className="featured-meta-val">{FEATURED_AI_CERT.completed}</span>
                </div>
                <div className="featured-meta-box">
                  <span className="featured-meta-label">Program Scope</span>
                  <span className="featured-meta-val">
                    {FEATURED_AI_CERT.courseCount} Individual Courses
                  </span>
                </div>
              </div>

              <div className="featured-ai-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onSelectCert(FEATURED_AI_CERT)}
                >
                  <Eye size={17} />
                  <span>View Certificate</span>
                </button>
                <a
                  href={FEATURED_AI_CERT.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <CheckCircle2 size={16} />
                  <span>Verify on Coursera</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>

            <div
              className="featured-cert-preview"
              onClick={() => onSelectCert(FEATURED_AI_CERT)}
              role="button"
              tabIndex={0}
              aria-label="Open Google AI Professional Certificate preview"
              onKeyDown={(e) => e.key === 'Enter' && onSelectCert(FEATURED_AI_CERT)}
            >
              <img
                src={`${import.meta.env.BASE_URL}certificates/${FEATURED_AI_CERT.image}`}
                alt="Google AI Professional Certificate issued to Muhammad Luqman by Google and Coursera"
                width={1400}
                height={1082}
                loading="lazy"
                decoding="async"
              />
              <div className="cert-zoom-overlay">
                <Eye size={28} />
                <span>View Full Certificate</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Interactive 8-Course Collection */}
        <div className="ai-courses-box fade-item">
          <div className="ai-courses-trigger-row">
            <div className="ai-courses-trigger-info">
              <h3>
                <span>Explore the 8 Courses</span>
                <span className="ai-courses-count-badge">8 / 8 Completed</span>
              </h3>
              <p>
                Inspect each individual Google AI course certificate with completion dates and
                official Coursera verification links.
              </p>
            </div>

            <button
              type="button"
              className="ai-courses-toggle-btn"
              onClick={() => setCoursesOpen((prev) => !prev)}
              aria-expanded={coursesOpen}
              aria-controls="google-ai-courses-gallery"
            >
              <span>
                {coursesOpen ? 'Hide Course Certificates' : 'View All 8 Course Certificates'}
              </span>
              {coursesOpen ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
            </button>
          </div>

          <div
            id="google-ai-courses-gallery"
            className={`ai-courses-expand ${coursesOpen ? 'open' : ''}`}
            aria-hidden={!coursesOpen}
          >
            <div className="ai-courses-expand-inner">
              <div className="ai-courses-grid">
                {GOOGLE_AI_COURSES.map((course, idx) => (
                  <article className="ai-course-card" key={course.id}>
                    <div
                      className="ai-course-thumb"
                      onClick={() => onSelectCert(course, GOOGLE_AI_COURSES, idx)}
                      role="button"
                      tabIndex={coursesOpen ? 0 : -1}
                      aria-label={`View certificate for ${course.title}`}
                      onKeyDown={(e) =>
                        e.key === 'Enter' && onSelectCert(course, GOOGLE_AI_COURSES, idx)
                      }
                    >
                      <img
                        src={`${import.meta.env.BASE_URL}certificates/${course.image}`}
                        alt={`${course.title} — Google & Coursera Certificate awarded to Muhammad Luqman`}
                        width={1400}
                        height={1082}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="ai-course-num">Course {course.number}</span>
                      <div className="cert-zoom-overlay">
                        <Eye size={22} />
                        <span>View</span>
                      </div>
                    </div>

                    <h4 className="ai-course-title">{course.title}</h4>
                    <div className="ai-course-date">Completed: {course.completed}</div>

                    <div className="ai-course-actions">
                      <button
                        type="button"
                        className="ai-course-link-btn"
                        tabIndex={coursesOpen ? 0 : -1}
                        onClick={() => onSelectCert(course, GOOGLE_AI_COURSES, idx)}
                      >
                        <Eye size={13} />
                        <span>View</span>
                      </button>
                      <a
                        href={course.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ai-course-link-btn"
                        tabIndex={coursesOpen ? 0 : -1}
                      >
                        <span>Verify</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3. Saylani Web Development & Other Technical / Leadership Credentials */}
        <div className="fade-item">
          <div className="certs-subhead">
            <h3>Web Development &amp; Technical Credentials</h3>

            <div className="filter-tabs" style={{ marginBottom: 0 }}>
              <button
                type="button"
                className={`filter-tab ${certCategory === 'all' ? 'active' : ''}`}
                onClick={() => setCertCategory('all')}
              >
                All ({CERTS.length})
              </button>
              <button
                type="button"
                className={`filter-tab ${certCategory === 'tech' ? 'active' : ''}`}
                onClick={() => setCertCategory('tech')}
              >
                Web &amp; Design
              </button>
              <button
                type="button"
                className={`filter-tab ${certCategory === 'leadership' ? 'active' : ''}`}
                onClick={() => setCertCategory('leadership')}
              >
                Leadership
              </button>
            </div>
          </div>

          <div className="certs-grid">
            {filteredCerts.map((cert) => (
              <article
                className={`card cert-card ${cert.featured ? 'cert-highlight' : ''}`}
                key={cert.id}
                onClick={() => onSelectCert(cert)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onSelectCert(cert)}
              >
                <div className="cert-img-container">
                  <img
                    src={`${import.meta.env.BASE_URL}certificates/${cert.image}`}
                    alt={`${cert.title} certificate awarded to Muhammad Luqman by ${cert.issuer}`}
                    width={1400}
                    height={990}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="cert-zoom-overlay">
                    <Eye size={26} />
                    <span>View Certificate</span>
                  </div>
                </div>

                <div className="cert-info" style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div className="cert-meta">
                    <span>{cert.categoryLabel}</span>
                    <span>{cert.duration || cert.year}</span>
                  </div>
                  <h4>{cert.title}</h4>
                  <p className="cert-desc" style={{ marginBottom: '10px' }}>
                    {cert.issuer}
                  </p>
                  <div className="cert-footer-row">
                    <span className="cert-credential-id">
                      {cert.credentialNo ? `No: ${cert.credentialNo}` : `Year: ${cert.year}`}
                    </span>
                    <span className="ai-course-link-btn">
                      <Eye size={13} />
                      <span>View Certificate</span>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
