import { useRef, useLayoutEffect, useState } from 'react'
import { pieces, pathFor, separation } from '../../data/assembly'
import { gsap, ScrollTrigger } from '../../motion'
import { num } from '../common/UI'
import Viewport from '../three/Viewport'

export default function Assembly() {
  const section = useRef(null)
  const view = useRef({ split: 0, progress: 0 })
  const [selected, choose] = useState(null)
  const [override, setOverride] = useState(null)
  useLayoutEffect(() => {
    const el = section.current
    const current = view.current
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion:no-preference)', () => {
      const update = ({ progress }) => {
        const v = view.current
        v.progress = progress
        v.split = separation(progress)
        el.style.setProperty('--spread', v.split)
        v.draw?.()
      }
      const driver = ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        end: 'bottom 12%',
        onUpdate: update,
        onRefresh: update,
      })
      return () => {
        driver.kill()
        current.split = 0
        el.style.removeProperty('--spread')
      }
    })
    return () => media.revert()
  }, [])
  const pick = (i) => {
    choose(selected === i ? null : i)
    setOverride(selected === i ? null : 1)
  }
  const piece = pieces[selected]
  return (
    <section
      className="assembly"
      id="assembly"
      ref={section}
      data-component="Assembly"
      data-note="Five extrusions share a drawing with the SVG fallback. Scroll progress drives separation and camera motion on demand."
    >
      <div className="assembly-body wrap grid">
        <div className="assembly-text">
          <span className="eyebrow">LK / Exploded view</span>
          <h2 data-reveal>
            How it fits <em>together.</em>
          </h2>
          <div className="part-list">
            {pieces.map(({ label, tech }, i) => (
              <button key={label} aria-pressed={i === selected} onClick={() => pick(i)}>
                <span className="mono">{num(i + 1)}</span>
                {label}
                <small>{tech}</small>
              </button>
            ))}
          </div>
          <p aria-live="polite">{piece?.note || 'Select a part to see where I use it in my work.'}</p>
        </div>
        <div className="model" style={override === null ? undefined : { '--spread': override }}>
          <Viewport
            type="sculpture"
            view={view}
            selected={selected}
            select={pick}
            override={override}
            fallback={
              <svg className="model-flat" viewBox="-14 -12 97 66" aria-hidden="true">
                {pieces.map((p, i) => (
                  <path
                    key={p.label}
                    d={pathFor(p)}
                    fill={
                      selected === i
                        ? '#c74727'
                        : { ceramic: '#fff9eb', aluminium: '#938e84', graphite: '#242521' }[p.finish]
                    }
                    style={{ '--dx': p.offset[0] + 'px', '--dy': p.offset[1] + 'px' }}
                  />
                ))}
                <path fill="#c74727" d="M57 15H66V24H57Z" />
              </svg>
            }
          />
          <div className="model-controls">
            {[
              [null, 'Scroll'],
              [1, 'Separate'],
              [0, 'Assemble'],
            ].map(([key, title]) => (
              <button
                key={title}
                onClick={() => {
                  choose(null)
                  setOverride(key)
                }}
                aria-pressed={override === key}
              >
                {title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
