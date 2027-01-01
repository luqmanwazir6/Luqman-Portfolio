import { useRef, useState, useEffect } from 'react'
import { ArrowDown, Globe2, MapPin } from 'lucide-react'
import { usePortrait } from '../../motion'

const time = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Karachi',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: true,
})
export function LocalTime() {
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

function WorkLink() {
  return (
    <a href="#work" className="seal magnet" aria-label="Explore work">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <path id="circle" d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1 -90 0" />
        </defs>
        <text id="work-arc">
          <textPath
            href="#circle"
            startOffset="6%"
            textLength="106"
            lengthAdjust="spacingAndGlyphs"
          >
            EXPLORE WORK
          </textPath>
        </text>
        <use href="#work-arc" transform="rotate(180 60 60)" />
        <path d="M10 54 Q11 60 16 60 Q11 60 10 66 Q9 60 4 60 Q9 60 10 54Z M110 54 Q111 60 116 60 Q111 60 110 66 Q109 60 104 60 Q109 60 110 54Z" />
      </svg>
      <ArrowDown />
    </a>
  )
}
export default function HeroSection() {
  const area = useRef(null)
  usePortrait(area)
  return (
    <section className="hero" id="home" ref={area}>
      <img
        className="silk"
        alt=""
        fetchpriority="high"
        src="/images/voile-1672.webp"
        srcSet="/images/voile-960.webp 960w, /images/voile-1672.webp 1672w"
        sizes="100vw"
        width="1672"
        height="941"
      />
      <div className="spotlight" aria-hidden="true" />
      <h1 aria-label="Luqman Khan">
        <svg viewBox="0 0 1300 227" aria-hidden="true" preserveAspectRatio="none">
          <text x="-6" y="209" textLength="1307" lengthAdjust="spacingAndGlyphs">
            {Array.from('LUQMAN KHAN').map((letter, i) => (
              <tspan key={i}>{letter}</tspan>
            ))}
          </text>
        </svg>
      </h1>
      <div className="portrait">
        <img
          width="780"
          height="1036"
          fetchpriority="high"
          srcSet="/images/luqman-small.webp 538w, /images/luqman.webp 780w"
          sizes="(max-width: 760px) 115vw, 42vw"
          src="/images/luqman.webp"
          alt="Luqman Khan in a black sweater"
        />
      </div>
      <div className="hero-base wrap">
        <div className="role">
          Full-Stack
          <br />
          <em>Developer</em>
          <span>
            <MapPin size={16} />
            Karachi, Pakistan
          </span>
        </div>
        <WorkLink />
      </div>
    </section>
  )
}
