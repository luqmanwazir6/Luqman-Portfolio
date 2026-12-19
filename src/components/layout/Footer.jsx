import React from 'react'
import { ArrowUp } from 'lucide-react'
import { NAV_ITEMS } from '../../data/navigation.js'

export default function Footer() {
  return (
    <footer className="main-footer">
      <div className="wrap">
        <div className="footer-content">
          <div className="footer-left">
            <a href="#home" className="footer-brand-row">
              <img
                src={`${import.meta.env.BASE_URL}logo.png`}
                alt="ML logo"
                width={32}
                height={32}
                className="brand-logo-img"
                loading="lazy"
                decoding="async"
              />
              <span className="footer-brand">Muhammad Luqman</span>
            </a>
            <p>Full Stack Web Developer · Dera Ismail Khan &amp; Karachi, Pakistan</p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#home">Home</a>
            {NAV_ITEMS.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hero-cta-group" style={{ margin: 0 }}>
            <a href="#home" className="btn btn-outline btn-sm">
              <span>Back to Top</span>
              <ArrowUp size={14} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} Muhammad Luqman · Engineered with React &amp; Precision UI
        </div>
      </div>
    </footer>
  )
}
