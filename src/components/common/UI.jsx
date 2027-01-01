import { Component, useLayoutEffect, useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { gsap, motionQuery } from '../../motion'
export const num = (i) => String(i).padStart(2, '0')
export function Monogram() {
  return (
    <svg className="mark" viewBox="0 0 76 40" aria-hidden="true">
      <path
        pathLength="1"
        d="M5 39V6H7L20 24L33 6H35V39M48 1V34H65"
        fill="none"
        stroke="currentColor"
        strokeWidth="9"
      />
      <path fill="var(--signal)" d="M68 30H76V39H68Z" />
    </svg>
  )
}
export function External({ href, children, className = '', ...rest }) {
  return (
    <a href={href} className={'inline ' + className} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
      <ArrowUpRight size={16} />
    </a>
  )
}
export function SectionHead({ number, label, children }) {
  return (
    <div className="section-head">
      <span className="eyebrow">
        <b>{number}</b> / {label}
      </span>
      <h2 data-reveal>
        {children}
        {!children.endsWith('?') && <i>.</i>}
      </h2>
    </div>
  )
}
export function Dialog({ label, close, children, variant = '' }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const el = ref.current
    el.showModal()
    el.querySelector('[data-first]')?.focus()
    const ctx = gsap.context(() => {
      if (!motionQuery.matches) return
      gsap.from(el, { y: 18, opacity: 0, duration: 0.3, ease: 'power3.out', clearProps: 'all' })
      if (variant === 'menu')
        gsap.from(el.querySelectorAll('nav > *'), { y: 24, opacity: 0, stagger: 0.045, duration: 0.38 })
    })
    return () => {
      ctx.revert()
      el.close()
    }
  }, [variant])
  return (
    <dialog
      data-lenis-prevent
      ref={ref}
      aria-label={label}
      className={'dialog ' + variant}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="dialog-inner">
        <div className="dialog-bar">
          <span className="eyebrow">{label}</span>
          <button className="icon" aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
export class Boundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
export function Diagram({ nodes }) {
  return (
    <div className="diagram" aria-label="Application architecture">
      {nodes.map((name, i) => (
        <div key={name}>
          {i > 0 && (
            <svg aria-hidden="true" width="46" height="12" viewBox="0 0 46 12">
              <path d="M1 6H43M37 1L43 6L37 11" stroke="currentColor" fill="none" />
            </svg>
          )}
          <span>{name}</span>
        </div>
      ))}
    </div>
  )
}
