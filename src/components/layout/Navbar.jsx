import React from 'react'
import {
  FileText,
  ExternalLink,
  Palette,
  Moon,
  Sun,
  ChevronRight,
  Compass,
  X,
} from 'lucide-react'
import { NAV_ITEMS } from '../../data/navigation.js'
import { PALETTES } from '../../data/palettes.js'

export default function Navbar({
  navOpen,
  setNavOpen,
  paletteMenuOpen,
  setPaletteMenuOpen,
  palettePickerRef,
  selectedPalette,
  applyPalette,
  theme,
  toggleTheme,
  onOpenCvModal,
}) {
  return (
    <>
      <header>
        <nav className={`navbar ${navOpen ? 'open-mobile' : ''}`} aria-label="Main navigation">
          <a href="#home" className="nav-brand" onClick={() => setNavOpen(false)}>
            <div className="brand-badge">ML</div>
            <span>
              <strong className="brand-name">Luqman</strong>
              <small className="brand-role">MERN Developer</small>
            </span>
          </a>

          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} onClick={() => setNavOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
            <li className="nav-mobile-cv-item">
              <a
                href={`${import.meta.env.BASE_URL}cv.pdf`}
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
            {/* Palette Switcher Button & Dropdown */}
            <div className="palette-picker-container" ref={palettePickerRef}>
              <button
                className="palette-toggle-btn"
                type="button"
                onClick={() => setPaletteMenuOpen(!paletteMenuOpen)}
                aria-label="Change color theme palette"
                title="Change color theme palette"
              >
                <Palette size={18} />
              </button>

              {paletteMenuOpen && (
                <div className="palette-dropdown-panel" role="menu">
                  <div className="palette-dropdown-head">
                    <strong>Theme Color Palettes</strong>
                    <span>{PALETTES.length} Presets</span>
                  </div>
                  <div className="palette-grid">
                    {PALETTES.map((pal) => (
                      <button
                        key={pal.id}
                        type="button"
                        className={`palette-card-item ${
                          selectedPalette === pal.id ? 'active' : ''
                        }`}
                        onClick={() => {
                          applyPalette(pal)
                          setPaletteMenuOpen(false)
                        }}
                      >
                        <div className="palette-dots-row">
                          <span
                            className="palette-mini-dot"
                            style={{ backgroundColor: pal.primary }}
                            title="Primary"
                          />
                          <span
                            className="palette-mini-dot"
                            style={{ backgroundColor: pal.secondary }}
                            title="Secondary"
                          />
                          <span
                            className="palette-mini-dot"
                            style={{ backgroundColor: pal.baseLight }}
                            title="Base Light"
                          />
                          <span
                            className="palette-mini-dot"
                            style={{ backgroundColor: pal.gold }}
                            title="Gold Accent"
                          />
                        </div>
                        <span className="palette-item-name">{pal.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* CV View / Download Button */}
            <button
              type="button"
              className="nav-cv-btn"
              onClick={onOpenCvModal}
              title="View & Download Muhammad Luqman's CV"
            >
              <FileText size={15} />
              <span>CV</span>
            </button>

            {/* Dark / Light Mode Toggle */}
            <button
              className="theme-toggle-btn"
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            <a href="#contact" className="nav-cta-btn">
              <span>Let's Talk</span>
              <ChevronRight size={15} />
            </a>

            <button
              className="nav-burger"
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={navOpen}
              onClick={() => setNavOpen(!navOpen)}
            >
              {navOpen ? <X size={20} /> : <Compass size={20} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Backdrop */}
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
