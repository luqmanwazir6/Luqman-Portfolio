import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CustomEase } from 'gsap/CustomEase'

gsap.registerPlugin(ScrollTrigger, CustomEase)
CustomEase.create('reveal', '0.22,0.78,0.18,1')
export { gsap, ScrollTrigger }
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
        const intro = gsap.timeline({ defaults: settle })
        intro
          .from('.toolbar', { opacity: 0, y: -10 }, 0)
          .from('.hero h1 svg', { yPercent: 105, duration: 0.85 }, 0)
          .from('.role,.seal', { opacity: 0, y: 16, stagger: 0.09 }, 0.22)
        if (matchMedia(fine).matches) {
          intro
            .from('.silk', { scale: 1.08, duration: 1.25 }, 0)
            .from('.portrait img', { scale: 1.04, yPercent: 4, duration: 0.95 }, 0)
        }
      }
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 32,
          clipPath: 'inset(0 0 100% 0)',
          ease,
          duration: 0.8,
          clearProps: 'transform,clipPath',
          scrollTrigger: { trigger: el, start: 'top 98%', once: true },
        })
      })
      gsap.from('.about-photo img', {
        scale: 1.13,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about-photo',
          start: 'top bottom',
          end: 'center center',
          scrub: true,
        },
      })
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

export function usePortrait(area) {
  useLayoutEffect(() => {
    const el = area.current
    const media = gsap.matchMedia()
    media.add(fine, () => {
      const portrait = el.querySelector('.portrait'),
        wall = el.querySelector('.silk'),
        light = el.querySelector('.spotlight')
      const follow = (node, key) => gsap.quickTo(node, key, { duration: 0.8, ease: 'power3.out' })
      const personX = follow(portrait, 'x'),
        wallX = follow(wall, 'x'),
        sunX = follow(light, 'xPercent')
      const move = (e) => {
        const x = e.type === 'pointerleave' ? 0 : e.clientX / innerWidth - 0.5
        personX(x * 13)
        wallX(-x * 22)
        sunX(x * 60)
      }
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', move)
      gsap.to(wall, {
        yPercent: 19,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to(portrait, {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to(el.querySelector('h1'), {
        yPercent: 55,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      })
      return () => {
        el.removeEventListener('pointermove', move)
        el.removeEventListener('pointerleave', move)
      }
    })
    return () => media.revert()
  }, [area])
}
