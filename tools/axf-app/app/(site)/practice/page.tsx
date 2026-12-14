import type { Metadata } from 'next'
import Link from 'next/link'
import { chapterHref, chaptersIn, phaseTone, sections, steps } from '@/lib/axf'
import { PageIntro, Panel } from '@/components/axf/ui'
import { cn } from '@/lib/utils'
import { Pictogram, type PictogramKind } from '@/components/axf/pictogram'

export const metadata: Metadata = { title: 'Practice' }

export default function PracticePage() {
  return (
    <>
      <PageIntro
        eyebrow="Practice"
        title="From a problem statement to a validated solution."
        lead={`Three sections, eight chapters, ${steps.length} steps, from the challenge screenshots to a validated prototype. Each chapter has one AI skill for Claude Code or Codex that builds its deliverable.`}
      />

      <div className="grid gap-4 md:grid-cols-3">
        {sections.map((s) => {
          const tone = phaseTone[s.id]
          const list = chaptersIn(s.id)
          return (
            <Panel key={s.id} className="flex flex-col gap-4 p-0">
              <div className={cn('h-1 rounded-t-2xl', tone.bg)} />
              <div className="flex flex-1 flex-col gap-4 px-6 pb-6">
                <Pictogram kind={s.id as PictogramKind} className="mt-5" />
                <Link href={`/practice/${s.id}`} className="flex flex-col gap-2 hover:underline">
                  <span className={cn('font-mono text-xs font-semibold uppercase tracking-[0.16em]', tone.text)}>{s.name}</span>
                  <span className="text-pretty text-lg font-semibold leading-snug tracking-tight">{s.summary}</span>
                </Link>
                <ol className="mt-auto flex flex-col border-t pt-3">
                  {list.map((c) => (
                    <li key={c.id}>
                      <Link
                        href={chapterHref(c)}
                        className="flex gap-3 rounded-md py-1.5 text-sm text-muted-foreground hover:text-foreground"
                      >
                        <span className="w-3 font-mono text-xs leading-5">{c.n}</span>
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            </Panel>
          )
        })}
      </div>
    </>
  )
}
