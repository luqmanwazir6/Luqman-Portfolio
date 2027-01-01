import { useState, useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight, Minus, Plus, Maximize2, Minimize2 } from 'lucide-react'
import { certificates } from '../sections/CertificatesSection'
import { External, num } from '../common/UI'

export default function CertificateModal({ cert }) {
  const [i, set] = useState(certificates.indexOf(cert))
  const [zoom, scale] = useState(1)
  const [full, toggle] = useState(false)
  const [error, fail] = useState(null)
  const area = useRef(null)
  const count = certificates.length
  const c = certificates[i]
  useEffect(() => {
    const key = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      if (e.key === 'ArrowRight') set((n) => (n + 1) % count)
      if (e.key === 'ArrowLeft') set((n) => (n + count - 1) % count)
      if (e.key === '+') scale((z) => Math.min(3, z + 0.5))
      if (e.key === '-') scale((z) => Math.max(1, z - 0.5))
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [count])
  useEffect(() => {
    scale(1)
    area.current.scrollTo(0, 0)
  }, [i])
  return (
    <div className={'viewer ' + (full ? 'full' : '')}>
      <div className="viewer-controls">
        <button
          className="icon"
          aria-label="Previous certificate"
          onClick={() => set((i + count - 1) % count)}
        >
          <ArrowLeft />
        </button>
        <span className="mono">
          {num(i + 1)} / {count}
        </span>
        <button className="icon" aria-label="Next certificate" onClick={() => set((i + 1) % count)}>
          <ArrowRight />
        </button>
        <button
          className="icon"
          aria-label="Zoom out"
          disabled={zoom === 1}
          onClick={() => scale(zoom - 0.5)}
        >
          <Minus />
        </button>
        <button className="mono" aria-label={'Reset zoom ' + zoom * 100 + '%'} onClick={() => scale(1)}>
          {zoom * 100}%
        </button>
        <button
          className="icon"
          aria-label="Zoom in"
          disabled={zoom === 3}
          onClick={() => scale(zoom + 0.5)}
        >
          <Plus />
        </button>
        <button
          className="icon"
          aria-label="Fullscreen preview"
          aria-pressed={full}
          onClick={() => toggle(!full)}
        >
          {full ? <Minimize2 /> : <Maximize2 />}
        </button>
      </div>
      <div className="scan" tabIndex={0} ref={area}>
        {error === c.image ? (
          <p role="alert" className="pad">
            This scan could not load.{' '}
            <button className="text" onClick={() => fail(null)}>
              Try again
            </button>
          </p>
        ) : (
          <img
            key={c.image}
            onError={() => fail(c.image)}
            onLoad={(e) => e.target.classList.add('loaded')}
            style={{ width: zoom * 100 + '%', height: zoom * 100 + '%' }}
            src={'/certificates/' + c.image}
            alt={c.title + ' issued by ' + c.issuer}
          />
        )}
      </div>
      <div className="pad" aria-live="polite">
        <h2>{c.title}</h2>
        <p>
          {c.issuer} · {c.completed || c.duration || c.year}
        </p>
        {c.credentialNo && <p>{c.credentialNo}</p>}
        <p>{c.description}</p>
        {c.verifyUrl && (
          <External className="btn primary" href={c.verifyUrl}>
            Verify credential
          </External>
        )}
      </div>
    </div>
  )
}
