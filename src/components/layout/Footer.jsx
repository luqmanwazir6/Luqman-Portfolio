import React from 'react'
import { ArrowUp, Mail, Phone, MapPin, FileText } from 'lucide-react'
import { NAV_ITEMS } from '../../data/navigation.js'
import { SOCIAL_LINKS } from '../../data/socialLinks.js'
import { SITE_CONFIG } from '../../config/config.js'
import { getCvPdfUrl } from '../../utils/cv.js'

function formatFooterLabel(label) {
  return label.charAt(0).toUpperCase() + label.slice(1).toLowerCase()
}

export default function Footer({ onOpenCvModal }) {
  const cvUrl = getCvPdfUrl()

  return (
    <footer className="main-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <a href="#home" className="footer-brand-row" aria-label="Muhammad Luqman — Home">
              <img
                src={`${import.meta.env.BASE_URL}logo.png`}
                alt="Muhammad Luqman Logo"
                width={42}
                height={28}
                className="brand-logo-img footer-logo-img"
                loading="lazy"
                decoding="async"
              />
              <span className="footer-brand">{SITE_CONFIG.name}</span>
            </a>
            <p className="footer-tagline">
              Full Stack Web Developer building scalable React.js, Next.js, Node.js, MongoDB, and
              offline Electron applications.
            </p>
            <div className="footer-status-pill">
              <span className="status-pulse-dot" aria-hidden="true" />
              <span>{SITE_CONFIG.availabilityLabel}</span>
            </div>
          </div>

          <nav className="footer-col" aria-label="Footer navigation">
            <h3 className="footer-col-title">Navigation</h3>
            <ul className="footer-links-list">
              <li>
                <a href="#home">Home</a>
              </li>
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{formatFooterLabel(item.label)}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <h3 className="footer-col-title">Direct Contact</h3>
            <ul className="footer-links-list">
              <li>
                <a href={`mailto:${SITE_CONFIG.email}`} className="footer-meta-link">
                  <Mail size={14} aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.phoneHref} className="footer-meta-link">
                  <Phone size={14} aria-hidden="true" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li className="footer-meta-static">
                <MapPin size={14} aria-hidden="true" />
                <span>{SITE_CONFIG.location}</span>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCvModal}
                  className="footer-meta-link"
                >
                  <FileText size={14} aria-hidden="true" />
                  <span>Preview CV</span>
                </button>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-col-title">Connect</h3>
            <div className="footer-socials" aria-label="Professional social and contact links">
              {SOCIAL_LINKS.map((soc) => {
                const Icon = soc.icon
                const isExternal = soc.href.startsWith('http')
                return (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="footer-social-icon"
                    title={`${soc.label} (${soc.value})`}
                    aria-label={`${soc.label}: ${soc.value}`}
                  >
                    <Icon size={16} />
                  </a>
                )
              })}
            </div>
            <div className="footer-back-top">
              <a href="#home" className="btn btn-outline btn-sm">
                <span>Back to Top</span>
                <ArrowUp size={14} />
              </a>
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <FileText size={14} />
                <span>Open PDF</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} {SITE_CONFIG.name}</span>
          <span className="footer-bottom-sep" aria-hidden="true">·</span>
          <span>Engineered with React, Vite &amp; Precision UI</span>
        </div>
      </div>
    </footer>
  )
}
