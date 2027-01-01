import { useLayoutEffect, useState, useRef } from 'react'
import { X, ChevronDown } from 'lucide-react'
import { Flip, motionQuery } from '../motion'
export default function Inspector({ exit, dark }) {
  const [info, set] = useState({})
  const [folded, fold] = useState(() => matchMedia('(max-width:760px)').matches)
  const panel = useRef(null)
  useLayoutEffect(() => {
    const regions = [...document.querySelectorAll('[data-component]')]
    let frame, selected, previous, control
    const inspectControl = (e) => {
      const el = e.target.closest(
        'main :is(button,a,input,select,textarea,summary),header button,header a',
      )
      if (!el) return
      control = el
      schedule()
    }
    const update = () => {
      const region =
        regions.filter((node) => node.getBoundingClientRect().top < innerHeight * 0.42).at(-1) ||
        regions[0]
      const heading = region.querySelector('h1 strong,h2')
      const rect = region.getBoundingClientRect()
      const style = getComputedStyle(heading)
      const grid = getComputedStyle(document.querySelector('.hero-grid'))
      const cell = region.classList.contains('stack') ? region.firstElementChild : region
      const spacing = getComputedStyle(cell)
      const text = [
        Math.round(rect.width) + ' × ' + Math.round(rect.height) + ' px',
        grid.gridTemplateColumns.split(' ').length + ' cols',
        grid.columnGap + ' gap',
        spacing.paddingTop + ' top padding',
      ].join(' · ')
      const node =
        control?.isConnected && (region.contains(control) || control.closest('header'))
          ? control
          : region.querySelector('button,a,summary,select')
      const box = node?.getBoundingClientRect()
      const point = box
        ? [node.tagName, ...[box.left, box.top, box.width, box.height].map(Math.round)]
        : null
      const tokens = ['--paper', '--ink', '--signal'].map((name) => [
        name,
        spacing.getPropertyValue(name).trim(),
      ])
      const id = [
        point,
        tokens,
        text,
        region.dataset.component,
        style.fontSize,
        style.lineHeight,
        grid.gridTemplateColumns,
      ].join('|')
      if (previous === id) return
      previous = id
      set({
        point,
        tokens,
        col: parseFloat(grid.gridTemplateColumns),
        gap: parseFloat(grid.columnGap),
        text,
        name: region.dataset.component,
        detail: region.dataset.note,
        type:
          style.fontFamily.split(',')[0] +
          ' ' +
          parseFloat(style.fontSize).toFixed(1) +
          ' / ' +
          parseFloat(style.lineHeight).toFixed(1) +
          ' px · ' +
          style.fontWeight,
      })
      if (selected !== region) {
        selected?.removeAttribute('data-active')
        region.setAttribute('data-active', '')
        selected = region
      }
    }
    const schedule = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    const ro = new ResizeObserver(schedule)
    regions.forEach((el) => ro.observe(el))
    document.addEventListener('pointerover', inspectControl)
    document.addEventListener('focusin', inspectControl)
    window.addEventListener('scroll', schedule, { passive: true })
    update()
    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
      selected?.removeAttribute('data-active')
      document.removeEventListener('pointerover', inspectControl)
      document.removeEventListener('focusin', inspectControl)
      window.removeEventListener('scroll', schedule)
    }
  }, [dark])
  useLayoutEffect(() => {
    if (!motionQuery.matches) return
    const el = panel.current
    const state = Flip.getState(el)
    el.classList.add('deployed')
    const flip = Flip.from(state, { duration: 0.48, ease: 'power3.out', scale: true })
    return () => flip.kill()
  }, [])
  return (
    <>
      <div className="guides grid wrap" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i}>
            {i === 0 && info.col && (
              <svg key={info.name + info.col} width={info.col + info.gap} height="24">
                <path
                  pathLength="1"
                  d={`M1 4v14 M1 11H${info.col} M${info.col} 4v14 M${info.col} 11h${info.gap} M${info.col + info.gap - 1} 4v14`}
                />
              </svg>
            )}
          </span>
        ))}
      </div>
      <aside className="inspector mono" ref={panel}>
        <div className="between">
          <button className="between" aria-expanded={!folded} onClick={() => fold((v) => !v)}>
            <b>Behind the Build / {info.name}</b>
            <ChevronDown size={16} />
          </button>
          <button className="icon" onClick={exit} aria-label="Exit engineering mode">
            <X />
          </button>
        </div>
        {!folded && (
          <>
            <div>
              {info.col?.toFixed(1)} px column · {info.text}
            </div>
            <div>{info.type}</div>
            <div className="token-row">
              {info.tokens?.map(([key, value]) => (
                <span key={key}>
                  <i style={{ background: value }} />
                  {key.slice(2)} {value}
                </span>
              ))}
            </div>
            {info.point && (
              <div className="coords">
                {info.point[0]} · X {info.point[1]} Y {info.point[2]} · {info.point[3]} × {info.point[4]}{' '}
                px
              </div>
            )}
            <small>React / Vite / GSAP / Three.js</small>
            <p>{info.detail}</p>
            <a href="#stack">Technology map ↗</a>
          </>
        )}
      </aside>
    </>
  )
}
