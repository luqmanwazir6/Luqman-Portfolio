import React from 'react'
import { Wrench } from 'lucide-react'
import { SERVICES } from '../../data/services.js'

export default function ServicesSection() {
  return (
    <section className="fade-section" id="services">
      <div className="wrap">
        <div className="section-head fade-item">
          <span className="section-eyebrow">
            <Wrench size={14} /> Engineering Capabilities
          </span>
          <h2 className="section-title">
            Core <span className="gradient-text">Development Services</span>
          </h2>
          <p className="section-desc">
            From database schema design and secure RESTful APIs to responsive web applications and
            offline-first desktop tools.
          </p>
        </div>

        <div className="services-grid fade-item">
          {SERVICES.map((s) => {
            const Icon = s.icon
            return (
              <div className="card service-card" key={s.title}>
                <div className="service-icon-box" aria-hidden="true">
                  <Icon size={24} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
