import React from 'react'
import { ExternalLink, ChevronRight, ArrowUpRight } from 'lucide-react'
import { GithubIcon } from '../common/BrandIcons.jsx'
import { PROJECTS } from '../../data/projects.js'

export default function ProjectsSection({ onShowToast }) {
  return (
    <section className="fade-section" id="work">
      <div className="wrap">
        <div className="section-head fade-item">
          <h2 className="section-title">
            Featured <span className="gradient-text">Software Projects</span>
          </h2>
          <p className="section-desc">
            Production-grade applications built from architectural design to deployment, solving
            tangible workflow and commerce requirements.
          </p>
        </div>

        <div className="projects-grid fade-item">
          {PROJECTS.map((proj) => (
            <div className="card project-card-clean" key={proj.title}>
              {/* Clean Visual Image Container matching certificates */}
              <div className="project-img-container">
                <img
                  src={`${import.meta.env.BASE_URL}images/projects/${proj.image}`}
                  alt={proj.title}
                  loading="lazy"
                />
                {proj.demo && (
                  <a
                    href={proj.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-live-floating-pill"
                    title="Open Live Website"
                  >
                    <span className="live-pulse-dot" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>

              <div className="project-info-clean">
                <div className="project-meta-row">
                  <span className="project-category-pill">{proj.badge}</span>
                  {proj.demo && (
                    <span className="project-live-status-tag">
                      ● Online
                    </span>
                  )}
                </div>

                <h3 className="project-clean-title">{proj.title}</h3>
                <span className="project-clean-subtitle">{proj.subtitle}</span>
                <p className="project-clean-desc">{proj.description}</p>

                <div className="project-tags">
                  {proj.tags.map((t) => (
                    <span className="project-tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>

                <div className="project-card-actions">
                  {proj.demo && (
                    <a
                      href={proj.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <ExternalLink size={14} />
                      <span>Live Demo</span>
                    </a>
                  )}
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <GithubIcon size={14} />
                    <span>Source Code</span>
                  </a>
                  {!proj.demo && (
                    <a
                      href="#contact"
                      className="btn btn-outline btn-sm"
                      onClick={() => onShowToast && onShowToast(`Inquiring about ${proj.title}`)}
                    >
                      <span>Request Demo</span>
                      <ChevronRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="fade-item" style={{ textAlign: 'center', marginTop: '48px' }}>
          <a
            href="https://github.com/luqmanwazir6"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <GithubIcon size={18} />
            <span>Explore More Repositories on GitHub</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
