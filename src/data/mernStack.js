import {
  ReactIcon,
  NextjsIcon,
  TypeScriptIcon,
  JavaScriptIcon,
  NodejsIcon,
  ExpressIcon,
  MongoIcon,
  PostgresIcon,
  ReduxIcon,
  DockerIcon,
} from '../components/common/BrandIcons.jsx'

export const MERN_PILLARS = [
  {
    step: '01',
    layer: 'Database Layer',
    name: 'MongoDB',
    icon: MongoIcon,
    brandColor: '#2196F3',
    glowColor: 'rgba(33, 150, 243, 0.24)',
    title: 'NoSQL Database & Modeling',
    description:
      'Document-oriented database with structured schemas, Mongoose ODM, aggregation pipelines, and MongoDB Atlas cloud deployment.',
    skills: ['Mongoose ODM', 'Aggregations', 'Schema Design', 'Atlas Cloud', 'Indexing'],
  },
  {
    step: '02',
    layer: 'API Layer',
    name: 'Express.js',
    icon: ExpressIcon,
    brandColor: '#0D47A1',
    glowColor: 'rgba(13, 71, 161, 0.26)',
    title: 'RESTful API Architecture',
    description:
      'Minimalist server framework powering clean REST APIs, middleware pipelines, JWT authentication, and structured error handling.',
    skills: ['REST Routing', 'JWT & bcrypt', 'Middleware', 'CORS & Security', 'Validation'],
  },
  {
    step: '03',
    layer: 'Interface Layer',
    name: 'React.js',
    icon: ReactIcon,
    brandColor: '#2196F3',
    glowColor: 'rgba(33, 150, 243, 0.24)',
    title: 'Interactive User Interfaces',
    description:
      'Component-driven single-page applications with React hooks, state architecture, responsive layouts, and fluid motion.',
    skills: ['Hooks & Context', 'Component Systems', 'GSAP Motion', 'Tailwind CSS', 'SPA Routing'],
  },
  {
    step: '04',
    layer: 'Server Runtime',
    name: 'Node.js',
    icon: NodejsIcon,
    brandColor: '#0D47A1',
    glowColor: 'rgba(13, 71, 161, 0.26)',
    title: 'Asynchronous Server Runtime',
    description:
      'Event-driven non-blocking I/O runtime executing backend business logic, file streams, REST services, and API integrations.',
    skills: ['Async / Streams', 'NPM Ecosystem', 'Env Config', 'Modular Services', 'API Integration'],
  },
]

export const TECH_CATEGORIES = [
  { id: 'all', label: 'All Stack' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Databases' },
  { id: 'tooling', label: 'Tooling' },
]

export const TECH_GRID_ITEMS = [
  { name: 'React', category: 'frontend', role: 'UI Library', icon: ReactIcon, glowColor: 'rgba(33, 150, 243, 0.26)' },
  { name: 'Next.js', category: 'frontend', role: 'React Framework', icon: NextjsIcon, glowColor: 'rgba(13, 71, 161, 0.26)' },
  { name: 'TypeScript', category: 'frontend', role: 'Typed JS', icon: TypeScriptIcon, glowColor: 'rgba(33, 150, 243, 0.26)' },
  { name: 'JavaScript', category: 'frontend', role: 'ES6+ Core', icon: JavaScriptIcon, glowColor: 'rgba(144, 202, 249, 0.34)' },
  { name: 'Redux', category: 'frontend', role: 'State Mgmt', icon: ReduxIcon, glowColor: 'rgba(144, 202, 249, 0.3)' },
  { name: 'Node.js', category: 'backend', role: 'JS Runtime', icon: NodejsIcon, glowColor: 'rgba(33, 150, 243, 0.26)' },
  { name: 'Express', category: 'backend', role: 'REST APIs', icon: ExpressIcon, glowColor: 'rgba(13, 71, 161, 0.26)' },
  { name: 'MongoDB', category: 'database', role: 'NoSQL DB', icon: MongoIcon, glowColor: 'rgba(33, 150, 243, 0.26)' },
  { name: 'PostgreSQL', category: 'database', role: 'SQL DB', icon: PostgresIcon, glowColor: 'rgba(13, 71, 161, 0.26)' },
  { name: 'Docker', category: 'tooling', role: 'Containers', icon: DockerIcon, glowColor: 'rgba(33, 150, 243, 0.26)' },
]
