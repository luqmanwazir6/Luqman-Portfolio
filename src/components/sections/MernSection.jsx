import React, { useMemo, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import {
  MERN_PILLARS,
  TECH_CATEGORIES,
  TECH_GRID_ITEMS,
} from '../../data/mernStack.js'

const ARCH_FLOW = ['React.js', 'Express.js', 'Node.js', 'MongoDB']

export default function MernSection() {
  const [techCategory, setTechCategory] = useState('all')
  const [activePillar, setActivePillar] = useState('React.js')

  const visibleTech = useMemo(() => {
    if (techCategory === 'all') return TECH_GRID_ITEMS
    return TECH_GRID_ITEMS.filter((item) => item.category === techCategory)
  }, [techCategory])

  return (
    <section className="fade-section" id="stack">
      <div className="wrap">
        <div className="section-head fade-item">
          <span className="section-eyebrow">Engineering Stack</span>
          <h2 className="section-title">
            Full Stack <span className="gradient-text">Skills &amp; Architecture</span>
          </h2>
          <p className="section-desc">
            End-to-end JavaScript and TypeScript engineering: connecting accessible browser
            interfaces with resilient Node.js APIs and structured databases.
          </p>
        </div>

        {/* Interactive MERN Request Flow Bar */}
        <div className="arch-flow-bar fade-item" role="tablist" aria-label="Full-stack architecture layers">
          {ARCH_FLOW.map((name, idx) => {
            const pillar = MERN_PILLARS.find((p) => p.name === name)
            const isSelected = activePillar === name
            return (
              <React.Fragment key={name}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`arch-flow-node ${isSelected ? 'active' : ''}`}
                  onClick={() => setActivePillar(name)}
                >
                  <span className="arch-flow-step mono">{pillar?.layer || 'Layer'}</span>
                  <span className="arch-flow-name">{name}</span>
                </button>
                {idx < ARCH_FLOW.length - 1 && (
                  <ArrowRight size={15} className="arch-flow-arrow" aria-hidden="true" />
                )}
              </React.Fragment>
            )
          })}
        </div>

        {/* 4 Core Full-Stack Pillars */}
        <div className="mern-hero-grid fade-item">
          {MERN_PILLARS.map((pillar) => {
            const PillarIcon = pillar.icon
            const isFocused = activePillar === pillar.name
            return (
              <article
                className={`card spotlight-card mern-pillar-card ${isFocused ? 'pillar-focused' : ''}`}
                key={pillar.name}
                onMouseEnter={() => setActivePillar(pillar.name)}
              >
                <div className="mern-pillar-top-row">
                  <span className="mern-step-tag mono">{pillar.step} · {pillar.layer}</span>
                </div>
                <div className="mern-card-header">
                  <div
                    className="mern-real-icon-badge"
                    style={{ boxShadow: `0 6px 22px -4px ${pillar.glowColor}` }}
                  >
                    <PillarIcon size={30} />
                  </div>
                  <h3>{pillar.name}</h3>
                </div>
                <p>{pillar.description}</p>
                <ul className="pillar-skills-list">
                  {pillar.skills.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>

        {/* Core Technologies Grid with Category Filter */}
        <div className="fade-item tech-grid-wrapper">
          <div className="tech-grid-head-row">
            <div className="tech-grid-header">
              <h3>Core Technologies &amp; Ecosystem</h3>
              <p>Production frameworks, runtimes, and developer tooling across web and desktop</p>
            </div>

            <div className="filter-tabs" style={{ marginBottom: 0 }} role="tablist" aria-label="Filter technologies">
              {TECH_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={techCategory === cat.id}
                  className={`filter-tab ${techCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setTechCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="tech-grid">
            {visibleTech.map((item) => {
              const TechIcon = item.icon
              return (
                <div
                  className="tech-card-item spotlight-card"
                  key={item.name}
                  style={{ '--glow-color': item.glowColor }}
                >
                  <div className="tech-card-glow" aria-hidden="true" />
                  <div className="tech-icon-wrap">
                    <TechIcon size={34} />
                  </div>
                  <span className="tech-card-name">{item.name}</span>
                  <span className="tech-card-role mono">{item.role}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
