import React from 'react'
import { JOURNEY } from '../../data/journey.js'

export default function ExperienceSection() {
  const experiences = JOURNEY.filter((item) => item.type === 'experience')
  const education = JOURNEY.filter((item) => item.type !== 'experience')

  return (
    <section className="fade-section section-minimal" id="experience">
      <div className="wrap">
        <div className="section-head-centered fade-item">
          <h2 className="section-title career-heading">
            My career <span className="gradient-text">&amp;</span>
            <br />
            experience
          </h2>
        </div>

        <div className="career-timeline fade-item">
          <div className="career-timeline-line" aria-hidden="true">
            <div className="timeline-progress-bar career-timeline-progress" />
          </div>

          {experiences.map((item) => (
            <article className="career-row" key={item.role}>
              <div className="career-row-role">
                <h3>{item.role}</h3>
                <p>{item.org}</p>
              </div>
              <div className="career-row-period mono">{item.period}</div>
              <p className="career-row-desc">{item.desc}</p>
            </article>
          ))}
        </div>

        <div className="education-strip fade-item">
          <h3 className="education-strip-title">Education &amp; Training</h3>
          <div className="education-grid">
            {education.map((item) => (
              <div className="card spotlight-card edu-minimal-card" key={item.role}>
                <span className="edu-minimal-period mono">{item.period}</span>
                <h4 className="edu-minimal-role">{item.role}</h4>
                <p className="edu-minimal-org">{item.org}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
