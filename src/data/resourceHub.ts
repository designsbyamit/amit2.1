// The five sections of Resources, in one place: the hub cards, each section page, the menus and the breadcrumbs all read from here.
import type { MenuItem } from './ia'

export type HubItem = {
  title: string
  text: string
  /** Where it goes. Omit for a piece that is not ready: it shows as coming soon. */
  to?: string
  href?: string
  /** A wide card of its own, under the grid. */
  feature?: { label: string; cta: string }
  kind: string
  motif: 'loop' | 'phases' | 'conversation' | 'books' | 'checklist' | 'spark' | 'network' | 'mentor' | 'portfolio' | 'bridge' | 'critique' | 'canvas' | 'scale'
  tone: 'cobalt' | 'teal' | 'plum' | 'graphite'
}
export type HubGroup = { name: string; line?: string; items: HubItem[] }
export type HubSection = {
  id: 'grow' | 'frameworks' | 'playbooks' | 'ai-stack' | 'design-books'
  to: string
  name: string
  line: string
  title: string
  subtitle: string
  image: string
  imagePosition: string
  imageAlt: string
  groups: HubGroup[]
}

import type { MarkName } from '../components/marks/Marks'

/** Pictogram shown in each section page's header. */
export const SECTION_MARKS: Record<HubSection['id'], MarkName> = {
  grow: 'grow', frameworks: 'compositional', playbooks: 'toolkit', 'ai-stack': 'agentic', 'design-books': 'notes',
}

export const hubSections: HubSection[] = [
  {
    id: 'grow', to: '/resources/grow', name: 'Grow',
    line: 'For the early stage of a design career.',
    title: 'Everything that helps you grow as a designer.',
    subtitle: 'For the early stage of a design career: get mentored, grow your AI acumen and fix your portfolio.',
    image: '/images/about/grow-focus.webp', imagePosition: '60% 36%', imageAlt: 'Amit speaking to a room of designers during a session',
    groups: [{ name: 'Grow', items: [
      { title: 'Get Mentored', text: 'Mentoring programmes and guidance: book a session, or work together over weeks.', to: '/mentoring', kind: 'Mentoring', motif: 'mentor', tone: 'cobalt' },
      { title: 'Grow Your AI Acumen', text: 'Twelve challenges in four connected flows, from framing the problem to running a system of agents. Architecture, problem solving, critical thinking and systems thinking, not only interfaces.', to: '/learn/practice', kind: 'Challenges', motif: 'loop', tone: 'teal' },
      { title: 'Fix Your Portfolio', text: 'Four stages, one at a time: give it a character, shape each project into a story, show evidence, then review and ship.', to: '/learn/portfolio', kind: 'Guide', motif: 'portfolio', tone: 'plum' },
    ] }],
  },
  {
    id: 'frameworks', to: '/resources/frameworks', name: 'Frameworks',
    line: 'Ways of thinking you can apply to your own work.',
    title: 'Ways of thinking you can apply to your own work.',
    subtitle: 'Four frameworks: designing AI-native experiences, working fluently with business, running design critique and finding your career direction.',
    image: '/images/about/works-focus.webp', imagePosition: '45% 34%', imageAlt: 'Amit explaining a flow diagram on a screen',
    groups: [{ name: 'Frameworks', items: [
      { title: 'AI-Native Experience Framework', text: 'Five frameworks for designing intelligent, agentic enterprise experiences, each producing a tangible artifact.', to: '/resources/ai-native-patterns', kind: 'Framework', motif: 'spark', tone: 'teal' },
      { title: 'Dual Fluency', text: 'Become fluent in both the language of design and the language of business: the translation gap, metric mapping and the Dual Fluency Loop.', to: '/resources/dual-fluency', kind: 'Framework', motif: 'bridge', tone: 'cobalt' },
      { title: 'Design Critique', text: 'A framework for giving and getting critique: set the frame, react, reason, then decide what changes.', to: '/resources/design-critique', kind: 'Framework', motif: 'critique', tone: 'plum' },
      { title: 'Career Canvas', text: 'Three signals read together to find a career direction: what your work shows, what energises you and where things are heading.', to: '/resources/career-canvas', kind: 'Framework', motif: 'canvas', tone: 'graphite' },
    ] }],
  },
  {
    id: 'playbooks', to: '/resources/playbooks', name: 'Playbooks and Toolkits',
    line: 'Step by step playbooks and toolkits you can pick up and use.',
    title: 'Practice it by playing it with deep attention.',
    subtitle: 'Playbooks, toolkits and worksheets you can pick up and use.',
    image: '/images/about/leadership-focus.webp', imagePosition: '85% 36%', imageAlt: 'Amit leading a hands-on workshop for designers',
    groups: [{ name: 'Playbooks and Toolkits', items: [
      { title: 'Agentic Experience Playbook', text: 'Take an agentic challenge from a one-page brief to a validated prototype, in eight chapters with an AI skill for each.', href: '/axf/', kind: 'Handbook', motif: 'phases', tone: 'graphite' },
      { title: 'Agent-Agent Interaction (AAI) Toolkit', text: '22 guidelines, 14 reusable interaction patterns with worksheets, and a four-step playbook for designing how agents work with each other. Part of the Agentic Experience playbook.', href: '/aai-toolkit/', kind: 'Toolkit', motif: 'network', tone: 'teal' },
      { title: 'Conversational Design Playbook', text: 'Intent design, prompt and response systems, multi-turn flows, trust and safety.', to: '/resources/conversation-experience', kind: 'Playbook', motif: 'conversation', tone: 'plum' },
      { title: 'Kick-Off Discovery', text: 'A project kick-off worksheet that surfaces context, assumptions, constraints and risks before design work begins.', href: 'https://forms.gle/FHJ1qEvRRsXzmkvu8', kind: 'Worksheet', motif: 'checklist', tone: 'cobalt' },
      { title: 'Practical Guide for Usability Testing', text: 'Plan, run, score and report a formal usability test with SUS and NASA-TLX, classic or AI-assisted.', to: '/resources/usability-testing', kind: 'Toolkit', motif: 'scale', tone: 'teal' },
    ] }],
  },
  {
    id: 'ai-stack', to: '/resources/ai-stack', name: 'AI Stack',
    line: 'Skills, repos, plugins, tools and reading for building with AI.',
    title: 'The skills, tools and references for building with AI.',
    subtitle: 'Six shelves: skills for design, repos worth cloning, plugins, a builders\' tool stack, an AI reading list and a research library.',
    image: '/images/about/practice-focus.webp', imagePosition: '58% 29%', imageAlt: 'Amit working through an exercise with designers at a workshop table',
    groups: [],
  },
  {
    id: 'design-books', to: '/resources/design-books', name: 'Design Books',
    line: 'Thirteen books on design, habits, teams and creative work.',
    title: 'Thirteen books on design, habits, teams and creative work.',
    subtitle: 'The books that sit behind the practice: how things work, how people decide, how teams and organisations are shaped.',
    image: '/images/about/about-focus.webp', imagePosition: '60% 30%', imageAlt: 'Amit Kumar Tiwari',
    groups: [],
  },
]

export const hubById = Object.fromEntries(hubSections.map(s => [s.id, s])) as Record<HubSection['id'], HubSection>

/** The menu entries: the five sections. */
export const hubMenuItems: MenuItem[] = [
  { label: 'Grow', to: '/resources/grow', kind: 'Mentoring, AI acumen, portfolio', mark: SECTION_MARKS.grow, tone: 'cobalt' },
  { label: 'Frameworks', to: '/resources/frameworks', kind: 'Ways of thinking', mark: SECTION_MARKS.frameworks, tone: 'teal' },
  { label: 'Playbooks and Toolkits', to: '/resources/playbooks', kind: 'Pick up and use', mark: SECTION_MARKS.playbooks, tone: 'graphite' },
  { label: 'AI Stack', to: '/resources/ai-stack', kind: 'Skills, tools, references', mark: SECTION_MARKS['ai-stack'], tone: 'plum' },
  { label: 'Design Books', to: '/resources/design-books', kind: 'Thirteen books', mark: SECTION_MARKS['design-books'], tone: 'cobalt' },
]
