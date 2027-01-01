import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import {
  CERTS,
  FEATURED_AI_CERT,
  FEATURED_AI_ESSENTIALS,
  GOOGLE_AI_COURSES,
  GOOGLE_AI_ESSENTIALS_COURSES,
} from '../../data/certificates'
import { SectionHead, num } from '../common/UI'
export const mainCerts = [FEATURED_AI_CERT, FEATURED_AI_ESSENTIALS, ...CERTS]
export const certificates = [...mainCerts, ...GOOGLE_AI_COURSES, ...GOOGLE_AI_ESSENTIALS_COURSES]
const groups = {
  Highlights: mainCerts,
  'AI Professional': GOOGLE_AI_COURSES,
  'AI Essentials': GOOGLE_AI_ESSENTIALS_COURSES,
  Technical: CERTS.filter((c) => c.category === 'tech'),
  Leadership: CERTS.filter((c) => c.category === 'leadership'),
}
export default function CertificatesSection({ open }) {
  const [filter, set] = useState('Highlights')
  const [selected, preview] = useState(null)
  const active = selected || groups[filter][0]
  return (
    <section className="wrap section credentials" id="certificates">
      <SectionHead label={certificates.length + ' certificates'}>Credentials</SectionHead>
      <div className="tabs">
        {Object.keys(groups).map((f) => (
          <button
            key={f}
            onClick={() => {
              preview(null)
              set(f)
            }}
            aria-pressed={filter === f}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="collection">
        <button
          className="cert-proof"
          onClick={() => open('cert', active)}
          aria-label={'View ' + active.title}
        >
          <img
            key={active.id}
            loading="lazy"
            width="720"
            height="540"
            alt=""
            src={'/certificates/' + active.image}
          />
        </button>
        <div className="cert-list">
          {groups[filter].map((c) => (
            <button
              key={c.id}
              data-current={active === c}
              onFocus={() => preview(c)}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') preview(c)
              }}
              onClick={() => open('cert', c)}
            >
              <img
                loading="lazy"
                width="128"
                height="96"
                src={'/images/thumbs/' + c.image.replace('.jpg', '.webp')}
                alt=""
              />
              <span>
                <small className="mono">
                  {c.year} / {c.courseCount ? num(c.courseCount) + ' courses' : c.categoryLabel}
                </small>
                <b>{c.title}</b>
                <small>{c.issuer}</small>
              </span>
              <ArrowUpRight />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
