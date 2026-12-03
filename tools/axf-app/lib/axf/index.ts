import chaptersData from './data/chapters.json'
import stepsData from './data/steps.json'
import researchData from './data/research.json'
import lensesData from './data/lenses.json'
import briefsData from './data/briefs.json'

export type SectionId = 'frame' | 'shape' | 'build'

export type Section = {
  id: SectionId
  name: string
  summary: string
}

export type Chapter = {
  n: number
  id: string
  section: SectionId
  name: string
  summary: string
  outcome: string
  deliverables: string[]
  skill: string
}

export type Step = {
  id: string
  chapter: number
  name: string
  what: string
  input: string
  output: string
  how: string[]
  tools: string[]
  prompt: string
}

export const sections: Section[] = [
  { id: 'frame', name: 'Frame', summary: 'Understand the problem and the people, and arrive at the problem worth solving.' },
  { id: 'shape', name: 'Shape', summary: 'Scope the agent and design how people and the agent work together.' },
  { id: 'build', name: 'Build', summary: 'Build the prototype on the real foundation and prove it with people.' },
]

const phaseToSection: Record<string, SectionId> = { frame: 'frame', shape: 'shape', realise: 'build' }

export const chapters: Chapter[] = chaptersData.map((c) => ({
  n: c.n,
  id: c.id,
  section: phaseToSection[c.ph],
  name: c.name,
  summary: c.sum,
  outcome: c.outcome,
  deliverables: c.del,
  skill: c.skill,
}))

export const steps: Step[] = stepsData.map((s) => ({
  id: s.id,
  chapter: s.ch,
  name: s.name,
  what: s.what,
  input: s.input,
  output: s.output,
  how: s.how ?? [],
  tools: s.tools ?? [],
  prompt: s.prompt ?? '',
}))

export const getSection = (id: string) => sections.find((s) => s.id === id)
export const getChapter = (id: string) => chapters.find((c) => c.id === id)
export const chaptersIn = (section: SectionId) => chapters.filter((c) => c.section === section)
export const stepsIn = (chapter: number) => steps.filter((s) => s.chapter === chapter)
export const chapterHref = (c: Chapter) => `/practice/${c.section}/${c.id}`
export const stepAnchor = (id: string) => `step-${id.replace('.', '-')}`

export function stepHref(stepId: string) {
  const step = steps.find((s) => s.id === stepId)
  const chapter = step && chapters.find((c) => c.n === step.chapter)
  return chapter ? `${chapterHref(chapter)}#${stepAnchor(stepId)}` : '/practice'
}

export const phaseTone: Record<SectionId, { text: string; bg: string; soft: string; border: string }> = {
  frame: { text: 'text-frame', bg: 'bg-frame', soft: 'bg-frame-soft', border: 'border-frame' },
  shape: { text: 'text-shape', bg: 'bg-shape', soft: 'bg-shape-soft', border: 'border-shape' },
  build: { text: 'text-build', bg: 'bg-build', soft: 'bg-build-soft', border: 'border-build' },
}

export type ResearchMode = {
  id: string
  name: string
  conf: string
  what: string
  how: string[]
  guard: string
  prompt: string
}
export const researchModes: ResearchMode[] = researchData

export type Lens = { id: string; name: string; ask: string; d: string; c: string[] }
export const lenses: Lens[] = lensesData

export type TagId = 's' | 'o' | 'g' | 'i' | 'a'
export const tags: { id: TagId; name: string; hint: string; bucket: string }[] = [
  { id: 's', name: 'Struggle', hint: 'Someone feels this today', bucket: 'The problem people feel' },
  { id: 'o', name: 'Goal', hint: 'A result the business wants', bucket: 'The goals' },
  { id: 'g', name: 'Fact', hint: 'Something you cannot change', bucket: 'Facts to design within' },
  { id: 'i', name: 'Proposition', hint: 'A solution in disguise', bucket: 'Propositions, parked for Shape' },
  { id: 'a', name: 'Assumption', hint: 'Believed, not yet checked', bucket: 'Assumptions to check' },
]

export type Brief = { id: string; name: string; lines: { text: string; tag: TagId }[] }
export const briefs: Brief[] = Object.entries(briefsData)
  .filter(([, b]) => b.lines.length > 0)
  .map(([id, b]) => ({
    id,
    name: b.name,
    lines: (b.lines as string[][]).map(([text, tag]) => ({ text, tag: tag as TagId })),
  }))

export const homeLenses = [
  { name: 'Functionality', ask: 'Does it work?', text: 'Does the job correctly and reliably on real data, and fails safely.' },
  { name: 'Viability', ask: 'Is it worth it?', text: 'Moves a business outcome at a sustainable cost, on the platform you have.' },
  { name: 'Usability', ask: 'Is it easy?', text: 'Fits the work people already do, with fewer steps and no re-explaining.' },
  { name: 'Desirability', ask: 'Will they love it?', text: 'Earns the right amount of trust, and feels calm, consistent and crafted.' },
]
