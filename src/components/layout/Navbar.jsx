import { useEffect, useState } from 'react'
import { ArrowUpRight, Moon, Sun, Menu, CodeXml, Command, ScanLine } from 'lucide-react'
import { NAV_ITEMS } from '../../data/navigation'
import { Monogram } from '../common/UI'
export function Links({ close, active }) {
  return (
    <nav aria-label="Main navigation">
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
    const check = () => {
      const current = items
        .filter((el) => el.getBoundingClientRect().top <= window.innerHeight * 0.4)
        .at(-1)
      setActive(
        window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3
          ? 'contact'
          : current?.id,
      )
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [])
  return (
    <header className="top">
      <div className="wrap toolbar">
        <a className="brand" href="#home" aria-label="Muhammad Luqman home">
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
            title="Design / Engineering"
            aria-pressed={engineering}
            onClick={inspect}
          >
            {engineering ? <ScanLine /> : <CodeXml />}
          </button>
          <button
            className="icon"
            onClick={theme}
            aria-label={'Switch to ' + (dark ? 'light' : 'dark') + ' mode'}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <button
            className="icon finder"
            title="Commands (Ctrl / ⌘ K)"
            aria-label="Open command palette"
            onClick={() => open('commands')}
          >
            <Command />
          </button>
          <button className="recruit" onClick={() => open('recruit')}>
            Recruiter View <ArrowUpRight size={15} />
          </button>
          <button className="icon hamburger" aria-label="Open menu" onClick={() => open('menu')}>
            <Menu />
          </button>
        </div>
      </div>
    </header>
  )
}
