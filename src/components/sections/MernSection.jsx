import React from 'react'
import { TECH_GRID_ITEMS } from '../../data/mernStack.js'

export default function MernSection() {
  return (
    <section className="fade-section section-minimal" id="stack">
      <div className="wrap">
        <div className="section-head-centered fade-item">
          <h2 className="techstack-heading">
            MY <span className="gradient-text">TECHSTACK</span>
          </h2>
        </div>

        <div className="tech-grid tech-grid-minimal fade-item">
          {TECH_GRID_ITEMS.map((item) => {
            const TechIcon = item.icon
            return (
              <div
                className="tech-card-item spotlight-card"
                key={item.name}
                style={{ '--glow-color': item.glowColor }}
              >
                <div className="tech-card-glow" aria-hidden="true" />
                <div className="tech-icon-wrap">
                  <TechIcon size={40} />
                </div>
                <span className="tech-card-name">{item.name}</span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
