import React, { useEffect, useRef } from 'react'

const WORDS = ['Muhammad', 'Luqman']

/**
 * Interactive letter-by-letter typography for "Muhammad Luqman".
 * Supports staggered entrance, proximity cursor repulsion, gentle idle float,
 * occasional playful scatter pulses, click-to-scatter, and smooth spring return.
 */
export default function InteractiveName() {
  const containerRef = useRef(null)
  const letterRefs = useRef([])
  const triggerScatterRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined

    const letterEls = letterRefs.current.filter(Boolean)
    if (!letterEls.length) return undefined

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches) {
      letterEls.forEach((el) => {
        el.style.opacity = '1'
        el.style.transform = 'none'
      })
      return undefined
    }

    const count = letterEls.length
    const state = Array.from({ length: count }, (_, idx) => ({
      x: 0,
      y: idx % 2 === 0 ? -18 : 18,
      rot: (idx % 3 - 1) * 8,
      scale: 0.72,
      vx: 0,
      vy: 0,
      vRot: 0,
      scatterX: 0,
      scatterY: 0,
      scatterRot: 0,
      entranceDone: false,
    }))

    // Cached resting centers relative to viewport (recomputed cleanly on scroll/resize/idle)
    let centers = []
    const measureLetters = () => {
      centers = letterEls.map((el) => {
        const rect = el.getBoundingClientRect()
        return {
          cx: rect.left + rect.width * 0.5,
          cy: rect.top + rect.height * 0.5,
        }
      })
    }

    // Staggered entrance setup
    const mountTime = performance.now()
    letterEls.forEach((el, i) => {
      el.style.opacity = '0'
      el.style.transform = `translate3d(0px, ${state[i].y}px, 0) rotate(${state[i].rot}deg) scale(0.72)`
    })

    // Measure after initial layout settles
    const measureTimer = window.setTimeout(measureLetters, 60)

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    }

    const triggerScatter = (strength = 1) => {
      const goldenAngle = 2.3999632
      for (let i = 0; i < count; i += 1) {
        const angle = i * goldenAngle + (Math.random() - 0.5) * 0.75
        const dist = (6 + Math.random() * 6) * strength
        state[i].scatterX = Math.cos(angle) * dist * 0.35
        state[i].scatterY = Math.sin(angle) * dist - 4 * strength
        state[i].scatterRot = (Math.random() - 0.5) * 14 * strength
      }
    }
    triggerScatterRef.current = triggerScatter

    const onPointerMove = (e) => {
      if (e.pointerType === 'touch') return
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.active = true
      if (!centers.length) measureLetters()
    }

    const onPointerLeave = () => {
      pointer.active = false
    }

    // Periodic gentle playful scatter ripple while staying readable
    const scatterInterval = window.setInterval(() => {
      if (!document.hidden && !pointer.active) {
        triggerScatter(0.75)
      }
    }, 8500)

    const heroSection = container.closest('.hero') || window
    heroSection.addEventListener('pointermove', onPointerMove, { passive: true })
    heroSection.addEventListener('pointerleave', onPointerLeave, { passive: true })
    window.addEventListener('resize', measureLetters, { passive: true })
    window.addEventListener('scroll', measureLetters, { passive: true })

    let rafId = 0
    let isRunning = false
    let isVisible = true
    let lastTime = performance.now()

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
      isRunning = false
    }

    const startLoop = () => {
      if (isRunning || !isVisible || document.hidden) return
      isRunning = true
      lastTime = performance.now()
      rafId = window.requestAnimationFrame(animate)
    }

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop()
      } else {
        startLoop()
      }
    }

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting)
        if (isVisible) {
          measureLetters()
          startLoop()
        } else {
          stopLoop()
        }
      },
      { threshold: 0.05 },
    )
    io.observe(heroSection === window ? container : heroSection)
    document.addEventListener('visibilitychange', onVisibilityChange)

    const animate = (now) => {
      if (!isVisible || document.hidden) {
        isRunning = false
        rafId = 0
        return
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now
      const elapsedSec = (now - mountTime) / 1000

      // Smooth spring constants for natural settle
      const stiffness = 135
      const damping = 14
      const scatterDecay = Math.exp(-3.4 * dt)

      for (let i = 0; i < count; i += 1) {
        const st = state[i]
        const staggerDelay = i * 0.036

        if (elapsedSec < staggerDelay) {
          continue
        }

        if (!st.entranceDone) {
          const introElapsed = elapsedSec - staggerDelay
          const introProgress = Math.min(introElapsed / 0.42, 1)
          const eased = 1 - Math.pow(1 - introProgress, 3)
          letterEls[i].style.opacity = String(eased)
          if (introProgress >= 1) {
            st.entranceDone = true
            letterEls[i].style.opacity = '1'
            measureLetters()
          }
        }

        // Decay transient playful scatter impulse
        st.scatterX *= scatterDecay
        st.scatterY *= scatterDecay
        st.scatterRot *= scatterDecay

        // Subtle continuous floating wave per letter
        const floatY = Math.sin(elapsedSec * 2.0 + i * 0.48) * 0.95
        const floatRot = Math.cos(elapsedSec * 1.45 + i * 0.42) * 0.65

        // Cursor proximity repulsion (letters nudge gently away without breaking word legibility)
        let repelX = 0
        let repelY = 0
        let repelRot = 0
        let targetScale = 1

        if (pointer.active && centers[i]) {
          const cx = centers[i].cx
          const cy = centers[i].cy
          const dx = cx - pointer.x
          const dy = cy - pointer.y
          const dist = Math.hypot(dx, dy)
          const radius = 122

          if (dist < radius && dist > 0.001) {
            const falloff = Math.pow(1 - dist / radius, 1.4)
            const nx = dx / dist
            const ny = dy / dist
            repelX = nx * falloff * 5.2
            repelY = ny * falloff * 11 - falloff * 4
            repelRot = nx * falloff * 9.5
            targetScale = 1 + falloff * 0.09
          }
        }

        const targetX = repelX + st.scatterX
        const targetY = floatY + repelY + st.scatterY
        const targetRot = floatRot + repelRot + st.scatterRot

        // Damped spring step
        const ax = (targetX - st.x) * stiffness - st.vx * damping
        const ay = (targetY - st.y) * stiffness - st.vy * damping
        const aRot = (targetRot - st.rot) * stiffness - st.vRot * damping

        st.vx += ax * dt
        st.vy += ay * dt
        st.vRot += aRot * dt

        st.x += st.vx * dt
        st.y += st.vy * dt
        st.rot += st.vRot * dt
        st.scale += (targetScale - st.scale) * Math.min(1, dt * 14)

        letterEls[i].style.transform =
          `translate3d(${st.x.toFixed(2)}px, ${st.y.toFixed(2)}px, 0) ` +
          `rotate(${st.rot.toFixed(2)}deg) scale(${st.scale.toFixed(3)})`
      }

      rafId = window.requestAnimationFrame(animate)
    }

    startLoop()

    return () => {
      window.clearTimeout(measureTimer)
      window.clearInterval(scatterInterval)
      stopLoop()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
      heroSection.removeEventListener('pointermove', onPointerMove)
      heroSection.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('resize', measureLetters)
      window.removeEventListener('scroll', measureLetters)
    }
  }, [])

  let globalIdx = 0

  return (
    <span
      ref={containerRef}
      className="interactive-name"
      aria-label="Muhammad Luqman"
      onClick={() => triggerScatterRef.current?.(1.35)}
      title="Hover or click to interact"
    >
      <span className="sr-only">Muhammad Luqman</span>
      {WORDS.map((word, wordIndex) => (
        <React.Fragment key={word}>
          {wordIndex > 0 && <span className="interactive-name-space" aria-hidden="true"> </span>}
          <span className="interactive-name-word" aria-hidden="true">
            {Array.from(word).map((char) => {
              const currentIdx = globalIdx
              globalIdx += 1
              return (
                <span
                  key={`${word}-${currentIdx}`}
                  ref={(el) => {
                    letterRefs.current[currentIdx] = el
                  }}
                  className="interactive-name-letter"
                >
                  {char}
                </span>
              )
            })}
          </span>
        </React.Fragment>
      ))}
    </span>
  )
}
