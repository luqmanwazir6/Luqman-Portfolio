import React, { useState } from 'react'
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Eye,
} from 'lucide-react'
import { GoogleGMark } from '../common/BrandIcons.jsx'
import {
  FEATURED_AI_CERT,
  GOOGLE_AI_COURSES,
  FEATURED_AI_ESSENTIALS,
  GOOGLE_AI_ESSENTIALS_COURSES,
  CERTS,
} from '../../data/certificates.js'

export default function CertificatesSection({
  certCategory,
  setCertCategory,
  onSelectCert,
}) {
  const [coursesOpen, setCoursesOpen] = useState(false)
  const [coursesMounted, setCoursesMounted] = useState(false)
  const [essentialsOpen, setEssentialsOpen] = useState(false)
  const [essentialsMounted, setEssentialsMounted] = useState(false)

  const handleToggleCourses = () => {
    setCoursesMounted(true)
    setCoursesOpen((prev) => !prev)
  }

  const handleToggleEssentials = () => {
    setEssentialsMounted(true)
    setEssentialsOpen((prev) => !prev)
  }

  const handleCardKeyDown = (e, cert, list = null, idx = 0) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onSelectCert(cert, list, idx)
    }
  }

  const filteredCerts =
    certCategory === 'all' ? CERTS : CERTS.filter((c) => c.category === certCategory)

  return (
    <section className="fade-section" id="certificates">
      <div className="wrap">
        <div className="section-head fade-item">
          <h2 className="section-title">
            <span className="gradient-text">Certificates</span>
          </h2>
          <p className="section-desc">
            Verified credentials in artificial intelligence, full-stack web engineering, visual
            design, and leadership.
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
              onKeyDown={(e) => handleCardKeyDown(e, FEATURED_AI_CERT)}
            >
              <img
                src={`${import.meta.env.BASE_URL}certificates/${FEATURED_AI_CERT.image}`}
                alt="Google AI Professional Certificate issued to Muhammad Luqman by Google and Coursera"
                width={FEATURED_AI_CERT.width || 1400}
                height={FEATURED_AI_CERT.height || 1082}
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

        {/* 2. Interactive 8-Course Collection (lazy-mounted on first expand to save ~1.2MB initial load) */}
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
              onClick={handleToggleCourses}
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
              {coursesMounted && (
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
                          handleCardKeyDown(e, course, GOOGLE_AI_COURSES, idx)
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
              )}
            </div>
          </div>
        </div>

        {/* 2b. Google AI Essentials Specialization (5 Courses) */}
        <div className="featured-ai-wrapper fade-item">
          <div className="featured-ai-card">
            <div>
              <div className="featured-ai-badges">
                <span className="featured-issuer-pill">
                  <GoogleGMark size={15} />
                  <span>{FEATURED_AI_ESSENTIALS.issuer}</span>
                </span>
              </div>

              <h3 className="featured-ai-title">{FEATURED_AI_ESSENTIALS.title}</h3>
              <p className="featured-ai-desc">{FEATURED_AI_ESSENTIALS.description}</p>

              <div className="featured-ai-meta-grid">
                <div className="featured-meta-box">
                  <span className="featured-meta-label">Completed</span>
                  <span className="featured-meta-val">{FEATURED_AI_ESSENTIALS.completed}</span>
                </div>
                <div className="featured-meta-box">
                  <span className="featured-meta-label">Program Scope</span>
                  <span className="featured-meta-val">
                    {FEATURED_AI_ESSENTIALS.courseCount} Individual Courses
                  </span>
                </div>
              </div>

              <div className="featured-ai-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onSelectCert(FEATURED_AI_ESSENTIALS)}
                >
                  <Eye size={17} />
                  <span>View Certificate</span>
                </button>
                <a
                  href={FEATURED_AI_ESSENTIALS.verifyUrl}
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
              onClick={() => onSelectCert(FEATURED_AI_ESSENTIALS)}
              role="button"
              tabIndex={0}
              aria-label="Open Google AI Essentials Specialization certificate preview"
              onKeyDown={(e) => handleCardKeyDown(e, FEATURED_AI_ESSENTIALS)}
            >
              <img
                src={`${import.meta.env.BASE_URL}certificates/${FEATURED_AI_ESSENTIALS.image}`}
                alt="Google AI Essentials Specialization Certificate issued to Muhammad Luqman by Google and Coursera"
                width={FEATURED_AI_ESSENTIALS.width || 1024}
                height={FEATURED_AI_ESSENTIALS.height || 791}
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

        <div className="ai-courses-box fade-item">
          <div className="ai-courses-trigger-row">
            <div className="ai-courses-trigger-info">
              <h3>
                <span>Explore the 5 Essentials Courses</span>
                <span className="ai-courses-count-badge">5 / 5 Completed</span>
              </h3>
              <p>
                Inspect each individual Google AI Essentials course certificate with completion
                dates and official Coursera verification links.
              </p>
            </div>

            <button
              type="button"
              className="ai-courses-toggle-btn"
              onClick={handleToggleEssentials}
              aria-expanded={essentialsOpen}
              aria-controls="google-ai-essentials-gallery"
            >
              <span>
                {essentialsOpen ? 'Hide Course Certificates' : 'View All 5 Course Certificates'}
              </span>
              {essentialsOpen ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
            </button>
          </div>

          <div
            id="google-ai-essentials-gallery"
            className={`ai-courses-expand ${essentialsOpen ? 'open' : ''}`}
            aria-hidden={!essentialsOpen}
          >
            <div className="ai-courses-expand-inner">
              {essentialsMounted && (
                <div className="ai-courses-grid">
                  {GOOGLE_AI_ESSENTIALS_COURSES.map((course, idx) => (
                    <article className="ai-course-card" key={course.id}>
                      <div
                        className="ai-course-thumb"
                        onClick={() => onSelectCert(course, GOOGLE_AI_ESSENTIALS_COURSES, idx)}
                        role="button"
                        tabIndex={essentialsOpen ? 0 : -1}
                        aria-label={`View certificate for ${course.title}`}
                        onKeyDown={(e) =>
                          handleCardKeyDown(e, course, GOOGLE_AI_ESSENTIALS_COURSES, idx)
                        }
                      >
                        <img
                          src={`${import.meta.env.BASE_URL}certificates/${course.image}`}
                          alt={`${course.title} — Google & Coursera Certificate awarded to Muhammad Luqman`}
                          width={course.width || 1024}
                          height={course.height || 791}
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
                          tabIndex={essentialsOpen ? 0 : -1}
                          onClick={() => onSelectCert(course, GOOGLE_AI_ESSENTIALS_COURSES, idx)}
                        >
                          <Eye size={13} />
                          <span>View</span>
                        </button>
                        <a
                          href={course.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ai-course-link-btn"
                          tabIndex={essentialsOpen ? 0 : -1}
                        >
                          <span>Verify</span>
                          <ExternalLink size={12} />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 3. Saylani Web Development & Other Technical / Leadership Credentials */}
        <div className="fade-item">
          <div className="certs-subhead">
            <h3>Web Development &amp; Technical Credentials</h3>

            <div className="filter-tabs" style={{ marginBottom: 0 }} role="tablist" aria-label="Filter certificates">
              <button
                type="button"
                role="tab"
                aria-selected={certCategory === 'all'}
                className={`filter-tab ${certCategory === 'all' ? 'active' : ''}`}
                onClick={() => setCertCategory('all')}
              >
                All ({CERTS.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={certCategory === 'tech'}
                className={`filter-tab ${certCategory === 'tech' ? 'active' : ''}`}
                onClick={() => setCertCategory('tech')}
              >
                Web &amp; Design
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={certCategory === 'leadership'}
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
                className={`card spotlight-card cert-card ${cert.featured ? 'cert-highlight' : ''}`}
                key={cert.id}
                onClick={() => onSelectCert(cert)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => handleCardKeyDown(e, cert)}
              >
                <div className="cert-img-container">
                  <img
                    src={`${import.meta.env.BASE_URL}certificates/${cert.image}`}
                    alt={`${cert.title} certificate awarded to Muhammad Luqman by ${cert.issuer}`}
                    width={cert.width || 1400}
                    height={cert.height || 990}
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
