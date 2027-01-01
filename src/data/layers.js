import { PROJECTS } from './projects.js'
export const layers = [
  [
    'Frontend',
    {
      React: 'Renders forms, dashboards and desktop interfaces from reusable components.',
      'Next.js': 'Organizes React routes, server rendering and data loading.',
      JavaScript: 'Handles browser events, validation and asynchronous requests.',
      TypeScript: 'Checks component props, API models and shared types before release.',
      'Tailwind CSS': 'Applies responsive layout and typography with utility classes.',
      Redux: 'Coordinates state shared across screens and components.',
    },
  ],
  [
    'Backend',
    {
      'Node.js': 'Runs server workflows, from directory searches to kitchen orders.',
      Express: 'Routes directory requests to the right server handler and validates inputs.',
    },
  ],
  ['APIs', { 'REST APIs': 'Expose provider listings and search filters through HTTP endpoints.' }],
  [
    'Databases',
    {
      MongoDB: 'Stores document records such as application details and provider listings.',
      PostgreSQL: 'Models relational data with constraints and SQL queries.',
      SQLite: 'Keeps patient records and orders in a local database.',
      'Prisma ORM': 'Connects typed application queries to database models.',
    },
  ],
  [
    'Desktop',
    {
      Electron: 'Packages a React workspace as a desktop application with access to local storage.',
    },
  ],
  ['Infrastructure', { Docker: 'Packages applications and their dependencies in containers.' }],
  ['Deployment', { Vercel: 'Hosts these web interfaces and their public demo URLs.' }],
  [
    'Development tools',
    {
      Git: 'Tracks code changes and integrates branches.',
      GitHub: 'Hosts versioned project source and collaboration history.',

      Postman: 'Exercises API requests, responses and validation.',

      GSAP: 'Coordinates timelines, typography and scroll effects on this portfolio.',
    },
  ],
]
export function related(name) {
  return PROJECTS.filter(
    (p) =>
      p.tech.includes(name) ||
      p.additionalTech?.includes(name) ||
      (name === 'Vercel' && p.demo?.includes('.vercel.app')) ||
      (['Git', 'GitHub'].includes(name) && p.github),
  )
}

export function connections(selected) {
  const projects = related(selected)
  return layers.flatMap(([, group]) =>
    group[selected]
      ? []
      : Object.keys(group).filter((tech) =>
          related(tech).some((project) => projects.includes(project)),
        ),
  )
}
