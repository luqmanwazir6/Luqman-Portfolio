import React from 'react'
import { Briefcase, GraduationCap } from 'lucide-react'
import { JOURNEY } from '../../data/journey.js'

export default function ExperienceSection() {
  const experiences = JOURNEY.filter((item) => item.type === 'experience')
  const education = JOURNEY.filter((item) => item.type !== 'experience')

  return (
    <section className="fade-section" id="experience">
      <div className="wrap">
        <div className="section-head fade-item">
          <span className="section-eyebrow">Background</span>
          <h2 className="section-title">
            Experience &amp; <span className="gradient-text">Education</span>
          </h2>
          <p className="section-desc">
            Hands-on experience in web development training, full-stack engineering, creative studio
            production, and undergraduate Computer Science studies.
          </p>
        </div>

        <div className="journey-columns fade-item">
          {/* Professional Experience Column */}
          <div>
            <div className="journey-col-head">
              <Briefcase size={20} color="var(--blue-secondary)" />
              <h3>Professional Experience</h3>
            </div>

            <div className="timeline">
              <div className="timeline-progress-bar" aria-hidden="true" />
              {experiences.map((item) => {
                const Icon = item.icon
                return (
                  <div className="timeline-item" key={item.role}>
                    <div className="timeline-dot" aria-hidden="true" />
                    <div className="card spotlight-card timeline-card">
                      <div className="timeline-meta">
                        <span className="timeline-meta-left">
                          <Icon size={15} color="var(--blue-secondary)" />
                          <span className="timeline-period">{item.period}</span>
                        </span>
                        <span className="timeline-type-badge">{item.typeLabel}</span>
                      </div>
                      <h4 className="timeline-role">{item.role}</h4>
                      <div className="timeline-org">{item.org}</div>
                      <p className="timeline-desc">{item.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Education & Training Column */}
          <div>
            <div className="journey-col-head">
              <GraduationCap size={20} color="var(--blue-secondary)" />
              <h3>Education &amp; Training</h3>
            </div>

            <div className="timeline">
              <div className="timeline-progress-bar" aria-hidden="true" />
              {education.map((item) => {
                const Icon = item.icon
                return (
                  <div className="timeline-item" key={item.role}>
                    <div className="timeline-dot" aria-hidden="true" />
                    <div className="card spotlight-card timeline-card">
                      <div className="timeline-meta">
                        <span className="timeline-meta-left">
                          <Icon size={15} color="var(--blue-secondary)" />
                          <span className="timeline-period">{item.period}</span>
                        </span>
                        <span className="timeline-type-badge">{item.typeLabel}</span>
                      </div>
                      <h4 className="timeline-role">{item.role}</h4>
                      <div className="timeline-org">{item.org}</div>
                      <p className="timeline-desc">{item.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
