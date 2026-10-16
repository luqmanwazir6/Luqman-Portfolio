import React from 'react'
import { MARQUEE_ITEMS } from '../../data/marquee.js'

export default function MarqueeSection() {
  return (
    <div className="marquee-container" aria-hidden="true">
      <div className="marquee-track">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <div className="marquee-item" key={idx}>
            <i>✦</i>
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
