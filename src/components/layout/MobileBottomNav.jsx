import React from 'react'
import { Home, Briefcase, FileText, Cpu, MessageCircle } from 'lucide-react'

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
        {/* Tab 1: Home */}
        <button
          type="button"
          className={`mobile-tab-btn ${activeNav === 'home' ? 'active' : ''}`}
          onClick={() => scrollTo('home')}
          aria-label="Navigate to Home"
        >
          <div className="tab-icon-wrap">
            <Home size={20} />
          </div>
          <span className="tab-label">Home</span>
          {activeNav === 'home' && <span className="tab-active-dot" />}
        </button>

        {/* Tab 2: Projects */}
        <button
          type="button"
          className={`mobile-tab-btn ${activeNav === 'work' ? 'active' : ''}`}
          onClick={() => scrollTo('work')}
          aria-label="Navigate to Projects"
        >
          <div className="tab-icon-wrap">
            <Briefcase size={20} />
          </div>
          <span className="tab-label">Projects</span>
          {activeNav === 'work' && <span className="tab-active-dot" />}
        </button>

        {/* Center Action Button: Open CV */}
        <button
          type="button"
          className="mobile-tab-center-btn"
          onClick={onOpenCvModal}
          aria-label="Open Curriculum Vitae"
          title="Open Muhammad Luqman's CV"
        >
          <div className="center-btn-glow" />
          <div className="center-btn-icon">
            <FileText size={22} />
          </div>
          <span className="center-btn-label">CV</span>
        </button>

        {/* Tab 3: Stack */}
        <button
          type="button"
          className={`mobile-tab-btn ${activeNav === 'stack' ? 'active' : ''}`}
          onClick={() => scrollTo('stack')}
          aria-label="Navigate to MERN Stack"
        >
          <div className="tab-icon-wrap">
            <Cpu size={20} />
          </div>
          <span className="tab-label">Stack</span>
          {activeNav === 'stack' && <span className="tab-active-dot" />}
        </button>

        {/* Tab 4: Contact */}
        <button
          type="button"
          className={`mobile-tab-btn ${activeNav === 'contact' ? 'active' : ''}`}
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
