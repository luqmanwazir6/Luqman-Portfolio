import { useEffect, useState } from 'react'
import { ArrowUpRight, Moon, Sun, Menu, CodeXml, Command, ScanLine } from 'lucide-react'
import { NAV_ITEMS } from '../../data/navigation'
import { Monogram } from '../common/UI'
export function Links({ close, active }) {
  return (
    <nav aria-label="Main navigation">
      {close && (
        <a href="#home" aria-current={active === 'home' ? 'location' : undefined} onClick={close}>
          Home
        </a>
      )}
      {NAV_ITEMS.map((item) => (
        <a
          key={item.id}
          href={'#' + item.id}
          onClick={close}
          aria-current={active === item.id ? 'location' : undefined}
          onPointerEnter={(e) => {
            const box = e.currentTarget.getBoundingClientRect()
            e.currentTarget.style.setProperty(
              '--from',
              e.clientX < box.x + box.width / 2 ? 'left' : 'right',
            )
          }}
        >
          {item.label}
        </a>
      ))}
    </nav>
  )
}
export default function Navbar({ open, dark, theme, engineering, inspect }) {
  const [active, setActive] = useState('')
  useEffect(() => {
    const items = NAV_ITEMS.map((n) => document.getElementById(n.id))
    const header = document.querySelector('.top')
    let last
    const check = () => {
      header.style.setProperty(
        '--read',
        Math.max(
          0,
          Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)),
        ),
      )
      const current = items
        .filter((el) => el.getBoundingClientRect().top <= window.innerHeight * 0.4)
        .at(-1)
      const next =
        window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3
          ? 'contact'
          : current?.id || 'home'
      if (last !== next) {
        setActive(next)
        last = next
      }
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    const ro = new ResizeObserver(check)
    ro.observe(document.querySelector('main'))
    window.addEventListener('resize', check)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', check)
      window.removeEventListener('scroll', check)
    }
  }, [])
  return (
    <header className="top">
      <div className="wrap toolbar">
        <a
          className="brand"
          aria-current={active === 'home' ? 'location' : undefined}
          href="#home"
          aria-label="Muhammad Luqman home"
        >
          <Monogram />
        </a>
        <Links active={active} />
        <div className="tools">
          <button className="text resume" onClick={() => open('resume')}>
            Resume <ArrowUpRight size={16} />
          </button>
          <button
            className="icon engineer"
            aria-label="Engineering mode"
            data-tip={engineering ? 'Design mode' : 'Engineering mode'}
            aria-pressed={engineering}
            onClick={inspect}
          >
            {engineering ? <ScanLine /> : <CodeXml />}
          </button>
          <button
            className="icon"
            data-tip={dark ? 'Light theme' : 'Dark theme'}
            onClick={theme}
            aria-label={'Switch to ' + (dark ? 'light' : 'dark') + ' mode'}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <button
            className="icon finder"
            data-tip="Commands (Ctrl / ⌘ K)"
            aria-label="Open command palette"
            onClick={() => open('commands')}
          >
            <Command />
          </button>
          <button className="recruit" onClick={() => open('recruit')}>
            Recruiter View <ArrowUpRight size={15} />
          </button>
          <button className="icon hamburger" aria-label="Open menu" onClick={() => open('menu', active)}>
            <Menu />
          </button>
        </div>
      </div>
    </header>
  )
}
