import { Mail, MessageCircle } from 'lucide-react'
import {
  GithubIcon,
  LinkedinIcon,
  FiverrIcon,
  YoutubeIcon,
} from '../components/common/BrandIcons.jsx'

export const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    value: 'luqmanwazir6',
    href: 'https://github.com/luqmanwazir6',
    icon: GithubIcon,
  },
  {
    label: 'LinkedIn',
    value: 'luqmanwazir06',
    href: 'https://www.linkedin.com/in/luqmanwazir06',
    icon: LinkedinIcon,
  },
  {
    label: 'Fiverr',
    value: 'luqmanwazir06',
    href: 'https://www.fiverr.com/luqmanwazir06',
    icon: FiverrIcon,
  },
  {
    label: 'Email',
    value: 'luqmandevelper@gmail.com',
    href: 'mailto:luqmandevelper@gmail.com',
    icon: Mail,
  },
  {
    label: 'WhatsApp',
    value: '+92 336 3100606',
    href: 'https://wa.me/923363100606',
    icon: MessageCircle,
  },
  {
    label: 'YouTube',
    value: '@luqmanwazir06',
    href: 'https://www.youtube.com/@luqmanwazir06',
    icon: YoutubeIcon,
  },
]

export const OFFICIAL_SOCIAL_LINKS = SOCIAL_LINKS
