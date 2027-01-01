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
          width="1122"
          height="1402"
          src="/images/muhammad-luqman-karachi-about.webp"
          srcSet="/images/muhammad-luqman-karachi-about-480.webp 480w, /images/muhammad-luqman-karachi-about-800.webp 800w, /images/muhammad-luqman-karachi-about.webp 1122w"
          sizes="(max-width:760px) 89vw, (max-width:1900px) 37vw, 690px"
          alt="Luqman Khan seated by a sunlit window overlooking the Karachi coastline"
        />
      </div>
      <div className="bio">
        <SectionHead number="02" label="About me">
          From design to development
        </SectionHead>
        <p className="lead">
          I’m Luqman, a developer and teacher based between Karachi and Dera Ismail Khan.
        </p>
        <p>
          I started in graphic design and video editing. Writing software gave me a new question to ask
          about each screen. What should happen after someone clicks?
        </p>
        <p>
          At Saylani, I teach students how to follow a request from a form to a database. I use the same
          approach in my own work, whether I’m saving a student’s unfinished application or keeping a
          clinic running offline. I want to build more tools that people can rely on every day.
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
