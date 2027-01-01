import { useState, useSyncExternalStore } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { layers, related, connections } from '../../data/layers'
import { SectionHead } from '../common/UI'

const narrow = matchMedia('(max-width:800px)')
const subscribe = (listen) => {
  narrow.addEventListener('change', listen)
  return () => narrow.removeEventListener('change', listen)
}
export default function Stack({ open }) {
  const [name, set] = useState('React')
  const inline = useSyncExternalStore(subscribe, () => narrow.matches)
  const projects = related(name)
  const linked = connections(name)
  const role = layers.find(([, group]) => group[name])[1][name]
  const info = (
    <div className="skill-detail" id="skill-detail" aria-live="polite">
      <h3 key={name}>{name}</h3>
      <p>{role}</p>
      {linked.length > 0 && <small>Used with {linked.join(', ')}</small>}
      {projects.length > 0 && (
        <div className="related">
          <strong>In my projects</strong>
          {projects.map((p) => (
            <button key={p.id} onClick={() => open('project', p)}>
              {p.shortTitle}
              <ArrowUpRight size={16} />
            </button>
          ))}
        </div>
      )}
    </div>
  )
  return (
    <section id="stack" className="stack section">
      <div className="wrap">
        <SectionHead label="Technical skills">
          My <em>toolkit</em>
        </SectionHead>
        <div className="toolkit">
          <div className="layer-list">
            {layers.map(([label, group]) => (
              <div className="skill-group" key={label}>
                <h3>{label}</h3>
                <div>
                  {Object.keys(group).map((tech) => (
                    <button
                      key={tech}
                      onClick={(event) => {
                        const row = event.currentTarget
                        set(tech)
                        if (inline)
                          requestAnimationFrame(() =>
                            row.closest('.skill-group').scrollIntoView({ block: 'nearest' }),
                          )
                      }}
                      aria-pressed={name === tech}
                      aria-controls="skill-detail"
                    >
                      {tech}
                    </button>
                  ))}
                </div>
                {inline && group[name] && info}
              </div>
            ))}
          </div>
          {!inline && info}
        </div>
      </div>
    </section>
  )
}
