import React, { useCallback, useRef, useState } from 'react'
import {
  ArrowRight,
  Car,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  HandHeart,
  HeartPulse,
  LayoutGrid,
  QrCode,
  Stethoscope,
  UtensilsCrossed,
  Wrench,
} from 'lucide-react'
import {
  GithubIcon,
  MongoIcon,
  NodejsIcon,
  ReactIcon,
} from '../common/BrandIcons.jsx'
import { PROJECTS } from '../../data/projects.js'

const PROJECT_ICONS = {
  scholarship: GraduationCap,
  welfare: HandHeart,
  health: HeartPulse,
  services: Wrench,
  link: QrCode,
  car: Car,
  clinic: Stethoscope,
  restaurant: UtensilsCrossed,
}

function TechPillIcon({ name }) {
  if (name === 'React') return <ReactIcon size={12} />
  if (name === 'Node.js') return <NodejsIcon size={12} />
  if (name === 'MongoDB') return <MongoIcon size={12} />
  return <span className="hero-card-tech-dot" aria-hidden="true" />
}

function getSlidePosition(index, activeIndex, total) {
  let offset = (index - activeIndex + total) % total
  if (offset > total / 2) offset -= total

  if (offset === 0) return 'center'
  if (offset === -1) return 'left'
  if (offset === 1) return 'right'
  if (offset < -1) return 'hidden-left'
  return 'hidden-right'
}

export default function HeroProjectsCarousel({ onSelectProject }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const pointerStartX = useRef(null)
  const pointerMoved = useRef(false)
  const total = PROJECTS.length

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }, [total])

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total)
  }, [total])

  const handlePointerDown = (e) => {
    if (e.target.closest('a, button')) return
    pointerStartX.current = e.clientX
    pointerMoved.current = false
  }

  const handlePointerMove = (e) => {
    if (pointerStartX.current === null) return
    if (Math.abs(e.clientX - pointerStartX.current) > 10) {
      pointerMoved.current = true
    }
  }

  const handlePointerUp = (e) => {
    if (pointerStartX.current === null) return
    const deltaX = e.clientX - pointerStartX.current
    pointerStartX.current = null
    if (deltaX > 44) {
      goPrev()
    } else if (deltaX < -44) {
      goNext()
    }
  }

  const handlePointerCancel = () => {
    pointerStartX.current = null
    pointerMoved.current = false
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goPrev()
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      goNext()
    }
  }

  const activeProject = PROJECTS[activeIndex]

  return (
    <div
      className="hero-carousel-stage"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured software projects carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className="hero-carousel-ambient" aria-hidden="true" />

      <div
        className="hero-carousel-viewport"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
      >
        <div className="hero-carousel-rings" aria-hidden="true">
          <span className="hero-ring hero-ring-outer" />
          <span className="hero-ring hero-ring-inner" />
          <span className="hero-ring-glow" />
        </div>

        <button
          type="button"
          className="hero-carousel-arrow hero-carousel-prev"
          onClick={goPrev}
          aria-label="Previous project"
        >
          <ChevronLeft size={20} />
        </button>

        <div className="hero-carousel-track">
          {PROJECTS.map((proj, idx) => {
            const pos = getSlidePosition(idx, activeIndex, total)
            const isActive = pos === 'center'
            const isSide = pos === 'left' || pos === 'right'
            const ProjectIcon = PROJECT_ICONS[proj.iconKey] || LayoutGrid
            const displayTitle = proj.shortTitle || proj.title
            const summary = proj.shortDescription || proj.description
            const techList = Array.isArray(proj.tech) ? proj.tech : []
            const visibleTech = isActive ? techList.slice(0, 3) : techList.slice(0, 2)
            const primaryHref = proj.demo || '#work'
            const isExternalDemo = Boolean(proj.demo)

            return (
              <article
                key={proj.id || proj.title}
                className="hero-carousel-card"
                data-pos={pos}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${total}: ${proj.title}`}
                aria-hidden={!isActive && !isSide}
                onClick={() => {
                  if (isSide && !pointerMoved.current) {
                    setActiveIndex(idx)
                  }
                }}
              >
                <div className="hero-card-media">
                  <img
                    src={`${import.meta.env.BASE_URL}images/projects/${proj.image}`}
                    alt={`${proj.title} preview`}
                    width={1200}
                    height={670}
                    loading={isActive ? 'eager' : isSide ? 'eager' : 'lazy'}
                    fetchPriority={idx === 0 ? 'high' : undefined}
                    decoding="async"
                    draggable="false"
                  />
                  <div className="hero-card-media-scrim" aria-hidden="true" />
                  {proj.demo && isActive && (
                    <span className="hero-card-live-badge" aria-label="Live deployment">
                      <span className="hero-card-live-dot" aria-hidden="true" />
                      <span>Live</span>
                    </span>
                  )}
                </div>

                <div className="hero-card-body">
                  <div className="hero-card-title-row">
                    <span className="hero-card-icon" aria-hidden="true">
                      <ProjectIcon size={15} />
                    </span>
                    <h3 className="hero-card-title">{displayTitle}</h3>
                  </div>

                  <p className="hero-card-desc">{summary}</p>

                  {visibleTech.length > 0 && (
                    <div className="hero-card-tech" aria-label="Technologies used">
                      {visibleTech.map((tech) => (
                        <span
                          className={`hero-card-tech-pill tech-${tech.toLowerCase().replace(/[^a-z0-9]/g, '')}`}
                          key={tech}
                        >
                          <TechPillIcon name={tech} />
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="hero-card-actions">
                    {isExternalDemo ? (
                      <a
                        href={primaryHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hero-card-btn hero-card-btn-primary"
                        tabIndex={isActive ? 0 : -1}
                        aria-label={`View live project: ${proj.title}`}
                      >
                        <span>View Live</span>
                        <ArrowRight size={13} />
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="hero-card-btn hero-card-btn-primary"
                        tabIndex={isActive ? 0 : -1}
                        onClick={() => onSelectProject?.(proj, PROJECTS, idx)}
                        aria-label={`Preview details: ${proj.title}`}
                      >
                        <span>Preview App</span>
                        <ArrowRight size={13} />
                      </button>
                    )}

                    {isActive && proj.github && (
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hero-card-btn hero-card-btn-secondary"
                        aria-label={`View ${proj.title} on GitHub`}
                      >
                        <GithubIcon size={14} />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <button
          type="button"
          className="hero-carousel-arrow hero-carousel-next"
          onClick={goNext}
          aria-label="Next project"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Pagination Dots + Counter */}
      <div className="hero-carousel-controls-row">
        <span className="hero-carousel-counter mono" aria-hidden="true">
          {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <div className="hero-carousel-dots" role="tablist" aria-label="Choose a project slide">
          {PROJECTS.map((proj, idx) => (
            <button
              key={proj.id || proj.title}
              type="button"
              role="tab"
              className={`hero-carousel-dot ${idx === activeIndex ? 'active' : ''}`}
              aria-selected={idx === activeIndex}
              aria-label={`Show project ${idx + 1}: ${proj.title}`}
              onClick={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      </div>

      <span className="sr-only" aria-live="polite">
        Showing project {activeIndex + 1} of {total}: {activeProject.title}
      </span>

      <div className="hero-carousel-cta">
        <a href="#work" className="hero-view-all-btn">
          <LayoutGrid size={15} />
          <span>Explore All {total} Projects</span>
          <ArrowRight size={15} />
        </a>
      </div>
    </div>
  )
}
