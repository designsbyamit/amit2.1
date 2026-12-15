import type { Metadata } from 'next'
import Link from 'next/link'
import { chapterHref, chapters, phaseTone, stepAnchor, stepsIn } from '@/lib/axf'
import { PageIntro } from '@/components/axf/ui'
import { PromptBlock } from '@/components/axf/copy-button'
import { SnapshotExamples } from '@/components/axf/snapshot-examples'
import { cn } from '@/lib/utils'

export const metadata: Metadata = { title: 'Prompts' }

export default function PromptsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Experience Kit · Prompts"
        title="A prompt for every step."
        lead="Use these with any capable model when you are not running the skills. Each one is written to stop and ask at the decisions that belong to you."
      />
      {chapters.map((c) => {
        const tone = phaseTone[c.section]
        const list = stepsIn(c.n).filter((s) => s.prompt)
        if (!list.length) return null
        return (
          <section key={c.id} className="flex flex-col gap-4">
            <h2 className="flex items-baseline gap-3 text-xl font-semibold tracking-tight">
              <span className={cn('font-mono text-sm', tone.text)}>{c.n}</span>
              <Link href={chapterHref(c)} className="hover:underline">
                {c.name}
              </Link>
            </h2>
            {list.map((s) => (
              <div key={s.id} className="flex flex-col gap-2">
                <Link href={`${chapterHref(c)}#${stepAnchor(s.id)}`} className="text-sm font-semibold text-muted-foreground hover:text-foreground">
                  {s.id} {s.name}
                </Link>
                <PromptBlock prompt={s.prompt!} />
                {s.id === '1.1' && <SnapshotExamples />}
              </div>
            ))}
          </section>
        )
      })}
    </>
  )
}
