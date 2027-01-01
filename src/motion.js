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
        gsap
          .timeline({ defaults: settle })
          .from('.architecture', { scale: 1.055, duration: 1.2 }, 0)
          .from('.toolbar', { opacity: 0, y: -12, duration: 0.46 }, 0)
          .from('.folio', { opacity: 0, x: -16 }, 0.06)
          .from('h1 strong', { yPercent: 115, stagger: 0.085, duration: 0.73 }, 0.08)
          .from('.portrait img', { yPercent: 3, scale: 1.018, duration: 1 }, 0.06)
          .from(
            '.role,.statement,.intro .actions,.hero-foot',
            { opacity: 0, y: 12, stagger: 0.04, duration: 0.52 },
            0.28,
          )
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
      gsap.from('footer .mark', {
        ...settle,
        y: 15,
        opacity: 0,
        scrollTrigger: { trigger: 'footer', start: 'top 98%', once: true },
      })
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

export function usePortrait(area) {
  useLayoutEffect(() => {
    const el = area.current
    const media = gsap.matchMedia()
    media.add(fine, () => {
      const portrait = el.querySelector('.portrait'),
        wall = el.querySelector('.architecture'),
        light = el.querySelector('.sunlight')
      const follow = (node, key) => gsap.quickTo(node, key, { duration: 0.8, ease: 'power3.out' })
      const personX = follow(portrait, 'x'),
        wallX = follow(wall, 'x'),
        sunX = follow(light, 'xPercent')
      const move = (e) => {
        const x = e.type === 'pointerleave' ? 0 : e.clientX / innerWidth - 0.5
        personX(x * 13)
        wallX(-x * 22)
        sunX(x * 12)
      }
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', move)
      gsap.to(wall, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to(portrait, {
        yPercent: 4,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.fromTo(
        '.about-photo',
        { y: 6 },
        { y: -6, ease: 'none', scrollTrigger: { trigger: '.about-photo', scrub: true } },
      )
      return () => {
        el.removeEventListener('pointermove', move)
        el.removeEventListener('pointerleave', move)
      }
    })
    return () => media.revert()
  }, [area])
}
