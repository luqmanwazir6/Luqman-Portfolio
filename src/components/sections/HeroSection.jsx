import React, { Suspense, lazy } from 'react'
import {
  ArrowUpRight,
  FileText,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react'

const HeroCharacter3D = lazy(() => import('./HeroCharacter3D.jsx'))
import InteractiveName from './InteractiveName.jsx'
import { getCvPdfUrl } from '../../utils/cv.js'

export default function HeroSection({ typedText }) {
  const cvUrl = getCvPdfUrl()
  const loadingPreview = (
    <div className="hero-char-stage hero-char-3d-stage">
      <div className="hero-char-ambient" aria-hidden="true" />
      <div className="hero-char-loader" role="status" aria-live="polite">
        <span className="hero-char-spinner" aria-hidden="true" />
        <span>Initializing 3D View…</span>
      </div>
    </div>
  )

  return (
    <section className="hero" id="home">
      <div className="wrap hero-grid">
        <div className="hero-content">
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

        {/* Right Side: Real Interactive 360-Degree 3D Cartoon Character */}
        <div className="hero-visual">
          <Suspense fallback={loadingPreview}>
            <HeroCharacter3D />
          </Suspense>
        </div>
      </div>
    </section>
  )
}
