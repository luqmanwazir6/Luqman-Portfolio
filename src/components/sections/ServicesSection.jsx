import React from 'react'
import { SERVICES } from '../../data/services.js'

export default function ServicesSection() {
  return (
    <section className="fade-section section-minimal" id="services">
      <div className="wrap">
        <div className="section-head-centered fade-item">
          <h2 className="section-title">
            What I <span className="gradient-text">Do</span>
          </h2>
          <p className="section-desc section-desc-centered">
            End-to-end web and offline desktop engineering — from responsive interfaces to clean
            APIs and production deployment.
          </p>
        </div>

        <div className="services-grid services-grid-3 fade-item">
          {SERVICES.map((s) => {
            const Icon = s.icon
            return (
              <div className="card spotlight-card service-card" key={s.title}>
                <div className="service-icon-box" aria-hidden="true">
                  <Icon size={22} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                {Array.isArray(s.tags) && (
                  <div className="service-tags">
                    {s.tags.map((tag) => (
                      <span className="service-tag mono" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
