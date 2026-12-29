import React from 'react'
import {
  ArrowUpRight,
  FileText,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react'

import { GoogleGMark } from '../common/BrandIcons.jsx'
import HeroProjectsCarousel from './HeroProjectsCarousel.jsx'
import InteractiveName from './InteractiveName.jsx'
import { getCvPdfUrl } from '../../utils/cv.js'

export default function HeroSection({ typedText }) {
  const cvUrl = getCvPdfUrl()

  return (
    <section className="hero" id="home">
      <div className="wrap hero-grid">
        <div className="hero-content">
          <div className="hero-reveal hero-ai-credential">
            <span className="hero-ai-badge-icon" aria-hidden="true">
              <GoogleGMark size={17} />
            </span>
            <div className="hero-ai-badge-text">
              <span className="hero-ai-badge-title">Google AI Professional Certified</span>
              <span className="hero-ai-badge-sub">8-Course Credential · Coursera Verified</span>
            </div>
            <a
              href="#certificates"
              className="hero-ai-badge-link"
              aria-label="View Google AI Professional Certificate"
            >
              <span>View Certificate</span>
              <ArrowUpRight size={13} />
            </a>
          </div>

          <h1 className="hero-reveal">
            Hi, I&apos;m <InteractiveName />
          </h1>

          <div className="hero-reveal hero-typing-box" aria-live="polite">
            <span className="typing-text">&gt; {typedText}</span>
            <span className="typing-cursor" aria-hidden="true" />
          </div>

          <p className="hero-reveal hero-bio">
            <strong>Full Stack Web Developer</strong> and Computer Science undergraduate crafting
            scalable web platforms, resilient REST APIs, offline desktop software, and refined
            digital experiences from architecture to production deployment.
          </p>

          <div className="hero-reveal hero-cta-group">
            <a href="#work" className="btn btn-primary">
              <span>Explore Projects</span>
              <ArrowUpRight size={18} />
            </a>
            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              title="Open Muhammad Luqman's CV"
            >
              <FileText size={17} />
              <span>Open CV</span>
              <ExternalLink size={14} />
            </a>
          </div>

          <div className="hero-reveal hero-tags">
            <span>
              <CheckCircle2 size={15} color="var(--blue-secondary)" /> BS Computer Science (Undergraduate)
            </span>
            <span>
              <CheckCircle2 size={15} color="var(--blue-secondary)" /> Web Dev Trainer at Saylani
            </span>
            <span>
              <CheckCircle2 size={15} color="var(--blue-secondary)" /> 1+ Yr Design at Prozila
            </span>
          </div>
        </div>

        {/* Right Side: Interactive 3D Perspective Projects Carousel */}
        <div className="hero-visual">
          <HeroProjectsCarousel />
        </div>
      </div>
    </section>
  )
}
