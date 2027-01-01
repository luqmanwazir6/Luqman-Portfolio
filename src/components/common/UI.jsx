import { Component, useLayoutEffect, useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { gsap, motionQuery } from '../../motion'
export const num = (i) => String(i).padStart(2, '0')
export function Ribbon() {
  return (
    <svg
      className="mark"
      viewBox="-32 -32 64 64"
      fill="currentColor"
      fillRule="evenodd"
      aria-hidden="true"
    >
      {Array.from({ length: 8 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${45 * i})`}
          d="M0 0C-12-12-13-28 2-30C8-22 8-10 0 0ZM0 0Q8-19 1-26Q-6-17 0 0Z"
        />
      ))}
    </svg>
  )
}
export function External({ href, children, className = '', ...rest }) {
  return (
    <a
      href={href}
      className={'inline ' + className}
      target="_blank"
      rel="noopener noreferrer"
      {...rest}
    >
      {children}
      <ArrowUpRight size={16} />
    </a>
  )
}
export function SectionHead({ label, children }) {
  return (
    <div className="section-head">
      <span className="eyebrow">
        <Ribbon />
        {label}
      </span>
      <h2 data-reveal>{children}</h2>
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
      gsap.from(el, {
        y: 22,
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.48,
        ease: 'power3.out',
        clearProps: 'transform,clipPath',
      })
      if (variant === 'menu')
        gsap.from(el.querySelectorAll('nav > *'), {
          y: 24,
          opacity: 0,
          stagger: 0.045,
          duration: 0.38,
        })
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
