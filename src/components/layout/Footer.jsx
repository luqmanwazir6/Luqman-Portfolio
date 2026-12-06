import React from 'react'
import { ArrowUp } from 'lucide-react'

export default function Footer() {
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

        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} Muhammad Luqman · Engineered with React &amp; Precision UI
        </div>
      </div>
    </footer>
  )
}
