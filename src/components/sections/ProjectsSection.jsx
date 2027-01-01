import DeferredImage from '../common/DeferredImage'
import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, ArrowRight, ArrowLeft } from 'lucide-react'
import { PROJECTS } from '../../data/projects'
import { FEATURED, imageUrl, projectStory } from '../../data/stories'
import { Diagram, External, num, SectionHead } from '../common/UI'
import { gsap, motionQuery, ScrollTrigger } from '../../motion'
import Viewport from '../three/Viewport'

const colours = ['#dad6cb', '#c2ccba', '#e0c3a8']
function Exhibition({ open, engineering, request }) {
  const [index, setIndex] = useState(0)
  const stage = useRef(null)
  const view = useRef({ progress: 0, step: 0 })
  const swipe = useRef(null)
  const change = (dir) => setIndex((i) => (i + dir + FEATURED.length) % FEATURED.length)
  const project = FEATURED[index]
  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add(
      '(min-width: 960px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)',
      () => {
        ScrollTrigger.create({
          trigger: stage.current,
          start: 'top 80%',
          end: 'bottom top',
          onUpdate: (self) => {
            view.current.progress = self.progress
            view.current.draw?.()
          },
        })
        gsap.from(stage.current.querySelector('.project-info'), {
          y: 24,
          opacity: 0,
          duration: 0.74,
          ease: 'reveal',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: stage.current, start: 'top 80%', once: true },
        })
        // The short sticky track leaves native scrolling and direct controls available.
        ScrollTrigger.create({
          trigger: stage.current,
          start: 'top 18%',
          end: 'bottom 84%',
          onUpdate: (self) => {
            const step = Math.min(2, Math.floor(self.progress * 3))
            if (step !== view.current.step) {
              view.current.step = step
              setIndex(step)
            }
          },
        })
      },
    )
    return () => media.revert()
  }, [])
  useLayoutEffect(() => {
    if (!motionQuery.matches) return
    const ctx = gsap.context(() => {
      gsap.from('.project-copy h3', {
        yPercent: 100,
        ease: 'power3.out',
        duration: 0.56,
        clearProps: 'transform',
      })
      gsap.from('.project-copy > :not(.mask)', {
        opacity: 0,
        y: 16,
        stagger: 0.035,
        ease: 'power3.out',
        duration: 0.45,
        clearProps: 'all',
      })
    }, stage)
    return () => ctx.revert()
  }, [project])
  return (
    <div className="track" ref={stage}>
      <div
        className="exhibition"
        data-project={project.id}
        role="region"
        aria-label="Featured projects"
        tabIndex={0}
        onKeyDown={(e) => {
          if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
            e.preventDefault()
            change(e.key === 'ArrowRight' ? 1 : -1)
          }
        }}
        style={{ '--tone': colours[index] }}
      >
        <div
          className="product"
          onTouchStart={(e) => {
            swipe.current = e.touches.length === 1 ? e.touches[0] : null
          }}
          onTouchEnd={(e) => {
            if (!swipe.current) return
            const end = e.changedTouches[0],
              dx = end.clientX - swipe.current.clientX
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(end.clientY - swipe.current.clientY))
              change(dx < 0 ? 1 : -1)
            swipe.current = null
          }}
        >
          <Viewport
            type="device"
            view={view}
            index={index}
            fallback={
              <div className={project.id === 'restaurant-pos' ? 'terminal' : 'monitor'}>
                <DeferredImage
                  key={project.id}
                  src={imageUrl(project.image)}
                  alt={project.title + ' preview'}
                  width="1200"
                  height="670"
                />
              </div>
            }
          />
        </div>
        <div className="project-info">
          <div className="slide-controls">
            <span className="mono">
              {num(index + 1)} / {num(FEATURED.length)}
            </span>
            <button className="icon" aria-label="Previous showcase" onClick={() => change(-1)}>
              <ArrowLeft />
            </button>
            <button className="icon" aria-label="Next showcase" onClick={() => change(1)}>
              <ArrowRight />
            </button>
          </div>
          <div className="project-copy" aria-live="polite">
            <span className="mono">
              {
                [
                  'Education / Application portal',
                  'Community / Food distribution',
                  'Hospitality / Kitchen operations',
                ][index]
              }
            </span>
            <div className="mask">
              <h3>{project.shortTitle}</h3>
            </div>
            <p>{project.shortDescription}</p>
            {engineering ? (
              <Diagram nodes={projectStory(project).nodes} />
            ) : (
              <span className="mono">{project.tech.join('  /  ')}</span>
            )}
            <div className="project-links">
              <button className="btn solid" onClick={() => open('project', project)}>
                Explore case study <ArrowUpRight size={18} />
              </button>
              {project.demo ? (
                <External href={project.demo}>Live demo</External>
              ) : (
                <button className="text" onClick={() => request(project)}>
                  Request demo <ArrowUpRight size={16} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
export default function ProjectsSection({ open, engineering, request }) {
  const [filter, setFilter] = useState('All')
  const results = PROJECTS.filter((p) => filter === 'All' || p.category === filter.toLowerCase())
  return (
    <section
      id="work"
      className="wrap section"
      data-component="ProjectsSection"
      data-note="ScrollTrigger updates camera position and the active project. The archive shares the case study records."
    >
      <SectionHead number="01" label="Case studies">
        Selected work
      </SectionHead>
      <Exhibition request={request} open={open} engineering={engineering} />
      <div className="index-top">
        <h3>
          Project index <sup>{num(results.length)}</sup>
        </h3>
        <div className="tabs">
          {['All', 'Web', 'Desktop'].map((f) => (
            <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
      </div>
      <ol className="index" aria-label={filter + ' projects, ' + results.length}>
        {results.map((p) => (
          <li key={p.id}>
            <button className="index-link" onClick={() => open('project', p)}>
              <span className="mono">{num(PROJECTS.indexOf(p) + 1)}</span>
              <DeferredImage
                width="120"
                height="67"
                src={'/images/thumbs/' + p.image.replace('.jpg', '.webp')}
                alt=""
              />
              <span className="index-title">
                {p.title}
                <small>
                  {p.platform} / {p.status}
                </small>
              </span>
              <span className="stack-list">{p.tech.join(' · ')}</span>
              <ArrowUpRight size={22} />
            </button>
            <div className="index-actions">
              {p.demo ? (
                <External href={p.demo}>Live demo</External>
              ) : (
                <button className="text" onClick={() => request(p)}>
                  Request demo
                </button>
              )}
              {p.github && <External href={p.github}>{p.sourceLabel || 'Backend'}</External>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
