import { useState, useMemo } from 'react'
import { Minus, Plus } from 'lucide-react'
import { layers, related, connections } from '../../data/layers'
import { SectionHead, num } from '../common/UI'
import Viewport from '../three/Viewport'

export default function Stack({ open }) {
  const [name, set] = useState('React')
  const [zoom, scale] = useState(1)
  const [flat, change] = useState(false)
  const [interactive, enable] = useState(false)
  const projects = related(name)
  const linked = useMemo(() => connections(name), [name])
  const role = layers.find(([, group]) => group[name])[1][name]
  const controls = (
    <div className="layer-list">
      {layers.map(([label, group], i) => (
        <div key={label}>
          <span className="mono">
            {num(i + 1)} / {label}
          </span>
          <div>
            {Object.keys(group).map((tech) => (
              <button
                key={tech}
                data-linked={linked.includes(tech)}
                aria-pressed={name === tech}
                onClick={() => set(tech)}
              >
                {tech}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
  return (
    <section
      id="stack"
      className="stack"
      data-component="Stack"
      data-note="A single technology selection drives the 3D nodes, keyboard controls and documented project links."
    >
      <div className="wrap section">
        <SectionHead number="03" label="Engineering map">
          Inside the stack
        </SectionHead>
        <div className="stack-content">
          <div>
            <div className="map-space">
              {flat ? (
                controls
              ) : (
                <Viewport
                  type="map"
                  onAvailability={enable}
                  reserveSpace={interactive}
                  selected={name}
                  linked={linked}
                  select={set}
                  zoom={zoom}
                  fallback={controls}
                />
              )}
            </div>
            {(interactive || flat) && (
              <div className="between map-controls">
                <button className="text" onClick={() => change(!flat)}>
                  {flat ? 'Show 3D map' : 'Use 2D list'}
                </button>
                {!flat && (
                  <div>
                    <button
                      className="text"
                      onClick={() => {
                        scale(1)
                        set('React')
                      }}
                    >
                      Reset view
                    </button>{' '}
                    <button
                      aria-label="Zoom out"
                      className="icon"
                      disabled={zoom <= 0.85}
                      onClick={() => scale((z) => Math.max(0.85, z - 0.1))}
                    >
                      <Minus />
                    </button>
                    <button
                      aria-label={'Reset zoom ' + Math.round(zoom * 100) + '%'}
                      className="mono"
                      onClick={() => scale(1)}
                    >
                      {Math.round(zoom * 100)}%
                    </button>
                    <button
                      aria-label="Zoom in"
                      className="icon"
                      disabled={zoom >= 1.35}
                      onClick={() => scale((z) => Math.min(1.35, z + 0.1))}
                    >
                      <Plus />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
          <div className="map-info">
            <label className="eyebrow" htmlFor="technology">
              Select a technology
            </label>
            <select id="technology" value={name} onChange={(e) => set(e.target.value)}>
              {layers.map(([label, group]) => (
                <optgroup label={label} key={label}>
                  {Object.keys(group).map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </optgroup>
              ))}
            </select>
            <div aria-live="polite">
              <p>{role}</p>
              {linked.length > 0 && <p className="connections">Used with {linked.join(' · ')}</p>}
              <span className="mono">Related work</span>
              <div className="related">
                {projects.map((p) => (
                  <button key={p.id} onClick={() => open('project', p)}>
                    {p.shortTitle} ↗
                  </button>
                ))}
                {!projects.length && (
                  <p>
                    {name === 'GSAP'
                      ? 'This portfolio'
                      : 'Part of my toolkit. No specific project is listed for this technology.'}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
