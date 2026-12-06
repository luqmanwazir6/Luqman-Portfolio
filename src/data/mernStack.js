import {
  ReactIcon,
  NextjsIcon,
  TypeScriptIcon,
  JavaScriptIcon,
  NodejsIcon,
  ExpressIcon,
  MongoIcon,
  PostgresIcon,
  TailwindIcon,
  ReduxIcon,
  GitIcon,
  DockerIcon,
} from '../components/common/BrandIcons.jsx'

export const MERN_PILLARS = [
  {
    name: 'MongoDB',
    icon: MongoIcon,
    brandColor: '#2196F3',
    glowColor: 'rgba(33, 150, 243, 0.25)',
    title: 'NoSQL Database & Modeling',
    description:
      'Document-oriented database with structured schemas, Mongoose ODM, aggregation pipelines, and MongoDB Atlas cloud deployment.',
    skills: ['Mongoose ODM', 'Aggregations', 'Schema Design', 'Atlas Cloud', 'Indexing'],
  },
  {
    name: 'Express.js',
    icon: ExpressIcon,
    brandColor: '#0D47A1',
    glowColor: 'rgba(13, 71, 161, 0.28)',
    title: 'RESTful API Architecture',
    description:
      'Minimalist server framework powering clean REST APIs, middleware pipelines, JWT authentication, and structured error handling.',
    skills: ['REST Routing', 'JWT & bcrypt', 'Middleware', 'CORS & Security', 'Validation'],
  },
  {
    name: 'React.js',
    icon: ReactIcon,
    brandColor: '#2196F3',
    glowColor: 'rgba(33, 150, 243, 0.25)',
    title: 'Interactive User Interfaces',
    description:
      'Component-driven single-page applications with React hooks, state architecture, responsive layouts, and fluid motion.',
    skills: ['Hooks & Context', 'Component Systems', 'GSAP Motion', 'Tailwind CSS', 'SPA Routing'],
  },
  {
    name: 'Node.js',
    icon: NodejsIcon,
    brandColor: '#0D47A1',
    glowColor: 'rgba(13, 71, 161, 0.28)',
    title: 'Asynchronous Server Runtime',
    description:
      'Event-driven non-blocking I/O runtime executing backend business logic, file streams, REST services, and API integrations.',
    skills: ['Async / Streams', 'NPM Ecosystem', 'Env Config', 'Modular Services', 'API Integration'],
  },
]

export const TECH_GRID_ITEMS = [
  { name: 'React', icon: ReactIcon, glowColor: 'rgba(33, 150, 243, 0.28)' },
  { name: 'Next.js', icon: NextjsIcon, glowColor: 'rgba(13, 71, 161, 0.28)' },
  { name: 'TypeScript', icon: TypeScriptIcon, glowColor: 'rgba(33, 150, 243, 0.28)' },
  { name: 'JavaScript', icon: JavaScriptIcon, glowColor: 'rgba(144, 202, 249, 0.35)' },
  { name: 'Node.js', icon: NodejsIcon, glowColor: 'rgba(33, 150, 243, 0.28)' },
  { name: 'Express', icon: ExpressIcon, glowColor: 'rgba(13, 71, 161, 0.28)' },
  { name: 'MongoDB', icon: MongoIcon, glowColor: 'rgba(33, 150, 243, 0.28)' },
  { name: 'PostgreSQL', icon: PostgresIcon, glowColor: 'rgba(13, 71, 161, 0.28)' },
  { name: 'Tailwind CSS', icon: TailwindIcon, glowColor: 'rgba(33, 150, 243, 0.28)' },
  { name: 'Redux', icon: ReduxIcon, glowColor: 'rgba(144, 202, 249, 0.32)' },
  { name: 'Git', icon: GitIcon, glowColor: 'rgba(33, 150, 243, 0.28)' },
  { name: 'Docker', icon: DockerIcon, glowColor: 'rgba(33, 150, 243, 0.28)' },
]
