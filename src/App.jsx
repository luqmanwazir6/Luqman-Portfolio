import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './index.css'

// Configuration & Data
import { WEB3FORMS_KEY, WHATSAPP } from './config/config.js'
import { PALETTES } from './data/palettes.js'
import { NAV_ITEMS } from './data/navigation.js'
import { WORDS } from './data/marquee.js'

// Common & Layout Components
import AmbientBackground from './components/common/AmbientBackground.jsx'
import Toast from './components/common/Toast.jsx'
import Navbar from './components/layout/Navbar.jsx'
import MobileBottomNav from './components/layout/MobileBottomNav.jsx'
import Footer from './components/layout/Footer.jsx'

// Section Components
import HeroSection from './components/sections/HeroSection.jsx'
import MarqueeSection from './components/sections/MarqueeSection.jsx'
import MernSection from './components/sections/MernSection.jsx'
import ProjectsSection from './components/sections/ProjectsSection.jsx'
import ServicesSection from './components/sections/ServicesSection.jsx'
import CertificatesSection from './components/sections/CertificatesSection.jsx'
import ExperienceSection from './components/sections/ExperienceSection.jsx'
import ContactSection from './components/sections/ContactSection.jsx'

// Modal Components
import CertificateModal from './components/modals/CertificateModal.jsx'
import CvModal from './components/modals/CvModal.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  // Theme defaults to 'light' (white) as requested!
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')
  const [selectedPalette, setSelectedPalette] = useState(
    () => localStorage.getItem('portfolio-palette') || 'sage-gold'
  )
  const [paletteMenuOpen, setPaletteMenuOpen] = useState(false)
  const [navOpen, setNavOpen] = useState(false)
  const [activeNav, setActiveNav] = useState('home')
  const [terminalTab, setTerminalTab] = useState('luqman.js')
  const [skillCategory, setSkillCategory] = useState('all')
  const [certCategory, setCertCategory] = useState('all')
  const [activeModalCert, setActiveModalCert] = useState(null)
  const [cvModalOpen, setCvModalOpen] = useState(false)
  const [contactStatus, setContactStatus] = useState('')
  const [toastMessage, setToastMessage] = useState('')

  const toastTimeoutRef = useRef(null)
  const palettePickerRef = useRef(null)

  // Typing animation state
  const [typedText, setTypedText] = useState(WORDS[0])

  // Synchronize theme with DOM
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  // Apply color palette
  const applyPalette = (pal) => {
    setSelectedPalette(pal.id)
    localStorage.setItem('portfolio-palette', pal.id)
    const root = document.documentElement
    root.style.setProperty('--palette-primary', pal.primary)
    root.style.setProperty('--palette-secondary', pal.secondary)
    root.style.setProperty('--palette-base-light', pal.baseLight)
    root.style.setProperty('--palette-gold', pal.gold)
    showToast(`Palette switched to ${pal.name}`)
  }

  // Load saved palette on mount
  useEffect(() => {
    const savedId = localStorage.getItem('portfolio-palette') || 'sage-gold'
    const found = PALETTES.find((p) => p.id === savedId) || PALETTES[0]
    const root = document.documentElement
    root.style.setProperty('--palette-primary', found.primary)
    root.style.setProperty('--palette-secondary', found.secondary)
    root.style.setProperty('--palette-base-light', found.baseLight)
    root.style.setProperty('--palette-gold', found.gold)
  }, [])

  // Close palette dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (palettePickerRef.current && !palettePickerRef.current.contains(e.target)) {
        setPaletteMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Close modals on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveModalCert(null)
        setCvModalOpen(false)
        setPaletteMenuOpen(false)
        setNavOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  const showToast = (msg) => {
    setToastMessage(msg)
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current)
    toastTimeoutRef.current = setTimeout(() => {
      setToastMessage('')
    }, 3200)
  }

  const copyToClipboard = (text, label) => {
    navigator.clipboard?.writeText(text).then(
      () => showToast(`${label} copied to clipboard!`),
      () => showToast(`Copied: ${text}`)
    )
  }

  // Typing effect
  useEffect(() => {
    let wordIndex = 0
    let charIndex = 0
    let isDeleting = false
    let timer

    const tick = () => {
      const currentWord = WORDS[wordIndex]
      if (!isDeleting) {
        charIndex++
        setTypedText(currentWord.slice(0, charIndex))
        if (charIndex === currentWord.length) {
          isDeleting = true
          timer = setTimeout(tick, 1800)
          return
        }
      } else {
        charIndex--
        setTypedText(currentWord.slice(0, charIndex))
        if (charIndex === 0) {
          isDeleting = false
          wordIndex = (wordIndex + 1) % WORDS.length
        }
      }
      timer = setTimeout(tick, isDeleting ? 40 : 80)
    }

    timer = setTimeout(tick, 1000)
    return () => clearTimeout(timer)
  }, [])

  // GSAP animations and ScrollTrigger
  useEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Hero element reveals
      gsap.from('.hero-reveal', {
        y: 35,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.15,
      })

      // Terminal entrance
      gsap.from('.code-window', {
        scale: 0.9,
        opacity: 0,
        y: 40,
        duration: 1,
        ease: 'power3.out',
        delay: 0.35,
      })

      // Scroll Progress Bar
      gsap.to('#scroll-progress', {
        width: '100%',
        ease: 'none',
        scrollTrigger: {
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.3,
        },
      })

      // Marquee continuous loop with scroll acceleration
      const marqueeTween = gsap.to('.marquee-track', {
        xPercent: -50,
        duration: 28,
        ease: 'none',
        repeat: -1,
      })

      ScrollTrigger.create({
        onUpdate: (self) => {
          const velocity = Math.abs(self.getVelocity()) / 250
          marqueeTween.timeScale(1 + velocity)
          gsap.to(marqueeTween, { timeScale: 1, duration: 0.8, delay: 0.1, overwrite: true })
        },
      })

      // Staggered reveals for cards
      const sections = document.querySelectorAll('.fade-section')
      sections.forEach((sec) => {
        gsap.from(sec.querySelectorAll('.fade-item'), {
          y: 40,
          opacity: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sec,
            start: 'top 85%',
            once: true,
          },
        })
      })

      // Timeline vertical bar fill
      gsap.to('.timeline-progress-bar', {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.timeline',
          start: 'top 75%',
          end: 'bottom 75%',
          scrub: true,
        },
      })
    })

    // Active nav indicator on scroll
    const navAnchors = document.querySelectorAll('.nav-links a')
    const allSections = [
      { id: 'home', navId: 'home' },
      { id: 'stack', navId: 'stack' },
      { id: 'work', navId: 'work' },
      { id: 'certificates', navId: 'certificates' },
      { id: 'experience', navId: 'experience' },
      { id: 'contact', navId: 'contact' },
    ]

    allSections.forEach((sec) => {
      const el = document.getElementById(sec.id)
      if (el) {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 50%',
          end: 'bottom 50%',
          onToggle: (self) => {
            if (self.isActive) {
              setActiveNav(sec.navId)
              navAnchors.forEach((a) => {
                const href = a.getAttribute('href')
                a.classList.toggle('active', href === `#${sec.id}`)
              })
            }
          },
        })
      }
    })

    return () => {
      mm.revert()
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  // Contact form submission
  const handleEmailSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = data.get('name')
    const email = data.get('email')
    const message = data.get('message')

    if (!WEB3FORMS_KEY) {
      window.location.href = `mailto:luqmandevelper@gmail.com?subject=${encodeURIComponent(
        `Portfolio Inquiry from ${name}`
      )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`
      showToast('Opening default mail client...')
      return
    }

    setContactStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Portfolio Message from ${name}`,
          name,
          email,
          message,
        }),
      })
      const result = await res.json()
      if (result.success) {
        setContactStatus('ok')
        form.reset()
        showToast('Message delivered successfully! I will reply soon.')
      } else {
        setContactStatus('err')
      }
    } catch {
      setContactStatus('err')
    }
  }

  const handleWhatsAppSend = (e) => {
    const form = e.currentTarget.closest('form')
    if (form && !form.reportValidity()) return
    const data = form ? new FormData(form) : null
    const name = data ? data.get('name') : ''
    const email = data ? data.get('email') : ''
    const msg = data ? data.get('message') : ''

    const text = encodeURIComponent(
      `Hello Luqman! I saw your portfolio and would like to connect.\n\nName: ${name}\nEmail: ${email}\n\nProject details:\n${msg}`
    )
    window.open(`https://wa.me/${WHATSAPP}?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      {/* Scroll Progress Bar */}
      <div id="scroll-progress" aria-hidden="true" />

      {/* Atmospheric Background */}
      <AmbientBackground />

      {/* Floating Header Navbar */}
      <Navbar
        navOpen={navOpen}
        setNavOpen={setNavOpen}
        paletteMenuOpen={paletteMenuOpen}
        setPaletteMenuOpen={setPaletteMenuOpen}
        palettePickerRef={palettePickerRef}
        selectedPalette={selectedPalette}
        applyPalette={applyPalette}
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenCvModal={() => setCvModalOpen(true)}
      />

      <main>
        {/* ================= HERO SECTION ================= */}
        <HeroSection
          typedText={typedText}
          terminalTab={terminalTab}
          setTerminalTab={setTerminalTab}
        />

        {/* ================= MARQUEE TICKER ================= */}
        <MarqueeSection />

        {/* ================= MERN STACK SECTION ================= */}
        <MernSection
          skillCategory={skillCategory}
          setSkillCategory={setSkillCategory}
        />

        {/* ================= PROJECTS SECTION ================= */}
        <ProjectsSection onShowToast={showToast} />

        {/* ================= SERVICES SECTION ================= */}
        <ServicesSection />

        {/* ================= CERTIFICATES SECTION ================= */}
        <CertificatesSection
          certCategory={certCategory}
          setCertCategory={setCertCategory}
          onSelectCert={(cert) => setActiveModalCert(cert)}
        />

        {/* Certificate Lightbox Modal */}
        <CertificateModal
          cert={activeModalCert}
          onClose={() => setActiveModalCert(null)}
        />

        {/* CV / Resume Lightbox Modal */}
        <CvModal
          isOpen={cvModalOpen}
          onClose={() => setCvModalOpen(false)}
          copyToClipboard={copyToClipboard}
        />

        {/* ================= EXPERIENCE SECTION ================= */}
        <ExperienceSection />

        {/* ================= CONTACT SECTION ================= */}
        <ContactSection
          handleEmailSubmit={handleEmailSubmit}
          handleWhatsAppSend={handleWhatsAppSend}
          contactStatus={contactStatus}
          copyToClipboard={copyToClipboard}
        />
      </main>

      {/* ================= FOOTER ================= */}
      <Footer />

      {/* Mobile App Bottom Navigation Bar */}
      <MobileBottomNav
        activeNav={activeNav}
        onOpenCvModal={() => setCvModalOpen(true)}
      />

      {/* Floating Toast Notification */}
      <Toast message={toastMessage} />
    </>
  )
}
