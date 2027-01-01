import { CV_FILENAME } from '../../utils/cv'
import { LocalTime } from '../sections/HeroSection'
import { ArrowUp } from 'lucide-react'
import { Monogram } from '../common/UI'
export default function Footer({ open }) {
  return (
    <div className="closing">
      <footer className="wrap">
        <a href="#home" aria-label="Luqman Khan home">
          <Monogram />
        </a>
        <small>© {new Date().getFullYear()} Luqman Khan</small>
        <LocalTime />
        <a className="text" href="/cv.pdf" download={CV_FILENAME}>
          Download CV
        </a>
        <button onClick={() => open('resume')} className="text">
          Resume
        </button>
        <a className="text" href="#home">
          Back to top <ArrowUp size={18} />
        </a>
      </footer>
    </div>
  )
}
