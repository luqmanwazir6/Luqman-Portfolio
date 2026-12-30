import React, { useEffect, useState } from 'react'
import { FileText, Mail, MessageCircle, Moon, Sun, Menu, X } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../common/BrandIcons.jsx'
import { NAV_ITEMS } from '../../data/navigation.js'
import { SITE_CONFIG } from '../../config/config.js'

const HEADER_SOCIALS = [
  { label: 'GitHub', href: SITE_CONFIG.githubUrl, icon: GithubIcon, external: true },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/luqmanwazir06', icon: LinkedinIcon, external: true },
  { label: 'WhatsApp', href: SITE_CONFIG.whatsappUrl, icon: MessageCircle, external: true },
  { label: 'Email', href: `mailto:${SITE_CONFIG.email}`, icon: Mail, external: false },
]

export default function Navbar({
  navOpen,
  setNavOpen,
  activeNav,
  theme,
  toggleTheme,
  onOpenCvModal,
}) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header>
        <nav
          className={`navbar navbar-minimal ${scrolled ? 'scrolled' : ''} ${navOpen ? 'open-mobile' : ''}`}
          aria-label="Main navigation"
        >
          <div className="navbar-inner">
            <a
              href="#home"
              className="nav-brand"
              aria-label="Muhammad Luqman — Home"
              onClick={() => setNavOpen(false)}
            >
              <img
                src={`${import.meta.env.BASE_URL}logo.png`}
                alt="Muhammad Luqman"
                width={44}
                height={30}
                className="brand-logo-img"
                decoding="async"
              />
            </a>

            <ul className="nav-links nav-links-minimal">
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
                <button
                  type="button"
                  className="nav-mobile-cv-btn"
                  onClick={() => {
                    setNavOpen(false)
                    onOpenCvModal()
                  }}
                >
                  <FileText size={15} />
                  <span>View Resume</span>
                </button>
              </li>
              <li className="nav-mobile-socials-item">
                <div className="nav-mobile-socials">
                  {HEADER_SOCIALS.map((soc) => {
                    const Icon = soc.icon
                    return (
                      <a
                        key={soc.label}
                        href={soc.href}
                        target={soc.external ? '_blank' : undefined}
                        rel={soc.external ? 'noopener noreferrer' : undefined}
                        aria-label={soc.label}
                        title={soc.label}
                        onClick={() => setNavOpen(false)}
                      >
                        <Icon size={18} />
                      </a>
                    )
                  })}
                </div>
              </li>
            </ul>

            <div className="nav-actions nav-actions-minimal">
              <div className="nav-social-icons" aria-label="Quick social links">
                {HEADER_SOCIALS.map((soc) => {
                  const Icon = soc.icon
                  return (
                    <a
                      key={soc.label}
                      href={soc.href}
                      target={soc.external ? '_blank' : undefined}
                      rel={soc.external ? 'noopener noreferrer' : undefined}
                      className="nav-icon-link"
                      aria-label={soc.label}
                      title={soc.label}
                    >
                      <Icon size={18} />
                    </a>
                  )
                })}
              </div>

              <button
                className="theme-toggle-btn theme-toggle-minimal"
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              >
                {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
              </button>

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
