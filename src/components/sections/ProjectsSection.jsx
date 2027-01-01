import DeferredImage from '../common/DeferredImage'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ArrowDown } from 'lucide-react'
import { PROJECTS } from '../../data/projects'
import { FEATURED, imageUrl } from '../../data/stories'
import { External, num } from '../common/UI'
import { gsap } from '../../motion'
import { liquidLens } from '../../lens'

function Feature({ project, index, open, request }) {
  const stage = useRef(null)
  useEffect(() => {
    const node = stage.current
    const media = gsap.matchMedia()
    media.add(
      '(min-width: 900px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)',
      () => {
        const tilt = index % 2 ? 1 : -1
        gsap.fromTo(
          node.querySelector('.print'),
          { rotationY: tilt * 11, rotationZ: tilt * 4, yPercent: 9 },
          {
            rotationY: -tilt * 5,
            rotationZ: -tilt * 2,
            yPercent: -4,
            ease: 'none',
            scrollTrigger: { trigger: node, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
          },
        )
        if (!navigator.connection?.saveData)
          return liquidLens(node.querySelector('canvas'), node.querySelector('img'))
      },
    )
    return () => media.revert()
  }, [index])
  return (
    <article ref={stage} className="feature" data-project={project.id}>
      <button
        className="spread"
        onClick={() => open('project', project)}
        aria-label={'Open ' + project.shortTitle + ' case study'}
      >
        <span className="print">
          <DeferredImage
            width="1200"
            height="670"
            src={imageUrl(project.image)}
            srcSet={`/images/thumbs/feature-${project.id}.webp 640w, ${imageUrl(project.image)} 1200w`}
            sizes="(max-width: 800px) 73vw, (max-width: 1440px) 45vw, 900px"
            alt={project.title + ' preview'}
          />
          <canvas aria-hidden="true" />
        </span>
        <span className="open-print">
          <ArrowUpRight />
        </span>
      </button>
      <div className="feature-text">
        <span className="mono">
          {num(index + 1)} &nbsp; / &nbsp;{' '}
          {['Education', 'Food distribution', 'Hospitality'][index]}
        </span>
        <h3 data-reveal>{project.shortTitle}</h3>
        <p>{project.shortDescription}</p>
        <small>{project.tech.join(' · ')}</small>
        <div className="actions">
          <button className="text" onClick={() => open('project', project)}>
            Case study <ArrowUpRight size={18} />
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
    </article>
  )
}

export default function ProjectsSection({ open, request }) {
  const [filter, setFilter] = useState('All')
  const results = PROJECTS.filter((p) => filter === 'All' || p.category === filter.toLowerCase())

  return (
    <section id="work" className="wrap section work">
      <div className="section-head">
        <h2 data-reveal>
          Selected <em>work</em>
        </h2>
        <a href="#project-index" className="text">
          All {PROJECTS.length} projects <ArrowDown size={18} />
        </a>
      </div>
      {FEATURED.map((project, index) => (
        <Feature key={project.id} {...{ project, index, open, request }} />
      ))}
      <div className="index-top" id="project-index">
        <h3>
          All projects <sup>{num(results.length)}</sup>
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
