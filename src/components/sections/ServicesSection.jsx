import React from 'react'
import { SERVICES } from '../../data/services.js'

export default function ServicesSection() {
  return (
    <section className="fade-section" id="services">
      <div className="wrap">
        <div className="section-head fade-item">
          <h2 className="section-title">
            Comprehensive <span className="gradient-text">Engineering Services</span>
          </h2>
          <p className="section-desc">
            From database modeling and secure RESTful servers to responsive web applications and
            creative visual systems.
          </p>
        </div>

        <div className="services-grid fade-item">
          {SERVICES.map((s, idx) => {
            const Icon = s.icon
            return (
              <div className="card service-card" key={idx}>
                <div className="service-icon-box">
                  <Icon size={26} />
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
