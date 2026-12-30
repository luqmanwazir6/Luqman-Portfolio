import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './index.css'

import { SITE_CONFIG, WEB3FORMS_KEY, WHATSAPP } from './config/config.js'
import { WORDS } from './data/marquee.js'

import AmbientBackground from './components/common/AmbientBackground.jsx'
import Toast from './components/common/Toast.jsx'
import Navbar from './components/layout/Navbar.jsx'
import MobileBottomNav from './components/layout/MobileBottomNav.jsx'
import Footer from './components/layout/Footer.jsx'

import HeroSection from './components/sections/HeroSection.jsx'
import MarqueeSection from './components/sections/MarqueeSection.jsx'
import MernSection from './components/sections/MernSection.jsx'
import ProjectsSection from './components/sections/ProjectsSection.jsx'
import ServicesSection from './components/sections/ServicesSection.jsx'
import CertificatesSection from './components/sections/CertificatesSection.jsx'
import ExperienceSection from './components/sections/ExperienceSection.jsx'
import ContactSection from './components/sections/ContactSection.jsx'

const CertificateModal = lazy(() => import('./components/modals/CertificateModal.jsx'))
const ProjectModal = lazy(() => import('./components/modals/ProjectModal.jsx'))
const CvModal = lazy(() => import('./components/modals/CvModal.jsx'))

gsap.registerPlugin(ScrollTrigger)

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // Ignore storage access errors in restricted browsing contexts
  }
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark'
  }
  return 'light'
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [navOpen, setNavOpen] = useState(false)
  const [activeNav, setActiveNav] = useState('home')
  const [certCategory, setCertCategory] = useState('all')
  const [modalState, setModalState] = useState({ cert: null, list: null, index: 0 })
  const [projectModalState, setProjectModalState] = useState({ project: null, list: null, index: 0 })
  const [cvModalOpen, setCvModalOpen] = useState(false)
  const [contactStatus, setContactStatus] = useState('')
  const [toastMessage, setToastMessage] = useState('')

  const toastTimeoutRef = useRef(null)
  const [typedText, setTypedText] = useState(WORDS[0])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Ignore storage access errors
    }
    const metaTheme = document.getElementById('theme-color-meta')
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#040D1A' : '#E3F2FD')
    }
  }, [theme])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setModalState({ cert: null, list: null, index: 0 })
        setProjectModalState({ project: null, list: null, index: 0 })
        setCvModalOpen(false)
        setNavOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Zero-re-render pointer spotlight effect for Linear/Vercel-style cards
  useEffect(() => {
    if (window.matchMedia('(hover: none), (prefers-reduced-motion: reduce)').matches) {
      return undefined
    }
    let raf = 0
    let lastEvent = null

    const updateSpotlight = () => {
      raf = 0
      const e = lastEvent
      if (!e) return
      const card = e.target.closest?.('.spotlight-card')
      if (!card) return
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`)
      card.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`)
    }

    const onMove = (e) => {
      lastEvent = e
      if (!raf) raf = window.requestAnimationFrame(updateSpotlight)
    }

    document.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      document.removeEventListener('pointermove', onMove)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => () => {
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }, [])

  const showToast = useCallback((msg) => {
    setToastMessage(msg)
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current)
    toastTimeoutRef.current = setTimeout(() => {
      setToastMessage('')
    }, 3200)
  }, [])

  const copyToClipboard = useCallback(
    (text, label) => {
      navigator.clipboard?.writeText(text).then(
        () => showToast(`${label} copied to clipboard!`),
        () => showToast(`Copied: ${text}`)
      )
    },
    [showToast]
  )

  const handleSelectCert = useCallback((cert, list = null, index = 0) => {
    setModalState({ cert, list, index })
  }, [])

  const handleNavigateCert = useCallback((nextIndex) => {
    setModalState((prev) => {
      if (!prev.list || nextIndex < 0 || nextIndex >= prev.list.length) return prev
      return { cert: prev.list[nextIndex], list: prev.list, index: nextIndex }
    })
  }, [])

  const handleSelectProject = useCallback((project, list = null, index = 0) => {
    setProjectModalState({ project, list, index })
  }, [])

  const handleNavigateProject = useCallback((nextIndex) => {
    setProjectModalState((prev) => {
      if (!prev.list || nextIndex < 0 || nextIndex >= prev.list.length) return prev
      return { project: prev.list[nextIndex], list: prev.list, index: nextIndex }
    })
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTypedText(WORDS[0])
      return undefined
    }

    let wordIndex = 0
    let charIndex = 0
    let isDeleting = false
    let timer

    const tick = () => {
      const currentWord = WORDS[wordIndex]
      if (!isDeleting) {
        charIndex += 1
        setTypedText(currentWord.slice(0, charIndex))
        if (charIndex === currentWord.length) {
          isDeleting = true
          timer = setTimeout(tick, 1800)
          return
        }
      } else {
        charIndex -= 1
        setTypedText(currentWord.slice(0, charIndex))
        if (charIndex === 0) {
          isDeleting = false
          wordIndex = (wordIndex + 1) % WORDS.length
        }
      }
      timer = setTimeout(tick, isDeleting ? 40 : 80)
    }

    timer = setTimeout(tick, 1100)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Subtle non-blocking hero entrance (keeps text legible immediately for LCP)
      gsap.from('.hero-reveal', {
        y: 18,
        opacity: 0.01,
        duration: 0.6,
        stagger: 0.055,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })

      gsap.from('.hero-carousel-stage', {
        scale: 0.96,
        opacity: 0.01,
        y: 20,
        duration: 0.72,
        ease: 'power3.out',
        delay: 0.1,
        clearProps: 'transform,opacity',
      })

      gsap.to('#scroll-progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.2,
        },
      })

      const marqueeTween = gsap.to('.marquee-track', {
        xPercent: -50,
        duration: 32,
        ease: 'none',
        repeat: -1,
      })

      let speedResetTimer = 0
      ScrollTrigger.create({
        onUpdate: (self) => {
          const velocity = Math.min(Math.abs(self.getVelocity()) / 420, 2.2)
          marqueeTween.timeScale(1 + velocity)
          window.clearTimeout(speedResetTimer)
          speedResetTimer = window.setTimeout(() => {
            gsap.to(marqueeTween, { timeScale: 1, duration: 0.65, overwrite: 'auto' })
          }, 90)
        },
      })

      const fadeItems = gsap.utils.toArray('.fade-item')
      const revealed = new WeakSet()
      const revealEl = (el) => {
        if (revealed.has(el)) return
        revealed.add(el)
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.36,
          ease: 'power2.out',
          overwrite: 'auto',
          clearProps: 'transform',
        })
      }

      gsap.set(fadeItems, { opacity: 0, y: 16 })

      const checkVisibleFadeItems = () => {
        const thresholdY = window.innerHeight * 0.96
        fadeItems.forEach((el) => {
          if (!revealed.has(el) && el.getBoundingClientRect().top <= thresholdY) {
            revealEl(el)
          }
        })
      }

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight * 0.96) {
              revealEl(entry.target)
              io.unobserve(entry.target)
            }
          })
        },
        { rootMargin: '0px 0px 80px 0px', threshold: 0.01 },
      )
      fadeItems.forEach((el) => io.observe(el))
      window.addEventListener('scroll', checkVisibleFadeItems, { passive: true })
      const refreshTimer = window.setTimeout(() => {
        checkVisibleFadeItems()
        ScrollTrigger.refresh()
      }, 250)

      document.querySelectorAll('.timeline').forEach((timelineEl) => {
        const bar = timelineEl.querySelector('.timeline-progress-bar')
        if (bar) {
          gsap.to(bar, {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: timelineEl,
              start: 'top 78%',
              end: 'bottom 78%',
              scrub: true,
            },
          })
        }
      })

      return () => {
        io.disconnect()
        window.removeEventListener('scroll', checkVisibleFadeItems)
        window.clearTimeout(refreshTimer)
        window.clearTimeout(speedResetTimer)
      }
    })

    const sectionIds = ['home', 'stack', 'work', 'certificates', 'experience', 'contact']
    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 50%',
          end: 'bottom 50%',
          onToggle: (self) => {
            if (self.isActive) setActiveNav(id)
          },
        })
      }
    })

    return () => {
      mm.revert()
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  const handleEmailSubmit = useCallback(
    async ({ name, email, message }) => {
      if (!WEB3FORMS_KEY) {
        window.location.href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
          `Portfolio Inquiry from ${name}`
        )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`
        showToast('Opening default mail client...')
        return true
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
          showToast('Message delivered successfully! I will reply soon.')
          return true
        }
        setContactStatus('err')
        return false
      } catch {
        setContactStatus('err')
        return false
      }
    },
    [showToast]
  )

  const handleWhatsAppSend = useCallback(({ name, email, message }) => {
    const text = encodeURIComponent(
      `Hello Luqman! I saw your portfolio and would like to connect.\n\nName: ${name}\nEmail: ${email}\n\nProject details:\n${message}`
    )
    window.open(`https://wa.me/${WHATSAPP}?text=${text}`, '_blank', 'noopener,noreferrer')
  }, [])

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div id="scroll-progress" aria-hidden="true" />
      <AmbientBackground />

      <Navbar
        navOpen={navOpen}
        setNavOpen={setNavOpen}
        activeNav={activeNav}
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenCvModal={() => setCvModalOpen(true)}
      />

      <main id="main-content">
        <HeroSection
          typedText={typedText}
          onOpenCvModal={() => setCvModalOpen(true)}
          onSelectProject={handleSelectProject}
        />
        <MarqueeSection />

        <MernSection />

        <ProjectsSection
          onShowToast={showToast}
          onSelectProject={handleSelectProject}
        />
        <ServicesSection />

        <CertificatesSection
          certCategory={certCategory}
          setCertCategory={setCertCategory}
          onSelectCert={handleSelectCert}
        />

        <ExperienceSection />

        <ContactSection
          handleEmailSubmit={handleEmailSubmit}
          handleWhatsAppSend={handleWhatsAppSend}
          contactStatus={contactStatus}
          copyToClipboard={copyToClipboard}
        />
      </main>

      <Footer onOpenCvModal={() => setCvModalOpen(true)} />

      <MobileBottomNav
        activeNav={activeNav}
        onOpenCvModal={() => setCvModalOpen(true)}
      />

      <Suspense fallback={null}>
        {modalState.cert && (
          <CertificateModal
            cert={modalState.cert}
            certList={modalState.list}
            certIndex={modalState.index}
            onNavigate={handleNavigateCert}
            onClose={() => setModalState({ cert: null, list: null, index: 0 })}
          />
        )}
        {projectModalState.project && (
          <ProjectModal
            project={projectModalState.project}
            projectList={projectModalState.list}
            projectIndex={projectModalState.index}
            onNavigate={handleNavigateProject}
            onClose={() => setProjectModalState({ project: null, list: null, index: 0 })}
            onInquire={(proj) => showToast(`Inquiring about ${proj.title}`)}
          />
        )}
        {cvModalOpen && (
          <CvModal
            isOpen={cvModalOpen}
            onClose={() => setCvModalOpen(false)}
            copyToClipboard={copyToClipboard}
            onShowToast={showToast}
          />
        )}
      </Suspense>

      <Toast message={toastMessage} />
    </>
  )
}
