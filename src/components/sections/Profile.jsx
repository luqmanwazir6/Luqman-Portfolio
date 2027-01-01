import DeferredImage from '../common/DeferredImage'
import { useLayoutEffect, useState, useRef } from 'react'
import { ArrowUpRight, Plus } from 'lucide-react'
import { JOURNEY } from '../../data/journey'
import { SERVICES } from '../../data/services'
import { SectionHead } from '../common/UI'
import { gsap, motionQuery } from '../../motion'

export function About() {
  return (
    <section
      className="wrap section about grid"
      id="about"
      data-component="About"
      data-note="The portrait has a fixed aspect ratio. Movement stays inside its frame to keep surrounding text stable."
    >
      <div className="about-photo">
        <DeferredImage
          width="940"
          height="1249"
          src="/images/luqman-window.webp"
          alt="Muhammad Luqman seated by a sunlit window"
        />
      </div>
      <div className="bio">
        <SectionHead number="02" label="About me">
          The person behind the interface
        </SectionHead>
        <p>
          I split my time between Karachi and Dera Ismail Khan. Before writing software, I worked in
          graphic design and video editing. I still think about where someone will look first and what
          they need to see next.
        </p>
        <p>
          At Saylani, I teach full-stack development and work through bugs with students. In my own
          projects I like questions that start with a real constraint. What happens to a half-finished
          scholarship form when a student has to put down their phone? Can a clinic still issue a bill
          when the internet goes down?
        </p>
        <div id="services">
          {SERVICES.map((s) => (
            <details key={s.title}>
              <summary>
                {s.title}
                <Plus />
              </summary>
              <p>{s.desc}</p>
              <small className="mono">{s.tags.join(' / ')}</small>
            </details>
          ))}
        </div>
        <a className="text" href="#stack">
          Explore the engineering map <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
  )
}
export function ExperienceSection() {
  const [type, choose] = useState('experience')
  const ref = useRef(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (motionQuery.matches)
        gsap.from('.progress', {
          scaleY: 0,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top 75%', end: 'bottom 65%', scrub: 0.3 },
        })
    }, ref)
    return () => ctx.revert()
  }, [type])
  return (
    <section
      className="section wrap history grid"
      id="experience"
      data-component="ExperienceSection"
      data-note="These entries and the recruiter summary share a single timeline."
    >
      <div>
        <SectionHead number="04" label="Timeline">
          Experience
        </SectionHead>
        <div className="tabs">
          {['experience', 'education'].map((t) => (
            <button key={t} aria-pressed={t === type} onClick={() => choose(t)}>
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="timeline" ref={ref}>
        <div className="progress" />
        {JOURNEY.filter((j) => j.type === type).map((j, i) => (
          <details key={j.role} open={i === 0}>
            <summary>
              <span>
                <span className="eyebrow">{j.period}</span>
                <b>{j.role}</b>
                <small>{j.org}</small>
              </span>
              <Plus />
            </summary>
            <p>{j.desc}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
