import { useRef, useState, useEffect } from 'react'
import { ArrowDownRight, ArrowUpRight, ArrowDown, Globe2 } from 'lucide-react'
import { SOCIAL_LINKS } from '../../data/socialLinks'
import { External } from '../common/UI'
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

export default function HeroSection() {
  const area = useRef(null)
  usePortrait(area)
  return (
    <section
      className="hero"
      id="home"
      ref={area}
      data-component="HeroSection"
      data-note="The portrait and the gallery are separate WebP layers. GSAP moves them at different speeds without changing the shape of the face."
    >
      <div className="gallery">
        <img
          className="architecture"
          alt=""
          fetchpriority="high"
          src="/images/gallery-1672.webp"
          srcSet="/images/gallery-900.webp 900w, /images/gallery-1672.webp 1672w"
          sizes="100vw"
          width="1672"
          height="941"
        />
        <div className="sunlight" aria-hidden="true" />
        <div className="wrap hero-grid grid">
          <div className="intro">
            <div className="folio mono">
              <span /> Personal portfolio <i /> 2027
            </div>
            <h1 aria-label="Luqman Khan">
              <span>
                <strong>Luqman</strong>
              </span>
              <span>
                <strong>
                  Khan<i>.</i>
                </strong>
              </span>
            </h1>
            <div className="role">Full-Stack Developer</div>
            <p className="statement">
              I build web and desktop applications, from the first screen to the systems behind it.
            </p>
            <div className="actions">
              <a href="#work" className="btn primary magnet">
                Explore My Work <ArrowDownRight size={19} />
              </a>
              <a href="#contact" className="talk">
                Let’s Talk <ArrowUpRight size={19} />
              </a>
            </div>
          </div>
          <div className="portrait">
            <img
              width="780"
              height="1036"
              fetchpriority="high"
              srcSet="/images/luqman-small.webp 538w, /images/luqman.webp 780w"
              sizes="(max-width: 760px) 68vw, 40vw"
              src="/images/luqman.webp"
              alt="Luqman Khan in a black sweater"
            />
          </div>
        </div>
      </div>
      <div className="hero-foot wrap">
        <LocalTime />
        <a className="scroll mono" href="#work">
          <ArrowDown size={17} />
          Scroll to explore
        </a>
        <div className="socials">
          {SOCIAL_LINKS.slice(0, 2).map(({ label, href }) => (
            <External href={href} key={label}>
              {label}
            </External>
          ))}
        </div>
      </div>
    </section>
  )
}
