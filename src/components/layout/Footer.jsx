import { ArrowUp } from 'lucide-react'
import { Monogram } from '../common/UI'
export default function Footer({ open }) {
  return (
    <footer className="wrap">
      <a href="#home" aria-label="Muhammad Luqman home">
        <Monogram />
      </a>
      <small>© {new Date().getFullYear()} Muhammad Luqman</small>
      <button onClick={() => open('resume')} className="text">
        Resume
      </button>
      <a className="text" href="#home">
        Back to top <ArrowUp size={18} />
      </a>
    </footer>
  )
}
