import { Mail, MessageCircle } from 'lucide-react'
import {
  GithubIcon,
  LinkedinIcon,
  FacebookIcon,
  InstagramIcon,
  XTwitterIcon,
  ThreadsIcon,
  YoutubeIcon,
  TiktokIcon,
  SnapchatIcon,
} from '../components/common/BrandIcons.jsx'

export const OFFICIAL_SOCIAL_LINKS = [
  {
    label: 'LinkedIn',
    value: 'luqmanwazir06',
    href: 'https://www.linkedin.com/in/luqmanwazir06/',
    icon: LinkedinIcon,
  },
  {
    label: 'GitHub',
    value: 'luqmanwazir6',
    href: 'https://github.com/luqmanwazir6',
    icon: GithubIcon,
  },
  {
    label: 'Facebook Profile',
    value: 'luqmanwazir06',
    href: 'https://www.facebook.com/luqmanwazir06',
    icon: FacebookIcon,
  },
  {
    label: 'Facebook Page',
    value: 'luqmanwazir6',
    href: 'https://www.facebook.com/luqmanwazir6',
    icon: FacebookIcon,
  },
  {
    label: 'Instagram',
    value: '@luqmanwazir06',
    href: 'https://www.instagram.com/luqmanwazir06/',
    icon: InstagramIcon,
  },
  {
    label: 'X (Twitter)',
    value: '@luqmanwazir06',
    href: 'https://x.com/luqmanwazir06',
    icon: XTwitterIcon,
  },
  {
    label: 'Threads',
    value: '@luqmanwazir06',
    href: 'https://www.threads.net/@luqmanwazir06',
    icon: ThreadsIcon,
  },
  {
    label: 'YouTube',
    value: '@luqmanwazir06',
    href: 'https://www.youtube.com/@luqmanwazir06',
    icon: YoutubeIcon,
  },
  {
    label: 'TikTok',
    value: '@luqmanwazir61',
    href: 'https://www.tiktok.com/@luqmanwazir61',
    icon: TiktokIcon,
  },
  {
    label: 'Snapchat',
    value: 'luqmanwazir06',
    href: 'https://www.snapchat.com/add/luqmanwazir06',
    icon: SnapchatIcon,
  },
]

export const SOCIAL_LINKS = [
  ...OFFICIAL_SOCIAL_LINKS,
  {
    label: 'WhatsApp',
    value: '+92 345 0541641',
    href: 'https://wa.me/923450541641',
    icon: MessageCircle,
  },
  {
    label: 'Email',
    value: 'luqmandevelper@gmail.com',
    href: 'mailto:luqmandevelper@gmail.com',
    icon: Mail,
  },
]
