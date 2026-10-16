import React from 'react'

export default function Footer() {
  return (
    <footer className="main-footer">
      <div className="wrap">
        <div className="footer-content">
          <div className="footer-left">
            <span className="footer-brand">Muhammad Luqman</span>
            <p>Full-Stack MERN Developer · Karachi, Pakistan</p>
          </div>

          <div className="hero-cta-group" style={{ margin: 0 }}>
            <a href="#home" className="btn btn-outline btn-sm">
              Back to Top ↑
            </a>
          </div>
        </div>

        {/* Clean footer line without the removed slogan */}
        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} Muhammad Luqman
        </div>
      </div>
    </footer>
  )
}
