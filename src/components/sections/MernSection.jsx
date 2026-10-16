import React from 'react'
import {
  MERN_PILLARS,
  TECH_GRID_ITEMS,
  SKILLS_MATRIX,
} from '../../data/mernStack.js'

export default function MernSection({ skillCategory, setSkillCategory }) {
  const filteredSkills =
    skillCategory === 'all'
      ? SKILLS_MATRIX
      : SKILLS_MATRIX.filter((s) => s.category === skillCategory)

  return (
    <section className="fade-section" id="stack">
      <div className="wrap">
        <div className="section-head fade-item">
          <h2 className="section-title">
            The <span className="gradient-text">MERN Stack</span> Architecture
          </h2>
          <p className="section-desc">
            End-to-end JavaScript mastery: connecting reactive browser interfaces with high-throughput
            Node.js APIs and scalable document persistence.
          </p>
        </div>

        {/* 4 Pillars of MERN with Real Brand Logos */}
        <div className="mern-hero-grid fade-item">
          {MERN_PILLARS.map((pillar) => {
            const PillarIcon = pillar.icon
            return (
              <div className="card mern-pillar-card" key={pillar.name}>
                <div
                  className="mern-real-icon-badge"
                  style={{ boxShadow: `0 0 24px -2px ${pillar.glowColor}` }}
                >
                  <PillarIcon size={36} />
                </div>
                <h3>{pillar.name}</h3>
                <p>{pillar.description}</p>
                <ul className="pillar-skills-list">
                  {pillar.skills.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        {/* Core Tech Stack Showcase matching Image 3 */}
        <div className="fade-item tech-grid-wrapper">
          <div className="tech-grid-header">
            <h3>Core Technologies &amp; Ecosystem</h3>
            <p>Official toolchain and production frameworks powering modern applications</p>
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
                  <div className="tech-card-glow" />
                  <div className="tech-icon-wrap">
                    <TechIcon size={38} />
                  </div>
                  <span className="tech-card-name">{item.name}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Comprehensive Skills Matrix */}
        <div className="fade-item" style={{ marginTop: '40px' }}>
          <div className="filter-tabs">
            <button
              type="button"
              className={`filter-tab ${skillCategory === 'all' ? 'active' : ''}`}
              onClick={() => setSkillCategory('all')}
            >
              All Technologies
            </button>
            <button
              type="button"
              className={`filter-tab ${skillCategory === 'frontend' ? 'active' : ''}`}
              onClick={() => setSkillCategory('frontend')}
            >
              Frontend &amp; UI
            </button>
            <button
              type="button"
              className={`filter-tab ${skillCategory === 'backend' ? 'active' : ''}`}
              onClick={() => setSkillCategory('backend')}
            >
              Backend &amp; APIs
            </button>
            <button
              type="button"
              className={`filter-tab ${skillCategory === 'database' ? 'active' : ''}`}
              onClick={() => setSkillCategory('database')}
            >
              Databases
            </button>
            <button
              type="button"
              className={`filter-tab ${skillCategory === 'tools' ? 'active' : ''}`}
              onClick={() => setSkillCategory('tools')}
            >
              Desktop &amp; Tools
            </button>
            <button
              type="button"
              className={`filter-tab ${skillCategory === 'creative' ? 'active' : ''}`}
              onClick={() => setSkillCategory('creative')}
            >
              Creative &amp; Design
            </button>
          </div>

          <div className="skills-matrix">
            {filteredSkills.map((sk) => {
              const Icon = sk.icon
              return (
                <div className="skill-matrix-item" key={sk.name}>
                  <div className="skill-item-info">
                    <Icon size={18} color="var(--palette-primary)" />
                    <span>{sk.name}</span>
                  </div>
                  <span className="skill-item-level">{sk.level}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
