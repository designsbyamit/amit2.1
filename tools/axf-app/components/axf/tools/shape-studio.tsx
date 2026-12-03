import Link from 'next/link'

const boards = [
  {
    name: 'Information architecture',
    tool: 'FigJam',
    holds: 'Objects, pages and navigation as a tree, with the agent tagged on every page it appears.',
    step: { label: '6.1', href: '/practice/build/structure#step-6-1' },
    skill: 'axf-figjam-ia',
  },
  {
    name: 'Agent flows',
    tool: 'FigJam',
    holds: "The agent's plan as a flowchart: steps, tools and data, approvals and confidence thresholds.",
    step: { label: '3.2', href: '/practice/shape/solution#step-3-2' },
    skill: 'axf-figjam-agent-flow',
  },
  {
    name: 'Human-agent swim lanes',
    tool: 'FigJam',
    holds: 'One lane per role and per agent, every handoff drawn across lanes with the context that moves.',
    step: { label: '4.1', href: '/practice/shape/flow#step-4-1' },
    skill: 'axf-figjam-swimlane',
  },
  {
    name: 'User flows',
    tool: 'FigJam',
    holds: 'Each key task left to right, with failure branches and the surface for every step.',
    step: { label: '6.2', href: '/practice/build/structure#step-6-2' },
    skill: 'axf-figjam-user-flow',
  },
  {
    name: 'Screen flows and interfaces',
    tool: 'FigJam and Figma',
    holds: 'Screens in flow order, each a Figma frame built from your web UI kit and agent UI kit.',
    step: { label: '7.1', href: '/practice/build/prototype#step-7-1' },
    skill: 'axf-figjam-screen-flow',
  },
]

export function ShapeStudio() {
  return (
    <ol className="flex flex-col overflow-hidden rounded-[var(--radius-3)] border bg-card">
      {boards.map((b) => (
        <li key={b.name} className="flex flex-col gap-3 border-b p-5 last:border-b-0 md:flex-row md:items-start md:gap-6">
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <p className="font-semibold leading-snug">{b.name}</p>
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{b.holds}</p>
          </div>
          <dl className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-2 text-sm md:w-80 md:justify-end">
            <div className="flex items-center gap-2">
              <dt className="sr-only">Tool</dt>
              <dd className="rounded-full bg-shape-soft px-2.5 py-0.5 text-xs font-semibold text-shape">{b.tool}</dd>
            </div>
            <div className="flex items-center gap-2">
              <dt className="sr-only">Skill</dt>
              <dd>
                <code className="font-mono text-xs text-foreground">{b.skill}</code>
              </dd>
            </div>
            <div className="flex items-center gap-2">
              <dt className="sr-only">Step</dt>
              <dd>
                <Link href={b.step.href} className="font-semibold text-primary underline-offset-4 hover:underline">
                  Step {b.step.label}
                </Link>
              </dd>
            </div>
          </dl>
        </li>
      ))}
    </ol>
  )
}
