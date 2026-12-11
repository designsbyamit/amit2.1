import { cn } from '@/lib/utils'

/* Fine-line pictograms in the portfolio's own style: one grid, one line weight, one signal node.
   Decorative: the words beside them carry the meaning. */

export type PictogramKind =
  | 'tools' | 'skills' | 'prompts' | 'templates' | 'patterns' | 'guardrails' | 'taxonomy' | 'system' | 'data'
  | 'frame' | 'shape' | 'build' | 'sutra'

const L = (d: string, k: number) => <path key={k} d={d} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
const Ring = (cx: number, cy: number, r: number, k: number) => <circle key={k} cx={cx} cy={cy} r={r} fill="none" stroke="currentColor" strokeWidth="1.4" />
const Node = (cx: number, cy: number, k = 99) => <circle key={k} cx={cx} cy={cy} r="2.6" fill="var(--agent)" />

const marks: Record<PictogramKind, React.ReactNode[]> = {
  // a handle and a head, with a bright pivot
  tools: [L('M10 38 28 20', 0), L('M24 12l12 12-5 5-12-12z', 1), Node(33, 15)],
  // three stacked layers
  skills: [L('M24 10 40 18 24 26 8 18z', 0), L('M8 25l16 8 16-8', 1), L('M8 32l16 8 16-8', 2), Node(24, 18)],
  // a line of text with a caret
  prompts: [L('M8 14h32', 0), L('M8 24h24', 1), L('M8 34h14', 2), L('M30 31v8', 3), Node(30, 24)],
  // a page with a folded corner
  templates: [L('M12 8h17l9 9v23H12z', 0), L('M29 8v9h9', 1), L('M17 26h16M17 32h10', 2), Node(33, 32)],
  // a repeated shape
  patterns: [Ring(15, 15, 6, 0), Ring(33, 15, 6, 1), Ring(15, 33, 6, 2), Ring(33, 33, 6, 3), Node(24, 24)],
  // a shield
  guardrails: [L('M24 8 38 13v10c0 9-6 15-14 18C16 38 10 32 10 23V13z', 0), L('M17 24l5 5 9-10', 1), Node(24, 8)],
  // a small tree
  taxonomy: [L('M24 10v10M24 20H12v8M24 20h12v8', 0), Ring(12, 32, 4, 1), Ring(36, 32, 4, 2), Ring(24, 9, 3, 3), Node(24, 9)],
  // a grid of blocks
  system: [L('M9 9h13v13H9zM26 9h13v13H26zM9 26h13v13H9z', 0), Ring(32.5, 32.5, 6.5, 1), Node(32.5, 32.5)],
  // stacked discs
  data: [L('M10 14c0-3 6-5 14-5s14 2 14 5-6 5-14 5-14-2-14-5z', 0), L('M10 14v10c0 3 6 5 14 5s14-2 14-5V14', 1), L('M10 24v10c0 3 6 5 14 5s14-2 14-5V24', 2), Node(24, 14)],
  // a point opening into a frame
  frame: [L('M10 18v-8h8M30 10h8v8M38 30v8h-8M18 38h-8v-8', 0), Ring(24, 24, 5, 1), Node(24, 24)],
  // a curve being shaped
  shape: [L('M9 34c6-20 12-20 15-8s9 12 15-10', 0), Ring(9, 34, 2.5, 1), Ring(39, 16, 2.5, 2), Node(24, 26)],
  // a stair of blocks
  build: [L('M9 38h10V28H9zM19 28h10V18H19zM29 18h10V8H29z', 0), Node(34, 13)],
  // a single point with rays
  sutra: [Ring(24, 24, 9, 0), L('M24 6v5M24 37v5M6 24h5M37 24h5', 1), Node(24, 24)],
}

export function Pictogram({ kind, className }: { kind: PictogramKind; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={cn('size-12 shrink-0 text-foreground/80', className)}>{marks[kind]}</svg>
  )
}

/** The kit's categories, by label. */
export const kitPictogram = (label: string): PictogramKind | undefined => {
  const l = label.toLowerCase()
  if (l.startsWith('tool')) return 'tools'
  if (l.includes('skill')) return 'skills'
  if (l.startsWith('prompt')) return 'prompts'
  if (l.startsWith('template')) return 'templates'
  if (l.startsWith('pattern')) return 'patterns'
  if (l.startsWith('guardrail')) return 'guardrails'
  if (l.startsWith('taxonomy')) return 'taxonomy'
  if (l.startsWith('design system')) return 'system'
  if (l.startsWith('data')) return 'data'
  return undefined
}
