import React from 'react'
import {
  MERN_PILLARS,
  TECH_GRID_ITEMS,
} from '../../data/mernStack.js'

export default function MernSection() {
  return (
    <section className="fade-section" id="stack">
      <div className="wrap">
        <div className="section-head fade-item">
          <h2 className="section-title">
            Full Stack <span className="gradient-text">Skills &amp; Architecture</span>
          </h2>
          <p className="section-desc">
            End-to-end JavaScript and TypeScript engineering: connecting accessible browser
            interfaces with resilient Node.js APIs and structured databases.
          </p>
        </div>

        {/* 4 Core Full-Stack Pillars */}
        <div className="mern-hero-grid fade-item">
          {MERN_PILLARS.map((pillar) => {
            const PillarIcon = pillar.icon
            return (
              <div className="card mern-pillar-card" key={pillar.name}>
                <div className="mern-card-header">
                  <div
                    className="mern-real-icon-badge"
                    style={{ boxShadow: `0 6px 22px -4px ${pillar.glowColor}` }}
                  >
                    <PillarIcon size={34} />
                  </div>
                  <h3>{pillar.name}</h3>
                </div>
                <p>{pillar.description}</p>
                <ul className="pillar-skills-list">
                  {pillar.skills.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        {/* Core Technologies Grid */}
        <div className="fade-item tech-grid-wrapper">
          <div className="tech-grid-header">
            <h3>Core Technologies &amp; Ecosystem</h3>
            <p>Production frameworks, runtimes, and developer tooling across web and desktop</p>
          </div>

          <div className="tech-grid">
            {TECH_GRID_ITEMS.map((item) => {
              const TechIcon = item.icon
              return (
                <div
                  className="tech-card-item"
                  key={item.name}
                  style={{ '--glow-color': item.glowColor }}
                >
                  <div className="tech-card-glow" aria-hidden="true" />
                  <div className="tech-icon-wrap">
                    <TechIcon size={36} />
                  </div>
                  <span className="tech-card-name">{item.name}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
