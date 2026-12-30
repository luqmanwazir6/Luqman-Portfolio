import React from 'react'
import { Home, Briefcase, FileText, Layers, MessageCircle } from 'lucide-react'

export default function MobileBottomNav({ activeNav, onOpenCvModal }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav className="mobile-app-bottom-bar" aria-label="Mobile Bottom Navigation">
      <div className="mobile-bar-inner">
        <button
          type="button"
          className={`mobile-tab-btn ${activeNav === 'home' ? 'active' : ''}`}
          aria-current={activeNav === 'home' ? 'true' : undefined}
          onClick={() => scrollTo('home')}
          aria-label="Navigate to Home"
        >
          <div className="tab-icon-wrap">
            <Home size={20} />
          </div>
          <span className="tab-label">Home</span>
          {activeNav === 'home' && <span className="tab-active-dot" />}
        </button>

        <button
          type="button"
          className={`mobile-tab-btn ${activeNav === 'work' ? 'active' : ''}`}
          aria-current={activeNav === 'work' ? 'true' : undefined}
          onClick={() => scrollTo('work')}
          aria-label="Navigate to Projects"
        >
          <div className="tab-icon-wrap">
            <Briefcase size={20} />
          </div>
          <span className="tab-label">Projects</span>
          {activeNav === 'work' && <span className="tab-active-dot" />}
        </button>

        <button
          type="button"
          className="mobile-tab-center-btn"
          onClick={onOpenCvModal}
          aria-label="Open Curriculum Vitae"
          title="Open Muhammad Luqman's CV"
        >
          <div className="center-btn-icon">
            <FileText size={21} />
          </div>
          <span className="center-btn-label">CV</span>
        </button>

        <button
          type="button"
          className={`mobile-tab-btn ${activeNav === 'stack' ? 'active' : ''}`}
          aria-current={activeNav === 'stack' ? 'true' : undefined}
          onClick={() => scrollTo('stack')}
          aria-label="Navigate to Skills"
        >
          <div className="tab-icon-wrap">
            <Layers size={20} />
          </div>
          <span className="tab-label">Skills</span>
          {activeNav === 'stack' && <span className="tab-active-dot" />}
        </button>

        <button
          type="button"
          className={`mobile-tab-btn ${activeNav === 'contact' ? 'active' : ''}`}
          aria-current={activeNav === 'contact' ? 'true' : undefined}
          onClick={() => scrollTo('contact')}
          aria-label="Navigate to Contact"
        >
          <div className="tab-icon-wrap">
            <MessageCircle size={20} />
          </div>
          <span className="tab-label">Contact</span>
          {activeNav === 'contact' && <span className="tab-active-dot" />}
        </button>
      </div>
    </nav>
  )
}
