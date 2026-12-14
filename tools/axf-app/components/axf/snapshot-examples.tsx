import { Eyebrow } from './ui'

const examples = [
  { src: '/axf/examples/challenge-1-list.webp', alt: 'Example challenge screenshot: a page titled What you’ll solve, listing ten use cases with the first one open.', w: 2400, h: 2043, name: 'challenge-1.png', note: 'The list page: ten use cases, with the first one open.' },
  { src: '/axf/examples/challenge-1-card.webp', alt: 'Example challenge screenshot: one use case in full, with the problem, what the AI does, constraints, expected outcomes and what the judges look for.', w: 2400, h: 2037, name: 'challenge-2.png', note: 'One use case in full: the problem, what the AI does, constraints, outcomes and what the judges look for.' },
]

/** Example challenge snapshots, so it is clear what to drop in the folder. Organisation and product names are made generic. */
export function SnapshotExamples() {
  return (
    <figure className="flex flex-col gap-4 rounded-[var(--radius-3)] border bg-card p-5 md:p-6">
      <div className="flex flex-col gap-1.5">
        <Eyebrow>Example challenge snapshots</Eyebrow>
        <p className="max-w-3xl text-pretty leading-relaxed text-muted-foreground">
          A snapshot is a plain screenshot of the challenge card, one per page. Save each one in your project folder before you run the prompt. These two come from an innovation challenge with ten use cases; the names are made generic.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {examples.map((e) => (
          <a key={e.src} href={e.src} target="_blank" rel="noreferrer" className="group flex flex-col gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={e.src} alt={e.alt} width={e.w} height={e.h} loading="lazy" className="h-auto w-full rounded-[var(--radius-2)] border" />
            <span className="text-sm text-muted-foreground group-hover:text-foreground">
              <span className="font-mono text-xs font-semibold text-foreground">{e.name}</span> · {e.note}
            </span>
          </a>
        ))}
      </div>
    </figure>
  )
}
