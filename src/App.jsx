import React, { Suspense, lazy, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './index.css'

import { WEB3FORMS_KEY, WHATSAPP } from './config/config.js'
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
const CvModal = lazy(() => import('./components/modals/CvModal.jsx'))

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')
  const [navOpen, setNavOpen] = useState(false)
  const [activeNav, setActiveNav] = useState('home')
  const [certCategory, setCertCategory] = useState('all')
  const [modalState, setModalState] = useState({ cert: null, list: null, index: 0 })
  const [cvModalOpen, setCvModalOpen] = useState(false)
  const [contactStatus, setContactStatus] = useState('')
  const [toastMessage, setToastMessage] = useState('')

  const toastTimeoutRef = useRef(null)
  const [typedText, setTypedText] = useState(WORDS[0])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setModalState({ cert: null, list: null, index: 0 })
        setCvModalOpen(false)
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

  const handleSelectCert = (cert, list = null, index = 0) => {
    setModalState({ cert, list, index })
  }

  const handleNavigateCert = (nextIndex) => {
    if (!modalState.list || nextIndex < 0 || nextIndex >= modalState.list.length) return
    setModalState({
      cert: modalState.list[nextIndex],
      list: modalState.list,
      index: nextIndex,
    })
  }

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

  useEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.hero-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.1,
      })

      gsap.from('.hero-carousel-stage', {
        scale: 0.94,
        opacity: 0,
        y: 26,
        duration: 0.9,
        ease: 'power3.out',
        delay: 0.22,
      })

      gsap.to('#scroll-progress', {
        width: '100%',
        ease: 'none',
        scrollTrigger: {
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.25,
        },
      })

      const marqueeTween = gsap.to('.marquee-track', {
        xPercent: -50,
        duration: 30,
        ease: 'none',
        repeat: -1,
      })

      ScrollTrigger.create({
        onUpdate: (self) => {
          const velocity = Math.abs(self.getVelocity()) / 300
          marqueeTween.timeScale(1 + velocity)
          gsap.to(marqueeTween, { timeScale: 1, duration: 0.8, delay: 0.1, overwrite: true })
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
          duration: 0.28,
          ease: 'power2.out',
          overwrite: 'auto',
        })
      }

      gsap.set(fadeItems, { opacity: 0, y: 12 })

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
      }
    })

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
      <div id="scroll-progress" aria-hidden="true" />
      <AmbientBackground />

      <Navbar
        navOpen={navOpen}
        setNavOpen={setNavOpen}
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenCvModal={() => setCvModalOpen(true)}
      />

      <main id="main-content">
        <HeroSection typedText={typedText} />
        <MarqueeSection />

        <MernSection />

        <ProjectsSection onShowToast={showToast} />
        <ServicesSection />

        <CertificatesSection
          certCategory={certCategory}
          setCertCategory={setCertCategory}
          onSelectCert={handleSelectCert}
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
          {cvModalOpen && (
            <CvModal
              isOpen={cvModalOpen}
              onClose={() => setCvModalOpen(false)}
              copyToClipboard={copyToClipboard}
              onShowToast={showToast}
            />
          )}
        </Suspense>

        <ExperienceSection />

        <ContactSection
          handleEmailSubmit={handleEmailSubmit}
          handleWhatsAppSend={handleWhatsAppSend}
          contactStatus={contactStatus}
          copyToClipboard={copyToClipboard}
        />
      </main>

      <Footer />

      <MobileBottomNav
        activeNav={activeNav}
        onOpenCvModal={() => setCvModalOpen(true)}
      />

      <Toast message={toastMessage} />
    </>
  )
}
