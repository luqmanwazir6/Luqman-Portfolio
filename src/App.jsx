import { lazy, Suspense, useCallback, useEffect, useState, useRef } from 'react'
import { SITE_CONFIG } from './config/config'
import Navbar, { Links } from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import HeroSection from './components/sections/HeroSection'
import ProjectsSection from './components/sections/ProjectsSection'
import { About, ExperienceSection } from './components/sections/Profile'
import Assembly from './components/sections/Assembly'
import Stack from './components/sections/Stack'
import CertificatesSection from './components/sections/CertificatesSection'
import ContactSection from './components/sections/ContactSection'
import { Boundary, Dialog } from './components/common/UI'
import { navigate, useNavigation } from './navigation'
import { useMotion } from './motion'
import './index.css'
import './styles/sections.css'
import './styles/views.css'

const Inspector = lazy(() => import('./components/Inspector'))
const Recruiter = lazy(() => import('./components/modals/Recruiter'))
const ProjectModal = lazy(() => import('./components/modals/ProjectModal'))
const CertificateModal = lazy(() => import('./components/modals/CertificateModal'))
const CvModal = lazy(() => import('./components/modals/CvModal'))
const Commands = lazy(() => import('./components/modals/Commands'))
const titles = {
  recruit: 'Recruiter view',
  menu: 'Navigation',
  cert: 'Credential viewer',
  project: 'Project case study',
  resume: 'Resume',
  commands: 'Command palette',
}

export default function App() {
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')
  const [engineering, setMode] = useState(false)
  const [dialog, setDialog] = useState(null)
  const [toast, notify] = useState('')
  const [inquiry, setInquiry] = useState('')
  const timer = useRef(null)
  const open = useCallback((type, item) => setDialog({ type, item }), [])
  const close = () => setDialog(null)
  const inspect = () => setMode((v) => !v)
  const theme = () => setDark((v) => !v)
  useMotion()
  useNavigation()
  useEffect(() => {
    const mode = dark ? 'dark' : 'light'
    document.documentElement.dataset.theme = mode
    document.getElementById('theme-color-meta').content = dark ? '#151513' : '#f3f0e9'
    try {
      localStorage.setItem('theme', mode)
    } catch {
      /* no storage */
    }
  }, [dark])
  useEffect(() => {
    const key = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setDialog((prev) => (prev?.type === 'commands' ? null : { type: 'commands' }))
      }
    }
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('keydown', key)
      clearTimeout(timer.current)
    }
  }, [])
  const request = (p) => {
    setInquiry({ title: p.title })
    close()
    navigate('contact')
    requestAnimationFrame(() => {
      document.getElementById('user-name').focus({ preventScroll: true })
    })
  }
  const message = (text) => {
    clearTimeout(timer.current)
    notify(text)
    timer.current = setTimeout(() => notify(''), 3000)
  }
  const copy = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value)
      message(label + ' copied')
    } catch {
      message('Copy manually — ' + value)
    }
  }
  const { type, item } = dialog || {}
  const controls = { open, close, theme, dark, inspect, engineering, copy }
  const feedback = (
    <div className="toast" role="status">
      {toast}
    </div>
  )
  return (
    <div className={engineering ? 'inspect' : ''}>
      <a className="skip" href="#main-content">
        Skip to content
      </a>
      <Navbar {...controls} />
      <main id="main-content">
        <HeroSection />
        <ProjectsSection open={open} engineering={engineering} request={request} />
        <About />
        <Stack open={open} />
        <Assembly />
        <ExperienceSection />
        <CertificatesSection open={open} />
        <ContactSection inquiry={inquiry} copyToClipboard={copy} />
      </main>
      <Footer open={open} />
      {engineering && (
        <Suspense fallback={null}>
          <Inspector dark={dark} exit={inspect} />
        </Suspense>
      )}
      {dialog ? (
        <Dialog
          label={titles[type]}
          variant={type === 'recruit' ? 'recruit-view' : type}
          key={type + (item?.id || '')}
          close={close}
        >
          <Boundary
            fallback={
              <p className="pad">
                This view could not load. <a href="/cv.pdf">Download the CV</a> or email{' '}
                {SITE_CONFIG.email}.
              </p>
            }
          >
            <Suspense
              fallback={
                <p className="pad" role="status">
                  Opening…
                </p>
              }
            >
              {type === 'commands' && <Commands {...controls} />}
              {type === 'project' && <ProjectModal project={item} open={open} request={request} />}
              {type === 'cert' && <CertificateModal cert={item} />}
              {type === 'resume' && <CvModal isOpen copyToClipboard={copy} onShowToast={message} />}
              {type === 'recruit' && <Recruiter open={open} />}
              {type === 'menu' && (
                <div className="pad">
                  <Links close={close} active={item} />
                  <button onClick={() => open('resume')}>Resume</button>
                  <button onClick={() => open('recruit')} className="recruit-link">
                    Recruiter View
                  </button>
                  <button
                    onClick={() => {
                      close()
                      inspect()
                    }}
                  >
                    {engineering ? 'Design View' : 'Behind the Build'}
                  </button>
                  <button onClick={() => open('commands')}>
                    Commands <small>Ctrl / ⌘ K</small>
                  </button>
                </div>
              )}
            </Suspense>
          </Boundary>
          {feedback}
        </Dialog>
      ) : (
        feedback
      )}
    </div>
  )
}
