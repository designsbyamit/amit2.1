import { Eyebrow } from './ui'

const examples = [
  { src: '/axf/examples/challenge-01.webp', alt: 'Example challenge screenshot: safe hospital discharge planned from the day of admission, with the problem, constraints, what the AI could do, outcomes and what is being looked for.', w: 2250, h: 2252, name: 'challenge-1.png', note: 'Healthcare: safe discharge, planned from admission.' },
  { src: '/axf/examples/challenge-02.webp', alt: 'Example challenge screenshot: claims triage after a storm for a home insurer, with the problem, constraints, what the AI could do, outcomes and what is being looked for.', w: 2250, h: 2135, name: 'challenge-2.png', note: 'Insurance: claims triage after a storm.' },
  { src: '/axf/examples/challenge-03.webp', alt: 'Example challenge screenshot: timely crop advice for smallholder farmers, with the problem, constraints, what the AI could do, outcomes and what is being looked for.', w: 2250, h: 2301, name: 'challenge-3.png', note: 'Agriculture: timely crop advice for smallholder farmers.' },
]

/** Example challenge snapshots, so it is clear what to drop in the folder. All three are fictional. */
export function SnapshotExamples() {
  return (
    <figure className="flex flex-col gap-4 rounded-[var(--radius-3)] border bg-card p-5 md:p-6">
      <div className="flex flex-col gap-1.5">
        <Eyebrow>Example challenge snapshots</Eyebrow>
        <p className="max-w-3xl text-pretty leading-relaxed text-muted-foreground">
          A snapshot is a plain screenshot of the challenge card, one per page. Save each one in your project folder before you run the prompt. These three are made up, from three different fields. Yours can be any shape: a card, a page, a deck or a PDF. Select an image to see it full size.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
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
