import { useState, useEffect, useRef } from 'react'
import { ArrowDown, ArrowDownRight, ArrowUpRight, FileText, Globe2 } from 'lucide-react'
import { SOCIAL_LINKS } from '../../data/socialLinks'
import { External } from '../common/UI'
import Viewport from '../three/Viewport'
import { usePortrait } from '../../motion'

const time = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Karachi',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: true,
})
function LocalTime() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="clock mono">
      <Globe2 size={17} />
      Karachi, Pakistan <span>/</span> <time dateTime={now.toISOString()}>{time.format(now)}</time>
    </div>
  )
}
// Keep the tick paths in two SVG strokes, independent from the two depth planes.
const ticks = Array.from({ length: 2 }, (_, major) =>
  Array.from({ length: 144 }, (_, i) => {
    if ((i % 6 === 0) !== Boolean(major)) return ''
    const a = (i * Math.PI) / 72
    const at = (r) => (Math.cos(a) * r).toFixed(1) + ' ' + (Math.sin(a) * r).toFixed(1)
    return 'M' + at(238) + 'L' + at(major ? 249 : 242)
  }).join(''),
)
function FocusRings({ dial, ready }) {
  return (
    <div className="focus" aria-hidden="true">
      <div className="disc">{ready && <Viewport type="dial" view={dial} fallback={null} />}</div>
      <svg className="scale" viewBox="-260 -260 520 520">
        <circle r="230" fill="none" stroke="currentColor" opacity=".33" strokeWidth=".6" />
        <path d={ticks[0]} stroke="currentColor" opacity=".4" strokeWidth=".6" />
        <path d={ticks[1]} stroke="currentColor" opacity=".85" />
      </svg>
      <div className="lens">
        <span />
        <span />
      </div>
    </div>
  )
}
export default function HeroSection({ open }) {
  const area = useRef(null)
  const dial = useRef({ x: 0, y: 0 })
  const [ready, activate] = useState(false)
  usePortrait(area, dial)
  useEffect(() => {
    const start = () => activate(true)
    window.addEventListener('keydown', start, { once: true })
    window.addEventListener('pointermove', start, { once: true })
    return () => {
      window.removeEventListener('keydown', start)
      window.removeEventListener('pointermove', start)
    }
  }, [])
  return (
    <section
      className="wrap hero"
      id="home"
      ref={area}
      data-component="HeroSection"
      data-note="Two copies of one WebP share a network request. A moving mask exposes the colour layer."
    >
      <div className="hero-grid grid">
        <div className="intro">
          <div className="availability eyebrow">
            <span /> Open to full-stack opportunities
          </div>
          <h1 aria-label="Muhammad Luqman">
            <span>
              <strong>Muhammad</strong>
            </span>
            <span>
              <strong>
                Luqman<i>.</i>
              </strong>
            </span>
          </h1>
          <div className="role">Full Stack Developer</div>
          <div className="statement">
            <p>I build software for the way people actually work.</p>
            <p>
              From scholarship platforms to offline clinic software, I build web and desktop applications
              for everyday problems.
            </p>
          </div>
          <div className="actions">
            <a href="#work" className="btn primary magnet">
              Explore My Work <ArrowDownRight size={19} />
            </a>
            <button className="btn outline" onClick={() => open('resume')}>
              View Resume <FileText size={17} />
            </button>
            <a href="#contact" className="text">
              Contact Me <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
        <div
          className="visual"
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') activate(true)
          }}
        >
          <FocusRings ready={ready} dial={dial} />
          <div className="portrait">
            <img
              width="780"
              height="1036"
              fetchpriority="high"
              srcSet="/images/luqman-small.webp 538w, /images/luqman.webp 780w"
              sizes="(max-width: 760px) 68vw, 40vw"
              src="/images/luqman.webp"
              alt="Muhammad Luqman in a black sweater"
            />
            <img
              width="780"
              height="1036"
              className="natural"
              srcSet="/images/luqman-small.webp 538w, /images/luqman.webp 780w"
              sizes="(max-width: 760px) 68vw, 40vw"
              src="/images/luqman.webp"
              alt=""
            />
          </div>
          <div className="caption mono" aria-hidden="true">
            Fig. 01 <span /> Behind the interface
          </div>
          <div className="register" aria-hidden="true">
            <span>+</span>
            <span>+</span>
          </div>
        </div>
      </div>
      <div className="hero-foot">
        <div className="socials">
          {SOCIAL_LINKS.slice(0, 2).map(({ label, href, icon: Icon }) => (
            <External href={href} key={label}>
              <Icon size={18} />
              {label}
            </External>
          ))}
        </div>
        <a className="scroll mono" href="#work">
          <ArrowDown size={16} /> Scroll to explore
        </a>
        <LocalTime />
      </div>
    </section>
  )
}
