// The three sections of Resources, in one place: the hub cards, each section page, the menus and the breadcrumbs all read from here.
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
  motif: 'loop' | 'phases' | 'conversation' | 'books' | 'checklist' | 'spark' | 'network'
  tone: 'cobalt' | 'teal' | 'plum' | 'graphite'
}
export type HubGroup = { name: string; line?: string; items: HubItem[] }
export type HubSection = {
  id: 'grow' | 'ai-frameworks' | 'playbooks'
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

export const hubSections: HubSection[] = [
  {
    id: 'grow', to: '/resources/grow', name: 'Grow',
    line: 'Everything that helps you grow as a designer.',
    title: 'Everything that helps you grow as a designer.',
    subtitle: 'Mentoring, practice, portfolio guidance and a way to find your direction.',
    image: '/images/about/grow-focus.webp', imagePosition: '60% 36%', imageAlt: 'Amit speaking to a room of designers during a session',
    groups: [{ name: 'Grow', items: [
      { title: 'Get mentored', text: 'Mentoring programmes and guidance: book a session, or work together over weeks.', to: '/mentoring', kind: 'Mentoring', motif: 'conversation', tone: 'cobalt' },
      { title: 'Practice Challenges', text: 'Design exercises and challenges, from a conversational interface to multi-agent orchestration.', to: '/learn/practice', kind: 'Exercises', motif: 'loop', tone: 'teal' },
      { title: 'Portfolio Guide', text: 'Portfolio building, storytelling and reviews: give your portfolio a character, then shape each project into a story.', to: '/learn/portfolio', kind: 'Guide', motif: 'checklist', tone: 'plum' },
      { title: 'AlphaVector: find your direction', text: 'For the moment you know you want to grow but cannot yet name where. AlphaVector helps you turn that feeling into a direction you can act on, and the next steps that move you along it.', href: 'https://alphavector.designsbyamit.com/', feature: { label: 'New', cta: 'Try AlphaVector' }, kind: 'Direction', motif: 'network', tone: 'graphite' },
    ] }],
  },
  {
    id: 'ai-frameworks', to: '/resources/ai-frameworks', name: 'AI Frameworks',
    line: 'Resources that help you become a better builder with AI.',
    title: 'Resources that help you become a better builder with AI.',
    subtitle: 'Frameworks, toolkits and patterns for designing intelligent and agentic experiences.',
    image: '/images/about/works-focus.webp', imagePosition: '45% 34%', imageAlt: 'Amit explaining a flow diagram on a screen',
    groups: [
      { name: 'Frameworks', line: 'Reusable AI and Agentic Design frameworks.', items: [
        { title: 'AI-Native Frameworks', text: 'Five frameworks for designing intelligent, agentic enterprise experiences, each producing a tangible artifact.', to: '/resources/ai-native-patterns', kind: 'Frameworks', motif: 'spark', tone: 'teal' },
      ] },
      { name: 'Toolkits', line: 'Prompts, templates and practical resources.', items: [
        { title: 'Agent-Agent Interaction (AAI) Toolkit', text: '22 guidelines, 14 reusable interaction patterns with worksheets, and a four-step playbook for designing how agents work with each other.', href: '/aai-toolkit/', kind: 'Toolkit', motif: 'network', tone: 'teal' },
      ] },
      { name: 'Patterns', line: 'Emerging interaction and agentic experience patterns.', items: [
        { title: 'Interaction and agentic patterns', text: 'Emerging patterns for how people and agents work together.', kind: 'Patterns', motif: 'phases', tone: 'graphite' },
      ] },
    ],
  },
  {
    id: 'playbooks', to: '/resources/playbooks', name: 'Playbooks',
    line: 'Practice it by playing it with deep attention.',
    title: 'Practice it by playing it with deep attention.',
    subtitle: 'Step by step playbooks, worksheets and exercises you can pick up and use.',
    image: '/images/about/leadership-focus.webp', imagePosition: '85% 36%', imageAlt: 'Amit leading a hands-on workshop for designers',
    groups: [{ name: 'Playbooks', items: [
      { title: 'AI Design Exercises', text: 'Practise designing with AI on a ladder of exercises, with reflection prompts.', to: '/learn/practice', kind: 'Exercises', motif: 'loop', tone: 'teal' },
      { title: 'Dual-Fluency Playbook', text: 'Become fluent in both the language of design and the language of business: the translation gap, metric mapping and the Dual Fluency Loop.', to: '/resources/dual-fluency', kind: 'Playbook', motif: 'loop', tone: 'cobalt' },
      { title: 'Agentic Experience Playbook', text: 'Take an agentic challenge from a one-page brief to a validated prototype, in eight chapters with an AI skill for each.', href: '/axf/', kind: 'Handbook', motif: 'phases', tone: 'graphite' },
      { title: 'Conversational Design Playbook', text: 'Intent design, prompt and response systems, multi-turn flows, trust and safety.', to: '/resources/conversation-experience', kind: 'Playbook', motif: 'conversation', tone: 'plum' },
      { title: 'Usability Testing Guide', text: 'Plan, run, score and report a formal usability test with SUS and NASA-TLX, classic or AI-assisted.', to: '/resources/usability-testing', kind: 'Toolkit', motif: 'checklist', tone: 'teal' },
      { title: 'Design Critique', text: 'A playbook for giving and getting design critique.', kind: 'Playbook', motif: 'conversation', tone: 'cobalt' },
      { title: 'Collaborative games and workshops', text: 'Games and workshop formats to run with your team.', kind: 'Workshops', motif: 'network', tone: 'plum' },
      { title: 'Kick-Off Questionnaire', text: 'A project kick-off worksheet that surfaces context, assumptions, constraints and risks before design work begins.', href: 'https://forms.gle/FHJ1qEvRRsXzmkvu8', kind: 'Worksheet', motif: 'checklist', tone: 'cobalt' },
    ] }],
  },
]

export const hubById = Object.fromEntries(hubSections.map(s => [s.id, s])) as Record<HubSection['id'], HubSection>

/** The menu entries: the three sections. */
export const hubMenuItems: MenuItem[] = [
  { label: 'Grow', to: '/resources/grow', kind: 'Mentoring, practice, portfolio', mark: 'grow', tone: 'cobalt' },
  { label: 'AI Frameworks', to: '/resources/ai-frameworks', kind: 'Frameworks, toolkits, patterns', mark: 'compositional', tone: 'teal' },
  { label: 'Playbooks', to: '/resources/playbooks', kind: 'Play it with attention', mark: 'toolkit', tone: 'graphite' },
]
