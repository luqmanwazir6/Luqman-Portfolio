import { useLayoutEffect, useState, useRef } from 'react'
import { X } from 'lucide-react'
import { Flip, motionQuery } from '../motion'
export default function Inspector({ exit }) {
  const [info, set] = useState({})
  const panel = useRef(null)
  useLayoutEffect(() => {
    const regions = [...document.querySelectorAll('[data-component]')]
    let frame, selected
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
      set((prev) =>
        prev.text === text && prev.name === region.dataset.component
          ? prev
          : {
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
            },
      )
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
    window.addEventListener('scroll', schedule, { passive: true })
    update()
    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
      selected?.removeAttribute('data-active')
      window.removeEventListener('scroll', schedule)
    }
  }, [])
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
          <span key={i} />
        ))}
      </div>
      <aside className="inspector mono" ref={panel}>
        <div className="between">
          <b>Engineering / {info.name}</b>
          <button className="icon" onClick={exit} aria-label="Exit engineering mode">
            <X />
          </button>
        </div>
        <div>{info.text}</div>
        <div>{info.type}</div>
        <p>{info.detail}</p>
        <a href="#stack">Technology map ↗</a>
      </aside>
    </>
  )
}
