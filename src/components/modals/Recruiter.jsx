import { ArrowUpRight, Download } from 'lucide-react'
import { SITE_CONFIG as me } from '../../config/config'
import { JOURNEY } from '../../data/journey'
import { SOCIAL_LINKS } from '../../data/socialLinks'
import { FEATURED } from '../../data/stories'
import { mainCerts } from '../sections/CertificatesSection'
import { External } from '../common/UI'
import { CV_FILENAME } from '../../utils/cv'
export default function Recruiter({ open }) {
  return (
    <article className="recruiter pad">
      <h2>{me.name}</h2>
      <b>
        {me.role} · {me.location}
      </b>
      <div className="availability eyebrow">
        <span />
        {me.availabilityLabel}
      </div>
      <p>
        I build web platforms and offline desktop software and teach web development at Saylani Mass IT
        Training in Karachi. My work spans student applications, food distribution, clinic records and
        restaurant operations.
      </p>
      <p>
        <b>Core technologies</b> — React, JavaScript, TypeScript, Next.js, Node.js, Express, MongoDB,
        SQLite, Electron.
      </p>
      <div className="actions">
        <button className="btn primary" onClick={() => open('resume')}>
          Preview resume
        </button>
        <a className="btn outline" href="/cv.pdf" download={CV_FILENAME}>
          Download PDF <Download size={16} />
        </a>
      </div>
      <div className="actions">
        <a href={'mailto:' + me.email}>{me.email}</a>
        {[0, 1, 4].map((i) => (
          <External key={i} href={SOCIAL_LINKS[i].href}>
            {SOCIAL_LINKS[i].label}
          </External>
        ))}
      </div>
      <h3>Selected projects</h3>
      {FEATURED.map((p) => (
        <button key={p.id} onClick={() => open('project', p)}>
          <b>
            {p.title} <ArrowUpRight size={15} />
          </b>
          <small>{p.shortDescription}</small>
          <small className="mono">{p.tech.join(' / ')}</small>
        </button>
      ))}
      {['experience', 'education'].map((t) => (
        <section key={t}>
          <h3>{t}</h3>
          {JOURNEY.filter((j) => j.type === t).map((j) => (
            <div className="record" key={j.role}>
              <b>{j.role}</b>
              <small>
                {j.org} · {j.period}
              </small>
            </div>
          ))}
        </section>
      ))}
      <h3>Credentials</h3>
      {mainCerts.map((c) => (
        <button key={c.id} onClick={() => open('cert', c)}>
          {c.title} <ArrowUpRight size={14} />
        </button>
      ))}
    </article>
  )
}
