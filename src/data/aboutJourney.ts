/**
 * The career journey on About, and the one-line scope of the current role. Read by the About page, the home hero and the
 * build-time text snapshot (tools/seo/build.ts), so the words match everywhere.
 *
 * "changed" is what changed under Amit in each organisation. Only facts already given by Amit and shown elsewhere on the
 * site go here (career.ts, the Design Hub page, the Network Management case). Add a line only when it is confirmed.
 */

/** Amit's words, 7 Dec 2026. */
export const SCOPE = 'Driving Forward Deployed Design initiatives in SAP’s central design team, advancing accelerated AI innovation with customers.'

/** Each stop has three slots for links: work, articles and reflections. An empty slot shows nothing. */
export type Slot = { label: string; to: string; external?: boolean }[]
export type Links = { work?: Slot; articles?: Slot; reflections?: Slot }

export type Stop = {
  when: string
  phase: string
  role: string
  org: string
  intro: string
  points: string[]
  /** What changed under him there: team, practice and business results. */
  changed?: string[]
  now?: boolean
  links?: Links
}

/** Oldest first; the page lists them newest first. */
export const stops: Stop[] = [
  { when: '2011 - 2014', phase: 'Early practice', role: 'Senior UX Designer', org: 'Infosys', intro: 'Building my foundations in UX across 20+ client engagements.',
    points: ['Ran the UX cycle end to end: interfaces, research and artefacts.', 'Learned interaction design on real client constraints.', 'Earned the Infosys UX Academy certification in 2012.'] },
  { when: '2014 - 2015', phase: 'Founding lead', role: 'Creative UX Lead | Founding UX Lead', org: 'Photon Interactive', intro: 'The founding UX lead, creating digital experiences for e-commerce and other industries.',
    points: ['Brought research and analytics into the work.', 'Designed an end-to-end B2B and B2C e-commerce application for a leading publishing group, from research to usability testing.', 'Mentored designers and non-designers.'],
    changed: ['Built the UX capability from the start and began a design culture in the team.'] },
  { when: '2015 - 2018', phase: 'Enterprise scale', role: 'Staff Product Designer', org: 'Hewlett Packard Enterprise', intro: 'Designing enterprise cloud experiences and strengthening design practices.',
    points: ['Led UX initiatives for the GreenLake cloud platform.', 'Contributed to the Grommet design system.', 'Anchored global user research and usability testing, with workshops for global participants.'],
    changed: ['Set up DesignOps, design hiring and local communities of practice.'] },
  { when: '2018 - 2024', phase: 'Strategic leadership', role: 'User Experience Manager', org: 'Accenture Song', intro: 'Scaling UX capabilities, leading multidisciplinary teams and shaping complex B2B and B2C experiences.',
    points: ['Led the UX practice across B2B and B2C.', 'Led teams of 6 to 30 designers, in project teams of 15 to 40.', 'Worked across experience strategy and product delivery.'],
    changed: ['Founding member of the studio’s Generative AI and Conversational AI design capabilities, and self-serve network activation rose from 39.9% to 61.3%.'],
    links: { work: [{ label: 'Engaze', to: '/craft/engaze/details' }, { label: 'Dynamic Network Manager', to: '/craft/dnetworx/details' }], articles: [{ label: 'Conversation Experience', to: '/resources/conversation-experience' }] } },
  { when: '2024 - Present', phase: 'AI-native era', role: 'Design Leader | User Experience Manager', org: 'SAP Labs', intro: 'Shaping connected enterprise experiences, exploring AI and agentic interactions, and contributing to SAP’s Suite-first direction.',
    points: [SCOPE, 'AI-powered search and agentic experiences.', 'Curating Impulse India.'],
    changed: ['SAP Design Hub India, led since February 2025: 252+ members, 14 events this year, run by volunteers who own their spaces.'],
    now: true,
    links: { work: [{ label: 'Supplier Order Confirmations', to: '/craft/sap-agentic/details' }], articles: [{ label: 'Agentic Experience Handbook', to: '/axf/', external: true }], reflections: [{ label: 'Reflections', to: '/reflections' }] } },
]
