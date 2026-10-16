import { Mail, MessageCircle } from 'lucide-react'
import {
  GithubIcon,
  LinkedinIcon,
  InstagramIcon,
  XTwitterIcon,
} from '../components/common/BrandIcons.jsx'

export const SOCIAL_LINKS = [
  { label: 'GitHub', value: 'luqmanwazir6', href: 'https://github.com/luqmanwazir6', icon: GithubIcon },
  { label: 'LinkedIn', value: 'luqmankhan6', href: 'https://www.linkedin.com/in/luqmankhan6', icon: LinkedinIcon },
  { label: 'WhatsApp', value: '+92 345 0541641', href: 'https://wa.me/923450541641', icon: MessageCircle },
  { label: 'Instagram', value: '@luqmanwazir.69', href: 'https://www.instagram.com/luqmanwazir.69', icon: InstagramIcon },
  { label: 'X (Twitter)', value: '@luqmanwazir.69', href: 'https://x.com/luqmanwazir.69', icon: XTwitterIcon },
  { label: 'Email', value: 'luqmandevelper@gmail.com', href: 'mailto:luqmandevelper@gmail.com', icon: Mail },
]
