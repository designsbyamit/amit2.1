// Information architecture: what sits under each main-nav item, in one place.
import { caseStudies } from './work'

/** Page names that were renamed. Change here and the nav, headers and page titles follow. */
export const NAMES = {
  leadership: 'Journey',
  diary: 'Reflections',
} as const

/** The five major works, in order. Each opens its short story, then the detailed case study. */
export const bigFiveIds = ['sap-agentic', 'engaze', 'dnetworx', 'sap-search', 'airline-app']
export const bigFive = bigFiveIds.map(id => caseStudies.find(c => c.id === id)).filter((c): c is NonNullable<typeof c> => !!c)

/** Works page groups: the selected work in display order, then the case studies shared by access code. */
export const pillars: { name: string; ids: string[] }[] = [
  { name: 'Selected work', ids: ['sap-agentic', 'engaze', 'dnetworx'] },
]
export const previousWorkIds = ['sap-search', 'sap-signin', 'sap-collections', 'airline-app', 'sap-compositional']

/** Works dropdown and Works page: all six case studies, in the site display order, numbered 01 to 06. */
export const menuWorks = caseStudies

/** The selected work shown in the menus: the same three, in the same order, as the home page and Works. */
export const selectedWorks = pillars[0].ids.map(id => caseStudies.find(c => c.id === id)).filter((c): c is NonNullable<typeof c> => !!c)

/** Inside the Kiln: ideas still being explored. Shown as cards, never as half-finished pages. */
export const labs = [
  { id: 'compositional', title: 'Compositional Design', text: 'How AI composes experiences closest to what the user intends, from a design language an organisation defines, and stays inspectable.' },
  { id: 'maturity', title: 'AI Design Maturity Model', text: 'How design organisations move from trying AI to building it into the way they work.' },
  { id: 'shape', title: 'The Designer’s Role, Reshaped', text: 'What shifts in a designer’s skills and craft as AI takes on more of the making.' },
] as const

import type { MarkName } from '../components/marks/Marks'
import type { FieldTone } from '../components/ds/MediaFrame'

/** A page listed in a main-nav menu. The first three show a cover; the rest are listed on the right. */
export interface MenuItem { label: string; to: string; kind: string; mark?: MarkName; tone?: FieldTone; soon?: boolean; note?: string; href?: string }

/** Learn: the page for designers who are growing. Each place also sits in its Resources group. */
export const growItems: MenuItem[] = [
  { label: 'Learn', to: '/learn', kind: 'Overview', mark: 'grow', tone: 'cobalt' },
  { label: 'Mentoring', to: '/mentoring', kind: 'Mentoring', mark: 'mentor', tone: 'cobalt' },
  { label: 'Practice Challenges', to: '/learn/practice', kind: 'Toolkit', mark: 'toolkit', tone: 'teal' },
  { label: 'Portfolio Guide', to: '/learn/portfolio', kind: 'Guide', mark: 'portfolio', tone: 'plum' },
  { label: 'Library', to: '/learn/library', kind: 'Articles', mark: 'notes', tone: 'cobalt' },
  { label: 'AlphaVector', to: '', href: 'https://alphavector.designsbyamit.com/', kind: 'Find your direction', mark: 'wingspan', tone: 'graphite' },
]

/** Resources: five groups on one page. The menu shows the first three; the page lists all five. */
export const resourceItems: MenuItem[] = [
  { label: 'Frameworks', to: '/resources#frameworks', kind: 'AI-Native, Agent-Agent, Dual Fluency', mark: 'compositional', tone: 'teal' },
  { label: 'Playbooks', to: '/resources#playbooks', kind: 'Handbooks and worksheets', mark: 'toolkit', tone: 'graphite' },
  { label: 'Writings', to: '/resources#writings', kind: 'Library and Reflections', mark: 'notes', tone: 'cobalt' },
  { label: 'Mentoring', to: '/resources#mentoring', kind: 'Mentoring', mark: 'mentor', tone: 'cobalt' },
  { label: 'AlphaVector', to: '/resources#alphavector', kind: 'Find your direction', mark: 'wingspan', tone: 'graphite' },
]

/** Pages in the Leaders Kit, under Leadership. */
export const kitItems: MenuItem[] = [
  { label: 'Leading Design', to: '/resources/leading-design', kind: 'Guide', mark: 'toolkit', tone: 'plum' },
  { label: 'Hiring Guide', to: '/resources/hiring-experience', kind: 'Guide', mark: 'experience', tone: 'teal' },
  { label: 'How I Hire', to: '/resources/hiring', kind: 'Playbook', mark: 'experience', tone: 'graphite' },
  { label: 'Reading List', to: '/leadership/kit#reading-list', kind: 'Reading list', mark: 'notes', tone: 'cobalt' },
]

export const leadershipItems: MenuItem[] = [
  { label: NAMES.leadership, to: '/leadership', kind: 'Career', mark: 'lead', tone: 'cobalt' },
  { label: 'Experience', to: '/leadership/stories', kind: 'Stories', mark: 'experience', tone: 'teal' },
  { label: 'Collective', to: '/community', kind: 'Community', mark: 'community', tone: 'plum' },
  { label: 'Leaders Kit', to: '/leadership/kit', kind: 'Guides', mark: 'toolkit', tone: 'plum' },
]
