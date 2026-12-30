import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { GoogleGMark } from '../common/BrandIcons.jsx'
import HeroProjectsCarousel from './HeroProjectsCarousel.jsx'

export default function HeroSection({ onOpenCvModal, onSelectProject }) {
  return (
    <section className="hero hero-minimal" id="home">
      <div className="wrap hero-grid hero-grid-minimal">
        <div className="hero-content hero-content-minimal">
          <p className="hero-reveal hero-eyebrow">HELLO, I&apos;M</p>

          <h1 className="hero-reveal hero-display-name">
            <span className="hero-name-first">Muhammad</span>{' '}
            <span className="gradient-text">Luqman</span>
          </h1>

          <h2 className="hero-reveal hero-role-subtitle">FULL STACK DEVELOPER</h2>

          <div className="hero-reveal hero-accent-rule" aria-hidden="true" />

          <p className="hero-reveal hero-bio hero-bio-minimal">
            Building scalable web applications and offline desktop software with React.js,
            Next.js, Node.js &amp; MongoDB. Passionate about clean code, responsive interfaces,
            and delivering production-ready solutions.
          </p>

          <div className="hero-reveal hero-cta-group hero-cta-minimal">
            <button
              type="button"
              onClick={onOpenCvModal}
              className="btn btn-primary btn-pill-lg"
              title="Preview and Download Muhammad Luqman's CV"
            >
              View Resume
            </button>
          </div>

          <div className="hero-reveal hero-ai-credential hero-ai-credential-bottom">
            <span className="hero-ai-badge-icon" aria-hidden="true">
              <GoogleGMark size={16} />
            </span>
            <div className="hero-ai-badge-text">
              <span className="hero-ai-badge-title">Google AI Certified (Professional &amp; Essentials)</span>
              <span className="hero-ai-badge-sub">13-Course Credentials · Coursera Verified</span>
            </div>
            <a
              href="#certificates"
              className="hero-ai-badge-link"
              aria-label="View Google AI Professional Certificate"
            >
              <span>Verify</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        {/* Right Side: Interactive 3D Perspective Projects Carousel */}
        <div className="hero-visual">
          <HeroProjectsCarousel onSelectProject={onSelectProject} />
        </div>
      </div>
    </section>
  )
}
