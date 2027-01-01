import { PROJECTS } from './projects.js'
export const FEATURED = [PROJECTS[0], PROJECTS[1], PROJECTS[7]]
export const imageUrl = (name) => '/images/projects/' + name
export const stories = {
  'scholar-motive': [
    'A student applying on a phone may need to leave halfway through to find a marks sheet or fee receipt.',
    'I built the application flow, status lookup and review tools for students and administrators in Dera Ismail Khan.',
    'Save each section as a draft. After submission, give students a reference they can use with their registered phone number.',
    'A partial draft and a submitted application need different states. Reviewers also need to distinguish academic documents from proof of payment.',
    ['React forms', 'Node.js review', 'MongoDB applications'],
  ],
  milbaant: [
    'Surplus food has a deadline. A donor, an NGO and a volunteer need to agree on who is collecting it and when.',
    'I worked with the Saylani CodeStorm team on development and integration. The platform and its four dashboards were a shared team effort.',
    'Let donors post in Urdu or English, then pass a donation through acceptance, matching, collection and confirmation.',
    'Each handoff changes who can act. Pickup evidence and optional location sharing give the next person context without requiring constant tracking.',
    ['React dashboards', 'Node.js handoffs', 'MongoDB records'],
  ],
  'cabbi-world': [
    'Ordering groceries and requesting a ride have different details but share a need for clear progress updates.',
    'I’m developing the multi-service interface and its supporting backend.',
    'Group rides, food, groceries and parcels under one service selector, with separate steps for each workflow.',
    'The design has to keep each role’s live view consistent as the service model evolves. This work is in progress.',
    ['React services', 'Node.js workflows', 'MongoDB'],
  ],
  'd-linkify': [
    'A printed business card can go out of date, and typing a phone number by hand is error-prone.',
    'I developed the profile, link and QR sharing functionality as part of my Saylani work.',
    'Share a dynamic profile through a QR code or link and let visitors save it as a vCard.',
    'The printed code has to keep working after profile edits, and contact fields must transfer cleanly to a phone.',
    ['React profile', 'Node.js links', 'MongoDB profiles'],
  ],
  'health-finder': [
    'Finding a doctor, a clinic open overnight or a blood donor requires searching across very different kinds of information.',
    'I built the local healthcare directory and contact paths for clinics, doctors and blood donors.',
    'Organize listings by type and put emergency contacts and around-the-clock services within easy reach.',
    'Each type of listing needs different search criteria while keeping the interface predictable on small screens.',
    ['React directory', 'Express API', 'MongoDB listings'],
  ],
  'service-finder': [
    'Residents need a way to find and contact a local technician or home service provider without searching through unrelated recommendations.',
    'I developed category filtering, responsive search and direct contact integration.',
    'Filter a shared directory of verified providers and move from a matching result to a call.',
    'Category filters need to stay meaningful across trades, home services and medical providers.',
    ['React search', 'Express REST API', 'MongoDB providers'],
  ],
  'clinic-ehr': [
    'A lost internet connection should never stop a receptionist from opening a record or printing a bill.',
    'I built an offline desktop application for patient records, visits, prescriptions and invoices.',
    'Keep the interface and database on the clinic computer. Each visit connects a patient record to its prescription and bill.',
    'Visits must stay distinct when a patient returns. Local persistence keeps the history available without a cloud service.',
    ['React workspace', 'Electron desktop', 'Local SQLite'],
  ],
  'restaurant-pos': [
    'A dining room, takeaway counter and delivery service can send orders to the same kitchen at once.',
    'I built the ordering workflows, live kitchen display and thermal receipt flow.',
    'Capture each order once, route the ticket to the kitchen and print an itemized receipt from the same order.',
    'A quantity change needs to reach the total, kitchen queue and printed ticket consistently across ordering channels.',
    ['React till', 'Node.js queue', 'SQLite orders'],
  ],
}
export function projectStory(p) {
  const [problem, contribution, solution, challenge, nodes] = stories[p.id]
  return { problem, contribution, solution, challenge, nodes }
}
export const menu = [
  ['Chicken biryani', 420],
  ['Seekh kebab', 280],
  ['Naan', 50],
  ['Lime soda', 120],
]
export const orderTotal = (counts) => menu.reduce((sum, [, price], i) => sum + price * counts[i], 0)
