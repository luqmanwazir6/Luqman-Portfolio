import { useLayoutEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap, ScrollTrigger, motionQuery } from './motion'

export function navigate(id) {
  window.dispatchEvent(new CustomEvent('portfolio:navigate', { detail: id }))
}

export function useNavigation() {
  useLayoutEffect(() => {
    const root = document.documentElement
    const header = document.querySelector('.top')
    const previous = history.scrollRestoration
    history.scrollRestoration = 'manual'
    let lenis,
      pending,
      frame,
      refresh,
      target,
      destination,
      travelling = false
    const media = gsap.matchMedia()
    media.add('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)', () => {
      lenis = new Lenis({ lerp: 0.16, anchors: false, stopInertiaOnNavigate: false })
      const drive = (t) => lenis.raf(t * 1000)
      gsap.ticker.add(drive)
      lenis.on('scroll', ScrollTrigger.update)
      return () => {
        gsap.ticker.remove(drive)
        lenis.destroy()
        lenis = null
      }
    })
    const measure = () => {
      const h = header.getBoundingClientRect().height
      root.style.setProperty('--header', h + 'px')
      return h
    }
    const offset = (top, y = 0) => {
      const end = target ? target.getBoundingClientRect().top + scrollY - top : y
      return Math.max(0, Math.min(end, root.scrollHeight - innerHeight))
    }
    const align = (smooth = false, y = 0) => {
      const dest = offset(measure(), y)
      destination = dest
      const animate = smooth && motionQuery.matches && Math.abs(dest - scrollY) > 2
      travelling = animate
      if (lenis) {
        lenis.resize()
        lenis.scrollTo(dest, {
          immediate: !animate,
          force: true,
          duration: 0.85,
          easing: (t) => 1 - (1 - t) ** 4,
          onComplete: () => {
            travelling = false
            if (animate && target) reflow()
          },
        })
      } else {
        window.scrollTo({ top: dest, behavior: animate ? 'smooth' : 'instant' })
      }
    }
    const jump = (id, smooth = false, y = 0) => {
      cancelAnimationFrame(pending)
      target = id && document.getElementById(id)
      if (id && !target) return
      align(smooth, y)
      if (smooth && target && !target.contains(document.activeElement)) {
        target.tabIndex = -1
        target.focus({ preventScroll: true })
      }
    }
    const route = ({ detail: id }) => {
      cancelAnimationFrame(pending)
      pending = requestAnimationFrame(() => {
        if (!document.getElementById(id)) return
        if (location.hash !== '#' + id) {
          history.replaceState({ ...history.state, scrollY }, '')
          history.pushState({}, '', '#' + id)
        }
        jump(id, true)
      })
    }
    const click = (e) => {
      const link = e.target.closest('a[href^="#"]')
      if (
        !link ||
        link.target ||
        e.button ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        e.shiftKey ||
        e.defaultPrevented
      )
        return
      const id = link.hash.slice(1)
      if (document.getElementById(id)) {
        e.preventDefault()
        navigate(id)
      }
    }
    const restore = () => jump(location.hash.slice(1), false, history.state?.scrollY)
    const release = (e) => {
      // Keep the current section through opening a dialog or changing a control.
      // Release it only for scrolling input, including dragging the scrollbar.
      if (e.type === 'pointerdown' && e.clientX < root.clientWidth) return
      if (document.querySelector('dialog[open]')) return
      if (
        e.type === 'keydown' &&
        !['Tab', ' ', 'PageDown', 'PageUp', 'Home', 'End', 'ArrowUp', 'ArrowDown'].includes(e.key)
      )
        return
      target = null
      travelling = false
    }
    const sync = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (lenis || !target || !travelling) return
        travelling = false
        align()
      })
    }
    const reflow = () => {
      cancelAnimationFrame(refresh)
      refresh = requestAnimationFrame(() => {
        const top = measure()
        ScrollTrigger.refresh()
        if (!target || travelling) return
        // A late image below the target can resize the document during native scrolling.
        // Only correct the position when the destination itself moved.
        if (Math.abs(offset(top) - destination) > 1) align()
      })
    }
    const observer = new ResizeObserver(reflow)
    document.querySelectorAll('.top,main > section').forEach((el) => observer.observe(el))
    const events = {
      'portfolio:navigate': route,
      hashchange: restore,
      popstate: restore,
      resize: reflow,
      load: reflow,
      wheel: release,
      pointerdown: release,
      touchmove: release,
      keydown: release,
      scrollend: sync,
    }
    for (const [name, fn] of Object.entries(events)) window.addEventListener(name, fn, { passive: true })
    document.addEventListener('click', click, true)
    document.fonts.addEventListener('loadingdone', reflow)
    restore()
    return () => {
      for (const [name, fn] of Object.entries(events)) window.removeEventListener(name, fn)
      document.removeEventListener('click', click, true)
      document.fonts.removeEventListener('loadingdone', reflow)
      observer.disconnect()
      ;[pending, frame, refresh].forEach(cancelAnimationFrame)
      history.scrollRestoration = previous
      media.revert()
    }
  }, [])
}
