import { useState, useEffect } from 'react'
import { ArrowRight, ArrowLeft } from 'lucide-react'
import { PROJECTS } from '../../data/projects'
import { imageUrl, projectStory } from '../../data/stories'
import { Diagram, External, num } from '../common/UI'
import Demos from './Demos'
export default function ProjectModal({ project: p, open, request }) {
  const [shot, setShot] = useState(0)
  const gallery = p.gallery || [{ src: p.image, label: p.title }]
  const { problem, contribution, solution, challenge, nodes } = projectStory(p)
  const i = PROJECTS.indexOf(p)
  useEffect(() => {
    const move = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const delta = e.key === 'ArrowRight' ? 1 : -1
        if (!e.target.closest('input,select,textarea'))
          open('project', PROJECTS[(i + delta + PROJECTS.length) % PROJECTS.length])
      }
    }
    window.addEventListener('keydown', move)
    return () => window.removeEventListener('keydown', move)
  }, [open, i])
  return (
    <article className="case pad" data-project={p.id}>
      <div className="eyebrow">
        {num(i + 1)} / {p.platform} · {p.status}
      </div>
      <h2>{p.title}</h2>
      <p>{p.description}</p>
      <div className="actions">
        {p.demo ? (
          <External className="btn primary" href={p.demo}>
            Live demo
          </External>
        ) : (
          <button className="btn primary" onClick={() => request(p)}>
            Request demo
          </button>
        )}
        {p.github && <External href={p.github}>{p.sourceLabel || 'Backend'} on GitHub</External>}
        {p.frontend && <External href={p.frontend}>Frontend on GitHub</External>}
        <span className="mono">{p.tech.concat(p.additionalTech || []).join(' / ')}</span>
      </div>
      <img
        key={gallery[shot].src}
        className="shot"
        width="1200"
        height="670"
        src={imageUrl(gallery[shot].src)}
        alt={p.title + ' — ' + gallery[shot].label}
      />
      {gallery.length > 1 && (
        <div className="tabs">
          {gallery.map((s, j) => (
            <button key={s.src} aria-pressed={shot === j} onClick={() => setShot(j)}>
              {s.label}
            </button>
          ))}
        </div>
      )}
      <Demos id={p.id} />
      <div className="case-grid">
        {[
          ['Problem', problem],
          ['My role', contribution],
          ['Solution', solution],
          ['Engineering challenge', challenge],
        ].map(([title, content]) => (
          <section key={title}>
            <h3>{title}</h3>
            <p>{content}</p>
          </section>
        ))}
      </div>
      <h3>Technical implementation</h3>
      <Diagram nodes={nodes} />
      <h3>Features</h3>
      <ul>
        {p.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
      <div className="between">
        <button className="text" onClick={() => open('project', PROJECTS[(i + 7) % 8])}>
          <ArrowLeft /> Previous project
        </button>
        <button className="text" onClick={() => open('project', PROJECTS[(i + 1) % 8])}>
          Next project <ArrowRight />
        </button>
      </div>
    </article>
  )
}
