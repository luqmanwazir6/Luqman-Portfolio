import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Flip } from 'gsap/Flip'
import { SplitText } from 'gsap/SplitText'
import { CustomEase } from 'gsap/CustomEase'

gsap.registerPlugin(ScrollTrigger, Flip, SplitText, CustomEase)
CustomEase.create('reveal', '0.22,0.78,0.18,1')
export { gsap, ScrollTrigger, Flip }
export const motionQuery = matchMedia('(prefers-reduced-motion: no-preference)')
const fine = '(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)'
const ease = 'reveal'
const settle = { duration: 0.7, ease, clearProps: 'transform,opacity' }

export function useMotion() {
  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add(motionQuery.media, () => {
      let first = !location.hash && scrollY < 20
      try {
        first = first && !sessionStorage.getItem('intro')
        sessionStorage.setItem('intro', '1')
      } catch {
        /* Private browsing */
      }
      if (first) {
        const brand = document.querySelector('.brand')
        gsap.set(brand, { x: 34, y: 30, scale: 1.7 })
        const start = Flip.getState(brand)
        gsap.set(brand, { clearProps: 'transform' })
        Flip.from(start, { delay: 0.3, duration: 0.7, ease: 'power4.inOut' })
        gsap
          .timeline({ defaults: settle })
          .from('.brand path:first-child', { strokeDasharray: 1, strokeDashoffset: 1, duration: 0.6 }, 0)
          .from('.focus', { scale: 0.78, opacity: 0, clearProps: 'opacity' }, 0.12)
          .from('h1 strong', { yPercent: 110, stagger: 0.075 }, 0.25)
          .from('.portrait', { yPercent: 7, scale: 0.98, clearProps: 'opacity' }, 0.36)
          .from(
            '.availability,.role,.statement,.actions,.caption',
            { y: 12, opacity: 0, stagger: 0.04, duration: 0.48 },
            0.44,
          )
          .from('.toolbar nav,.tools,.hero-foot', { opacity: 0, y: 7, duration: 0.42 }, 0.68)
      }
      const titles = gsap.utils.toArray('[data-reveal]').map((title) =>
        SplitText.create(title, {
          type: 'words',
          mask: 'words',
          onSplit: (split) =>
            gsap.from(split.words, {
              ...settle,
              yPercent: 108,
              stagger: 0.04,
              scrollTrigger: { trigger: title, start: 'top 97%', once: true },
            }),
        }),
      )
      const photo = document.querySelector('.about-photo img')
      const reveal = () => {
        const tween = gsap.from(photo, {
          scale: 1.05,
          clipPath: 'inset(8% 0 8% 0)',
          ease,
          duration: 1,
          clearProps: 'transform,clipPath',
          scrollTrigger: { trigger: photo.parentElement, start: 'top 94%', once: true },
        })
        return tween
      }
      let portrait
      const loaded = () => {
        if (!portrait) portrait = reveal()
      }
      if (photo.naturalWidth) loaded()
      photo.addEventListener('load', loaded)
      gsap.utils.toArray('.section-head b').forEach((el) =>
        gsap.from(el, {
          opacity: 0,
          x: -10,
          ...settle,
          scrollTrigger: { trigger: el, start: 'top 97%', once: true },
        }),
      )
      gsap.fromTo(
        'footer .mark path:first-child',
        { strokeDasharray: 1, strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          clearProps: 'strokeDashoffset,strokeDasharray',
          duration: 1,
          scrollTrigger: { trigger: 'footer', start: 'top 96%' },
        },
      )
      return () => {
        photo.removeEventListener('load', loaded)
        portrait?.scrollTrigger?.kill()
        portrait?.revert()
        titles.forEach((s) => s.revert())
      }
    })
    media.add(fine, () => {
      const move = (e) => {
        const target = e.currentTarget
        const r = target.getBoundingClientRect()
        const reset = e.type === 'pointerleave'
        gsap.to(target, {
          x: reset ? 0 : (e.clientX - r.x - r.width / 2) * 0.075,
          y: reset ? 0 : (e.clientY - r.y - r.height / 2) * 0.14,
          duration: 0.3,
          overwrite: true,
        })
      }
      const buttons = gsap.utils.toArray('.magnet')
      buttons.forEach((el) => {
        el.addEventListener('pointermove', move)
        el.addEventListener('pointerleave', move)
      })
      return () => {
        buttons.forEach((el) => {
          el.removeEventListener('pointermove', move)
          el.removeEventListener('pointerleave', move)
          gsap.killTweensOf(el)
        })
      }
    })
    return () => media.revert()
  }, [])
}

export function usePortrait(area, dial) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    const el = area.current
    media.add(fine, () => {
      gsap.fromTo(
        '.about-photo',
        { y: 5 },
        { y: -5, ease: 'none', scrollTrigger: { trigger: '.about-photo', scrub: true } },
      )
      const portrait = el.querySelector('.portrait')
      const colour = el.querySelector('.natural')
      const lens = el.querySelector('.lens')
      const follow = (node, property) => gsap.quickTo(node, property, { duration: 0.55, ease })
      const rotateX = follow(lens, 'rotationX'),
        rotateY = follow(lens, 'rotationY')
      const drift = follow(portrait, 'x'),
        slide = follow(el.querySelector('.disc'), 'x')
      const point = { x: 0, y: 0 }
      const x = gsap.quickTo(point, 'x', {
        duration: 0.25,
        onUpdate: () => colour.style.setProperty('--mx', point.x + 'px'),
      })
      const y = gsap.quickTo(point, 'y', {
        duration: 0.25,
        onUpdate: () => colour.style.setProperty('--my', point.y + 'px'),
      })
      const onMove = (e) => {
        const box = portrait.getBoundingClientRect()
        const h = e.clientX / window.innerWidth - 0.5,
          v = e.clientY / window.innerHeight - 0.5
        dial.current.x = h
        dial.current.y = v
        dial.current.draw?.()
        rotateX(-v * 26)
        rotateY(h * 30)
        drift(h * 12)
        slide(-h * 16)
        x(e.clientX - box.x)
        y(e.clientY - box.y)
      }
      const rest = () => {
        dial.current.x = dial.current.y = 0
        dial.current.draw?.()
        rotateX(0)
        rotateY(0)
        drift(0)
        slide(0)
      }
      el.addEventListener('pointerleave', rest)
      el.addEventListener('pointermove', onMove)
      gsap.to('.focus', {
        yPercent: -14,
        rotation: 18,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      })
      return () => {
        el.removeEventListener('pointerleave', rest)
        el.removeEventListener('pointermove', onMove)
      }
    })
    return () => media.revert()
  }, [area, dial])
}
