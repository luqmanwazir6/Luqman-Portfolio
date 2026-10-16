import React from 'react'
import { JOURNEY } from '../../data/journey.js'

export default function ExperienceSection() {
  return (
    <section className="fade-section" id="experience">
      <div className="wrap">
        <div className="section-head fade-item">
          <h2 className="section-title">
            Work Experience &amp; <span className="gradient-text">Education</span>
          </h2>
          <p className="section-desc">
            My professional experience in software engineering &amp; training, and academic background in Computer Science.
          </p>
        </div>

        <div className="timeline fade-item">
          <div className="timeline-progress-bar" />
          {JOURNEY.map((item, idx) => {
            const Icon = item.icon
            return (
              <div className="timeline-item" key={idx}>
                <div className="timeline-dot" />
                <div className="card timeline-card">
                  <div className="timeline-meta">
                    <Icon size={16} color="var(--palette-primary)" />
                    <span className="timeline-period">{item.period}</span>
                  </div>
                  <h3 className="timeline-role">{item.role}</h3>
                  <div className="timeline-org">{item.org}</div>
                  <p className="timeline-desc">{item.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
