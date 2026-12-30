import React from 'react'
import {
  ArrowUpRight,
  FileText,
  ExternalLink,
  CheckCircle2,
  Layers,
  Award,
  Briefcase,
} from 'lucide-react'

import { GoogleGMark, GithubIcon, LinkedinIcon } from '../common/BrandIcons.jsx'
import HeroProjectsCarousel from './HeroProjectsCarousel.jsx'
import InteractiveName from './InteractiveName.jsx'
import { getCvPdfUrl } from '../../utils/cv.js'
import { PROJECTS } from '../../data/projects.js'
import { GOOGLE_AI_COURSES, CERTS } from '../../data/certificates.js'

const LIVE_PROJECTS_COUNT = PROJECTS.filter((p) => Boolean(p.demo)).length
const TOTAL_CREDENTIALS = CERTS.length + GOOGLE_AI_COURSES.length + 1

export default function HeroSection({ typedText, onOpenCvModal, onSelectProject }) {
  const cvUrl = getCvPdfUrl()

  return (
    <section className="hero" id="home">
      <div className="wrap hero-grid">
        <div className="hero-content">
          <div className="hero-reveal hero-top-badges">
            <span className="hero-availability-pill">
              <span className="status-pulse-dot" aria-hidden="true" />
              <span>Open to Remote · Full Stack</span>
            </span>
          </div>

          <div className="hero-reveal hero-ai-credential">
            <span className="hero-ai-badge-icon" aria-hidden="true">
              <GoogleGMark size={16} />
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
              <span>Verify</span>
              <ArrowUpRight size={13} />
            </a>
          </div>

          <h1 className="hero-reveal">
            Hi, I&apos;m <InteractiveName />
          </h1>

          <div className="hero-reveal hero-typing-box" aria-live="polite">
            <span className="typing-prompt" aria-hidden="true">&gt;</span>
            <span className="typing-text">{typedText}</span>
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
            <button
              type="button"
              onClick={onOpenCvModal}
              className="btn btn-secondary"
              title="Preview and Download Muhammad Luqman's CV"
            >
              <FileText size={17} />
              <span>Preview CV</span>
            </button>
            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost-icon"
              title="Open CV PDF in a new tab"
              aria-label="Open CV PDF in a new tab"
            >
              <ExternalLink size={16} />
              <span className="hero-open-cv-mobile-label">Open CV PDF</span>
            </a>
          </div>

          <div className="hero-reveal hero-metrics" aria-label="Verified portfolio overview">
            <div className="hero-metric-item">
              <Layers size={15} className="hero-metric-icon" aria-hidden="true" />
              <span className="hero-metric-val">{PROJECTS.length}</span>
              <span className="hero-metric-label">Featured Projects</span>
            </div>
            <span className="hero-metric-divider" aria-hidden="true" />
            <div className="hero-metric-item">
              <Briefcase size={15} className="hero-metric-icon" aria-hidden="true" />
              <span className="hero-metric-val">{LIVE_PROJECTS_COUNT}</span>
              <span className="hero-metric-label">Live Web Apps</span>
            </div>
            <span className="hero-metric-divider" aria-hidden="true" />
            <div className="hero-metric-item">
              <Award size={15} className="hero-metric-icon" aria-hidden="true" />
              <span className="hero-metric-val">{TOTAL_CREDENTIALS}</span>
              <span className="hero-metric-label">Verified Certs</span>
            </div>
          </div>

          <div className="hero-reveal hero-tags">
            <span>
              <CheckCircle2 size={14} className="hero-tag-icon" aria-hidden="true" />
              BS Computer Science
            </span>
            <span>
              <CheckCircle2 size={14} className="hero-tag-icon" aria-hidden="true" />
              Trainer at Saylani (SMIT)
            </span>
            <span>
              <CheckCircle2 size={14} className="hero-tag-icon" aria-hidden="true" />
              Prozila Studio Alumni
            </span>
            <div className="hero-quick-socials" aria-label="Quick developer profile links">
              <a
                href="https://github.com/luqmanwazir6"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title="GitHub (@luqmanwazir6)"
              >
                <GithubIcon size={16} />
              </a>
              <a
                href="https://www.linkedin.com/in/luqmanwazir06"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn (@luqmanwazir06)"
              >
                <LinkedinIcon size={16} />
              </a>
            </div>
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
