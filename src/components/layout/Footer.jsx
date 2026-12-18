import React from 'react'
import { ArrowUp } from 'lucide-react'
import { SOCIAL_LINKS } from '../../data/socialLinks.js'

const KNOWN_ALIASES = [
  'Luqman',
  'Luqman Khan',
  'Luqman Wazir',
  'Wazir Luqman',
  'M Luqman',
  'M. Luqman',
  'Luqman Wazir Khan',
  'Luqman Khan Wazir',
  'Muhammad Luqman Wazir',
  'Muhammad Luqman Khan',
  'Muhammad Luqman Khan Wazir',
  'Muhammad Luqman Wazir Khan',
]

const EXTRA_HANDLES = ['luqman06', 'luqmankhan06', 'lqman6', 'lyqman06']

export default function Footer() {
  const profileLinks = SOCIAL_LINKS.filter((s) => s.href.startsWith('http'))

  return (
    <footer className="main-footer">
      <div className="wrap">
        <div className="footer-content">
          <div className="footer-left">
            <span className="footer-brand">Muhammad Luqman</span>
            <p>Full Stack Web Developer · Dera Ismail Khan &amp; Karachi, Pakistan</p>
          </div>

          <div className="hero-cta-group" style={{ margin: 0 }}>
            <a href="#home" className="btn btn-outline btn-sm">
              <span>Back to Top</span>
              <ArrowUp size={14} />
            </a>
          </div>
        </div>

        <div className="footer-identity" aria-label="Developer names and social handles">
          <p className="footer-aliases">
            <strong>Also known as:</strong> {KNOWN_ALIASES.join(' · ')}
          </p>
          <div className="footer-handles">
            {profileLinks.map((soc) => (
              <a
                key={soc.label}
                href={soc.href}
                target="_blank"
                rel="me noopener noreferrer"
                className="footer-handle-pill"
                title={`${soc.label}: ${soc.value}`}
              >
                {soc.label}: {soc.value}
              </a>
            ))}
            {EXTRA_HANDLES.map((handle) => (
              <span key={handle} className="footer-handle-pill">
                {handle}
              </span>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} Muhammad Luqman (Luqman Wazir · Luqman Khan) · Engineered with React &amp; Precision UI
        </div>
      </div>
    </footer>
  )
}
