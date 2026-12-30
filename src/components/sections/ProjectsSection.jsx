import React, { useMemo, useState } from 'react'
import { ExternalLink, ChevronRight, ArrowUpRight, Eye } from 'lucide-react'
import { GithubIcon } from '../common/BrandIcons.jsx'
import { PROJECTS } from '../../data/projects.js'
import { SITE_CONFIG } from '../../config/config.js'

const PROJECT_FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Full Stack Web' },
  { id: 'live', label: 'Live Demos' },
  { id: 'desktop', label: 'Desktop & POS' },
]

export default function ProjectsSection({ onShowToast, onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('all')

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS
    if (activeFilter === 'live') return PROJECTS.filter((p) => Boolean(p.demo))
    return PROJECTS.filter((p) => p.category === activeFilter)
  }, [activeFilter])

  const getCount = (id) => {
    if (id === 'all') return PROJECTS.length
    if (id === 'live') return PROJECTS.filter((p) => Boolean(p.demo)).length
    return PROJECTS.filter((p) => p.category === id).length
  }

  return (
    <section className="fade-section" id="work">
      <div className="wrap">
        <div className="section-head section-head-split fade-item">
          <div>
            <span className="section-eyebrow">Selected Work</span>
            <h2 className="section-title">
              Featured <span className="gradient-text">Software Projects</span>
            </h2>
            <p className="section-desc">
              Production web applications and offline-first desktop software built from architecture
              to deployment to solve real community and business workflows.
            </p>
          </div>

          <div className="filter-tabs projects-filter-tabs" role="tablist" aria-label="Filter projects">
            {PROJECT_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === f.id}
                className={`filter-tab ${activeFilter === f.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(f.id)}
              >
                <span>{f.label}</span>
                <span className="filter-tab-count mono">{getCount(f.id)}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid fade-item">
          {filteredProjects.map((proj, idx) => (
            <article className="card spotlight-card project-card-clean" key={proj.id || proj.title}>
              <div
                className="project-img-container"
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${proj.title} details`}
                onClick={() => onSelectProject?.(proj, filteredProjects, idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onSelectProject?.(proj, filteredProjects, idx)
                  }
                }}
              >
                <img
                  src={`${import.meta.env.BASE_URL}images/projects/${proj.image}`}
                  alt={`${proj.title} — ${proj.subtitle} built by Muhammad Luqman`}
                  width={1200}
                  height={670}
                  loading="lazy"
                  decoding="async"
                />
                {proj.demo && (
                  <span className="project-live-pill">
                    <span className="hero-card-live-dot" aria-hidden="true" />
                    <span>Live</span>
                  </span>
                )}
                <div className="cert-zoom-overlay">
                  <Eye size={24} />
                  <span>Inspect Project</span>
                </div>
              </div>

              <div className="project-info-clean">
                <div className="project-meta-row">
                  {proj.badge && <span className="project-category-pill">{proj.badge}</span>}
                  {(proj.period || proj.platform) && (
                    <span className="project-platform-tag mono">{proj.period || proj.platform}</span>
                  )}
                </div>

                <h3 className="project-clean-title">{proj.title}</h3>
                <span className="project-clean-subtitle">{proj.subtitle}</span>
                <p className="project-clean-desc">{proj.description}</p>

                {Array.isArray(proj.tech) && proj.tech.length > 0 && (
                  <div className="project-tech-pills" aria-label="Technologies used">
                    {proj.tech.map((t) => (
                      <span className="project-tech-pill" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                <div className="project-card-actions">
                  {proj.demo ? (
                    <a
                      href={proj.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <ExternalLink size={14} />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <a
                      href="#contact"
                      className="btn btn-primary btn-sm"
                      aria-label={`Request demo for ${proj.title}`}
                      onClick={() => onShowToast?.(`Inquiring about ${proj.title}`)}
                    >
                      <span>Inquire</span>
                      <ChevronRight size={14} />
                    </a>
                  )}
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onSelectProject?.(proj, filteredProjects, idx)}
                  >
                    <Eye size={14} />
                    <span>Details</span>
                  </button>
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                    aria-label={`View ${proj.title} on GitHub`}
                  >
                    <GithubIcon size={14} />
                    <span>Code</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="fade-item projects-footer-cta">
          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <GithubIcon size={18} />
            <span>Explore Repositories on GitHub</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
