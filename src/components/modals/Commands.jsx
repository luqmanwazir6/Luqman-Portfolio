import { navigate } from '../../navigation'
import { useState, useEffect, useRef } from 'react'
import { CornerDownLeft } from 'lucide-react'
import { PROJECTS } from '../../data/projects'
import { SOCIAL_LINKS } from '../../data/socialLinks'
import { SITE_CONFIG } from '../../config/config'
import { CV_FILENAME } from '../../utils/cv'
export default function Commands({ open, close, inspect, theme, copy }) {
  const [query, filter] = useState('')
  const [active, choose] = useState(0)
  const list = useRef(null)
  useEffect(() => {
    list.current.previousElementSibling.focus()
  }, [])
  const go = (id) => () => navigate(id)
  const commands = [
    ['Go to Home', go('home')],
    ['Explore Projects', go('work')],
    ...PROJECTS.map((p) => ['Open ' + p.title, () => open('project', p)]),
    ['About Luqman', go('about')],
    ['Explore engineering map', go('stack')],
    ['View Experience', go('experience')],
    ['View Certificates', go('certificates')],
    ['Preview Resume', () => open('resume')],
    [
      'Download Resume',
      () => {
        const a = document.createElement('a')
        a.download = CV_FILENAME
        a.href = '/cv.pdf'
        a.click()
      },
    ],
    ...SOCIAL_LINKS.slice(0, 2).map((s) => [
      'Open ' + s.label,
      () => window.open(s.href, '_blank', 'noopener,noreferrer'),
    ]),
    ['Copy Email', () => copy(SITE_CONFIG.email, 'Email')],
    ['Toggle Theme', theme],
    ['Behind the Build · Toggle engineering view', inspect],
    ['Open Recruiter View', () => open('recruit')],
    ['Contact Luqman', go('contact')],
  ].filter(([s]) => s.toLowerCase().includes(query.trim().toLowerCase()))
  const run = (i) => {
    if (commands[i]) {
      close()
      commands[i][1]()
    }
  }
  useEffect(() => {
    list.current.children[active]?.scrollIntoView({ block: 'nearest' })
  }, [active, query])
  return (
    <div className="commands">
      <input
        data-first
        role="combobox"
        aria-expanded="true"
        aria-controls="results"
        aria-activedescendant={commands.length ? 'cmd' + active : undefined}
        aria-label="Search commands"
        autoComplete="off"
        placeholder="Search projects and commands…"
        value={query}
        onChange={(e) => {
          filter(e.target.value)
          choose(0)
        }}
        onKeyDown={(e) => {
          if (!commands.length) return
          if (e.key === 'Enter') run(active)
          if (['ArrowUp', 'ArrowDown'].includes(e.key)) {
            e.preventDefault()
            choose((active + commands.length + (e.key === 'ArrowDown' ? 1 : -1)) % commands.length)
          }
        }}
      />
      <div id="results" ref={list} role="listbox" aria-label="Commands">
        {commands.map(([label], i) => (
          <button
            role="option"
            key={label}
            id={'cmd' + i}
            aria-selected={active === i}
            tabIndex={-1}
            onPointerMove={() => choose(i)}
            onClick={() => run(i)}
          >
            {label}
            <CornerDownLeft size={16} />
          </button>
        ))}
      </div>
      <small>↑ ↓ Choose · Enter Open · Esc Close</small>
      {!commands.length && <p role="status">No matching commands</p>}
    </div>
  )
}
