import React, { useEffect, useState } from 'react'
import { FileText, ExternalLink, Moon, Sun, ChevronRight, Menu, X } from 'lucide-react'
import { NAV_ITEMS } from '../../data/navigation.js'
import { getCvPdfUrl } from '../../utils/cv.js'

export default function Navbar({
  navOpen,
  setNavOpen,
  activeNav,
  theme,
  toggleTheme,
  onOpenCvModal,
}) {
  const [scrolled, setScrolled] = useState(false)
  const cvUrl = getCvPdfUrl()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header>
        <nav
          className={`navbar ${scrolled ? 'scrolled' : ''} ${navOpen ? 'open-mobile' : ''}`}
          aria-label="Main navigation"
        >
          <a
            href="#home"
            className="nav-brand"
            aria-label="Muhammad Luqman — Home"
            onClick={() => setNavOpen(false)}
          >
            <img
              src={`${import.meta.env.BASE_URL}logo.png`}
              alt="Muhammad Luqman Logo"
              width={48}
              height={32}
              className="brand-logo-img"
              decoding="async"
            />
            <span className="nav-brand-text">Luqman</span>
          </a>

          <ul className="nav-links">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={isActive ? 'active' : undefined}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => setNavOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
            <li className="nav-mobile-cv-item">
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-mobile-cv-btn"
                onClick={() => setNavOpen(false)}
              >
                <FileText size={15} />
                <span>Open CV</span>
                <ExternalLink size={13} />
              </a>
            </li>
          </ul>

          <div className="nav-actions">
            <button
              type="button"
              className="nav-cv-btn"
              onClick={onOpenCvModal}
              title="View and Download Muhammad Luqman's CV"
            >
              <FileText size={15} />
              <span>CV</span>
            </button>

            <button
              className="theme-toggle-btn"
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
            </button>

            <a href="#contact" className="nav-cta-btn">
              <span>Let&apos;s Talk</span>
              <ChevronRight size={15} />
            </a>

            <button
              className="nav-burger"
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={navOpen}
              onClick={() => setNavOpen(!navOpen)}
            >
              {navOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      {navOpen && (
        <div
          className="mobile-backdrop"
          onClick={() => setNavOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  )
}
