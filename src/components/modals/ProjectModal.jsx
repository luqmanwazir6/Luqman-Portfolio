import React, { useEffect, useRef, useState } from 'react'
import {
  X,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Layers,
  CheckCircle2,
  MessageSquare,
} from 'lucide-react'
import { GithubIcon } from '../common/BrandIcons.jsx'

export default function ProjectModal({
  project,
  projectList,
  projectIndex,
  onNavigate,
  onClose,
  onInquire,
}) {
  const closeBtnRef = useRef(null)
  const [activeShot, setActiveShot] = useState(0)

  useEffect(() => {
    setActiveShot(0)
  }, [project?.id])

  useEffect(() => {
    if (!project) return undefined

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    const handleKey = (e) => {
      const hasList = Array.isArray(projectList) && projectList.length > 1
      if (e.key === 'ArrowLeft' && hasList && projectIndex > 0) {
        onNavigate(projectIndex - 1)
      } else if (e.key === 'ArrowRight' && hasList && projectIndex < projectList.length - 1) {
        onNavigate(projectIndex + 1)
      }
    }

    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [project, projectList, projectIndex, onNavigate])

  if (!project) return null

  const gallery = Array.isArray(project.gallery) && project.gallery.length > 0
    ? project.gallery
    : [{ src: project.image, label: 'Overview' }]
  const currentShot = gallery[Math.min(activeShot, gallery.length - 1)]

  const hasList = Array.isArray(projectList) && projectList.length > 1
  const hasPrev = hasList && projectIndex > 0
  const hasNext = hasList && projectIndex < projectList.length - 1

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} project details`}
    >
      <div className="modal-content project-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-drag-handle" aria-hidden="true" />
        <button
          ref={closeBtnRef}
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close project preview"
        >
          <X size={20} />
        </button>

        <div className="modal-img-wrap project-modal-img-wrap">
          <img
            src={`${import.meta.env.BASE_URL}images/projects/${currentShot.src}`}
            alt={`${project.title} — ${currentShot.label}`}
            width={1200}
            height={670}
            decoding="async"
          />
          {project.demo && (
            <span className="hero-card-live-badge project-modal-status-badge">
              <span className="hero-card-live-dot" aria-hidden="true" />
              <span>{project.status || 'Live'}</span>
            </span>
          )}
          {gallery.length > 1 && (
            <span className="project-gallery-counter mono" aria-hidden="true">
              {String(activeShot + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}
            </span>
          )}
        </div>

        {gallery.length > 1 && (
          <div className="project-gallery-bar" role="tablist" aria-label="Project screenshots">
            {gallery.map((shot, idx) => (
              <button
                key={shot.src}
                type="button"
                role="tab"
                aria-selected={idx === activeShot}
                className={`project-gallery-pill ${idx === activeShot ? 'active' : ''}`}
                onClick={() => setActiveShot(idx)}
              >
                {shot.label}
              </button>
            ))}
          </div>
        )}

        <div className="modal-body">
          <div className="cert-meta" style={{ marginBottom: '10px' }}>
            <span>{project.badge}</span>
            <span>{project.period ? `${project.period} · ${project.platform}` : (project.platform || project.status)}</span>
          </div>

          <h3>{project.title}</h3>
          <p className="project-modal-subtitle">{project.subtitle}</p>
          <p className="cert-desc" style={{ marginBottom: '18px' }}>
            {project.description}
          </p>

          {Array.isArray(project.highlights) && project.highlights.length > 0 && (
            <div className="project-modal-section">
              <div className="project-modal-label">
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>Key Capabilities</span>
              </div>
              <ul className="project-modal-highlights">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {Array.isArray(project.tech) && project.tech.length > 0 && (
            <div className="project-modal-section">
              <div className="project-modal-label">
                <Layers size={14} aria-hidden="true" />
                <span>Technology Stack</span>
              </div>
              <div className="project-tech-pills">
                {project.tech.map((t) => (
                  <span className="project-tech-pill" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="modal-actions-row">
            <div className="project-modal-nav-group">
              {hasList && (
                <>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    disabled={!hasPrev}
                    style={{ opacity: hasPrev ? 1 : 0.45 }}
                    onClick={() => hasPrev && onNavigate(projectIndex - 1)}
                    aria-label="Previous project"
                  >
                    <ChevronLeft size={15} />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    disabled={!hasNext}
                    style={{ opacity: hasNext ? 1 : 0.45 }}
                    onClick={() => hasNext && onNavigate(projectIndex + 1)}
                    aria-label="Next project"
                  >
                    <span>Next</span>
                    <ChevronRight size={15} />
                  </button>
                </>
              )}
            </div>

            <div className="project-modal-cta-group">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <GithubIcon size={14} />
                  <span>GitHub</span>
                </a>
              )}
              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <ExternalLink size={14} />
                  <span>Open Live App</span>
                </a>
              ) : (
                <a
                  href="#contact"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    onInquire?.(project)
                    onClose()
                  }}
                >
                  <MessageSquare size={14} />
                  <span>Request Demo</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
