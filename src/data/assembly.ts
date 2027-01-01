// The SVG and extruded solids share a 69 × 42 drawing. Gaps separate the joints.
type Point = readonly [number, number]
export interface Piece {
  label: string
  tech: string
  note: string
  outline: Point[]
  offset: [number, number, number]
  finish: 'ceramic' | 'graphite' | 'aluminium'
}
export const pieces: Piece[] = [
  {
    label: 'Frontend',
    tech: 'React',
    note: 'Students move between steps of the Scholar Motive application without losing a draft.',
    outline: [
      [0, 0],
      [10, 0],
      [10, 31.6],
      [0, 31.6],
    ],
    offset: [-8, -4, 10],
    finish: 'ceramic',
  },
  {
    label: 'Backend',
    tech: 'Node.js',
    note: 'The restaurant order workflow turns a counter order into a live kitchen ticket.',
    outline: [
      [0, 32],
      [26, 32],
      [26, 42],
      [0, 42],
    ],
    offset: [-4, 6, -9],
    finish: 'aluminium',
  },
  {
    label: 'Database',
    tech: 'SQLite',
    note: 'The clinic keeps visits and invoices on the same computer so billing can continue offline.',
    outline: [
      [29, 0],
      [39, 0],
      [39, 42],
      [29, 42],
    ],
    offset: [0, 0, 16],
    finish: 'graphite',
  },
  {
    label: 'APIs',
    tech: 'REST APIs',
    note: 'The service directory sends search filters to Express and returns matching providers.',
    outline: [
      [39.4, 17.9],
      [55, 0],
      [68, 0],
      [49, 20.8],
      [39.4, 20.8],
    ],
    offset: [9, -6, -6],
    finish: 'aluminium',
  },
  {
    label: 'Deployment',
    tech: 'Vercel',
    note: 'A push to the production branch starts a new build of this portfolio on Vercel.',
    outline: [
      [39.4, 21.2],
      [49, 21.2],
      [69, 42],
      [55, 42],
      [39.4, 24],
    ],
    offset: [8, 5, 9],
    finish: 'ceramic',
  },
]
export const pathFor = (piece: Piece): string =>
  'M' + piece.outline.map((p) => p.join(' ')).join('L') + 'Z'
export function separation(progress: number): number {
  // Hold the assembled mark at either end of the section.
  const t = Math.min(1, Math.max(0, (0.38 - Math.abs(0.5 - progress)) / 0.32))
  return t * t * (3 - 2 * t)
}
