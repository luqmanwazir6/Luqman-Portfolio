import React from 'react'
import { ArrowUp } from 'lucide-react'
import { NAV_ITEMS } from '../../data/navigation.js'
import { SOCIAL_LINKS } from '../../data/socialLinks.js'

export default function Footer() {
  return (
    <footer className="main-footer">
      <div className="wrap">
        <div className="footer-content">
          <div className="footer-left">
            <a href="/" className="footer-brand-row" aria-label="Muhammad Luqman — Home">
              <img
                src={`${import.meta.env.BASE_URL}logo.png`}
                alt="Muhammad Luqman Logo"
                width={42}
                height={28}
                className="brand-logo-img footer-logo-img"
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

        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} Muhammad Luqman · Engineered with React &amp; Precision UI
        </div>
      </div>
    </footer>
  )
}
