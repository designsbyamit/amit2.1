declare const __SITE_URL__: string
// One place for what every page says about itself to search engines, AI assistants and link previews.
// The runtime hook (useRouteSeo) and the build-time page generator (tools/seo/build.ts) both read this.
import { playbacks } from '../data/playbacks'
import { shortStories } from '../data/shortStories'
import { gatedCases, lockedCases, hiddenCases } from '../data/nda'
import { caseStudies } from '../data/work'
import { publishedStories, storySlug } from '../data/leadership'
import { library } from '../data/library'
import { siteEssays } from '../data/essays'
import { films } from '../data/films'

export const SITE = {
  /** Production is www; the staging branch (neo) is a beta that points at itself and is kept out of search. */
  url: __SITE_URL__,
  name: 'Amit Kumar Tiwari',
  role: 'Design Leader',
  employer: 'SAP Labs',
  city: 'Bengaluru',
  country: 'IN',
  /** Accounts and sites that are verifiably the same person. Add LinkedIn and others here. */
  sameAs: ['https://www.linkedin.com/in/amitkrt'] as string[],
  ogDefault: '/og/home.jpg',
}

export interface RouteMeta {
  path: string
  title: string
  description: string
  image?: string
  type?: 'website' | 'article' | 'profile'
  noindex?: boolean
  /** Paths below this prefix share the meta of their parent and are not treated as unknown. */
  group?: string
}

const T = (s: string) => `${s} · ${SITE.name}`

const base: RouteMeta[] = [
  { path: '/', title: `${SITE.name} - Design Leader for AI-native enterprise experiences`, description: 'Design Leader at SAP with 16+ years shaping AI-native enterprise experiences: agentic AI, conversational design, AI search and design systems, delivered at scale.', type: 'profile' },
  { path: '/craft', title: T('Selected work'), description: 'Case studies across AI experiences, conversational design, enterprise UX and large-scale design systems. Every project is live in market.' },
  { path: '/leadership', title: T('Journey'), description: 'The career arc, the philosophy and what I have learned about making design matter inside large organisations, where influence is earned.' },
  { path: '/leadership/stories', title: T('Experience'), description: 'Moments that shaped how I lead: the conflicts, the first team, the community and the culture work. Each story ends with what I learned.' },
  { path: '/about', title: T('About'), description: 'Amit, a design leader, product thinker and technology enthusiast. 16+ years exploring the sweet spot between people, business and technology: enterprise experiences, AI-native products and design teams.', type: 'profile' },
  { path: '/leadership/kit', title: T('Leaders Kit'), description: 'Leading Design, a hiring guide and a reading list for people who lead design teams.' },
  { path: '/mentoring', title: T('Mentoring'), description: 'Mentoring for designers who are growing: ways to book a session, templates to prepare with, and what mentees say.' },
  { path: '/community', title: T('Collective'), description: 'The community initiatives, events and collaborations that extend design practice beyond organisational walls.' },
  { path: '/community/design-hub', title: T('Design Hub India'), description: 'Leading Design Hub India: a volunteer driven community of designers across India, with 14 events this year and 252+ members.' },
  { path: '/perspectives', title: T('Perspectives'), description: 'Essays, articles and stories on design, AI and leading design teams: the questions worth asking out loud.' },
  { path: '/resources', title: T('Resources'), description: 'Three places to go: Grow, AI Frameworks and Playbooks, built from years of workshops, mentoring conversations and enterprise design challenges.' },
  { path: '/resources/grow', title: T('Grow'), description: 'Everything that helps you grow as a designer: mentoring, practice challenges, a portfolio guide, writing and AlphaVector.' },
  { path: '/resources/frameworks', title: T('Frameworks'), description: 'Frameworks for designing with AI and leading design: AI-Native Experience, Dual Fluency, Design Critique and the Career Canvas.' },
  { path: '/resources/ai-stack', title: T('AI Stack'), description: 'Skills, repositories, plugins, builder tools, books and research hubs for designing and building with AI.' },
  { path: '/resources/agent-ready-checklist', title: T('Designing for agents: the 8 part checklist'), description: 'Eight checks that make a product usable by AI agents acting for people: clear actions, shared meaning, permissions, rules, results, safety, handoffs and trust.' },
  { path: '/resources/design-books', title: T('Design Books'), description: 'Thirteen books on design, habits, teams and creative work, with a line on why each one is worth reading.' },
  { path: '/resources/design-critique', title: T('Design Critique'), description: 'A five-step framework for giving and getting design critique, with prompts, anti-patterns and a template.' },
  { path: '/resources/career-canvas', title: T('Career Canvas'), description: 'Read your strengths, passion and market demand together to find a career direction, with a worksheet.' },
  { path: '/resources/playbooks', title: T('Playbooks and Toolkits'), description: 'Playbooks and toolkits for agentic, conversational and research-led design: Agentic Experience, AAI Toolkit, Conversational Design, Kick-Off Discovery and Usability Testing.' },
  { path: '/resources/hiring', title: T('How I hire: a hiring playbook for design teams'), description: 'A hiring system for design teams, built from scratch with HR: role definition, employer story, candidate and interviewer journeys, evaluation, candidate care and onboarding, with downloadable worksheets.', type: 'article', noindex: true },
  { path: '/resources/hiring-experience', title: T('Hiring is an experience problem'), description: 'Seven patterns in design hiring and what can be done about each, plus a case study of redefining the experience: on-site assignment, signals defined by role, candidate feedback, with worksheets and tenets.', type: 'article' },
  { path: '/resources/dual-fluency', title: T('Dual fluency'), description: 'A framework for designers working fluently with both people and AI systems.' },
  { path: '/resources/ai-native-patterns', title: T('AI-native design patterns'), description: 'Design patterns for AI-native products: how experiences change when software can reason.' },
  { path: '/resources/ai-native-patterns/glossary', title: T('AI-native glossary'), description: 'Plain-language definitions for the terms behind AI-native and agentic experience design, each with a mental model.' },
  { path: '/resources/leading-design', title: T('Leading Design: a guide for design managers'), description: 'Stories, points and worksheets for new and mid-level design managers, in four chapters: building the team, growth and performance, rituals, design quality and AI maturity.' },
  { path: '/resources/leading-design/building-a-design-team', title: T('Building a design team'), description: 'Decide what the design team must become, then hire and onboard for it: team shape, a hiring experience designed for candidates and interviewers, and the first ninety days, with worksheets.', type: 'article' },
  { path: '/resources/leading-design/growth-and-performance-metrics', title: T('Growth and performance metrics for design teams'), description: 'Giving feedback people can use, managing performance against goals that matter, defining growth for everyone, and what takes over when leading by example runs out, with editable worksheets.', type: 'article' },
  { path: '/resources/leading-design/elevating-design-quality', title: T('Elevating design quality at the organisation'), description: 'Hold one standard across design teams and keep raising it: quality and consistency, three levels of excellence review with release gates, and a protected future-forward practice, with editable worksheets.', type: 'article' },
  { path: '/resources/leading-design/ai-maturity-for-design-orgs', title: T('AI maturity for design organisations'), description: 'Where a design organisation stands with AI, scored from real work: building capability, a usage charter, a six-month plan and a scorecard that puts quality beside speed, with editable worksheets.', type: 'article' },
  { path: '/resources/conversation-experience', title: T('Conversation experience'), description: 'Principles and patterns for designing conversational experiences that work in enterprise settings.' },
  { path: '/resources/usability-testing', title: T('Usability testing kit'), description: 'Formal usability testing with SUS and NASA-TLX: a classic kit and an AI-assisted kit, with templates and scoring sheets.' },
  { path: '/learn/practice', title: T('Design practice'), description: 'Practice challenges and toolkits for designers who want to sharpen their craft.' },
  { path: '/learn/portfolio', title: T('Portfolio best practices'), description: 'How to present your design work so a hiring manager understands it in a minute.' },
  { path: '/contact', title: T('Contact'), description: 'Get in touch about design leadership, speaking, mentoring or collaboration.' },
  { path: '/admin', title: T('Portal'), description: 'Private.', noindex: true },
  { path: '/design-system', title: T('Design system'), description: 'Internal design system reference.', noindex: true },
  { path: '/design-system/reference', title: T('Design system: full reference'), description: 'Principles, tokens, icons, illustration, pictograms, imagery, components, interaction and motion behind this site.', noindex: true },
]

/** Pages that live outside the main menu: the home versions in review, the films and the working prototypes. */
const extras: RouteMeta[] = [
  { path: '/home-v2', title: base[0].title, description: base[0].description, noindex: true },
  { path: '/home-v3', title: base[0].title, description: base[0].description, noindex: true },
  ...Object.values(films).map(f => ({ path: f.to, title: T(`${f.title}: the film`), description: `A short film about ${f.title}.`, type: 'article' as const })),
  ...['v1', 'v2', 'v3'].map(v => ({ path: `/craft/sap-agentic/film-${v}`, title: T(`Supplier Order Confirmations: the film (${v})`), description: 'An earlier cut of the film.', noindex: true })),
  { path: '/labs/order-confirmation', title: T('Prototype: Supplier Order Confirmations'), description: 'A working prototype.', noindex: true },
  { path: '/labs/engaze', title: T('Prototype: Engaze'), description: 'A working prototype.', noindex: true },
  { path: '/labs/ai-search', title: T('Prototype: Enterprise Search'), description: 'A working prototype.', noindex: true },
]

const projects: RouteMeta[] = playbacks.filter(p => !hiddenCases.includes(p.id)).flatMap(p => {
  const cs = caseStudies.find(c => c.id === p.id)
  const locked = lockedCases.includes(p.id)
  const out: RouteMeta[] = [locked ? { path: `/craft/${p.id}`, title: T(`${cs?.shortTitle ?? p.headline}: access code`), description: 'This case study is shared by access code.', noindex: true } : { path: `/craft/${p.id}`, title: T(p.headline), description: p.dek, image: `/og/${p.id}.jpg`, type: 'article', noindex: !!cs }]
  if (cs && !gatedCases.includes(p.id)) out.push({ path: `/craft/${p.id}/details`, title: T(`${cs.shortTitle}: the detailed case study`), description: cs.tagline, image: `/og/${p.id}.jpg`, type: 'article' })
  if (cs && gatedCases.includes(p.id)) out.push({ path: `/craft/${p.id}/details`, title: T(`${cs.shortTitle}: access code`), description: 'The detailed case study is shared by access code.', noindex: true })
  return out
})

const shortStoryRoutes: RouteMeta[] = shortStories.map(s => ({
  path: `/craft/stories/${s.slug}`, title: T(s.title), description: s.sections[0].items[0].text.slice(0, 180), type: 'article' as const,
}))

const stories: RouteMeta[] = publishedStories.map(s => ({
  path: `/leadership/stories/${storySlug(s)}`, title: T(s.title), description: s.lesson, type: 'article' as const,
}))

const libraryRoutes: RouteMeta[] = library.map(e => ({ path: `/learn/library/${e.slug}`, title: T(e.title), description: e.summary, type: 'article' as const }))

const essayRoutes: RouteMeta[] = siteEssays.map(e => ({ path: `/perspectives/${e.slug}`, title: T(e.title), description: e.summary, type: 'article' as const }))

export const routes: RouteMeta[] = [...base, ...extras, ...projects, ...shortStoryRoutes, ...stories, ...libraryRoutes, ...essayRoutes]
const byPath = new Map(routes.map(r => [r.path, r]))
const groups = [...routes.map(r => r.group).filter((g): g is string => !!g), '/leadership/cases/']

export const metaFor = (pathname: string): RouteMeta | null => {
  const p = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  const hit = byPath.get(p)
  if (hit) return hit
  if (groups.some(g => p.startsWith(g))) return null
  return { path: p, title: T('Page not found'), description: 'This page does not exist.', noindex: true }
}

export const abs = (p: string) => (p.startsWith('http') ? p : SITE.url + p)
