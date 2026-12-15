import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { chapterHref, chapters, getChapter, getSection, phaseTone, stepsIn } from '@/lib/axf'
import { Eyebrow } from '@/components/axf/ui'
import { StepCard } from '@/components/axf/step-card'
import { SnapshotExamples } from '@/components/axf/snapshot-examples'
import { cn } from '@/lib/utils'

export function generateStaticParams() {
  return chapters.map((c) => ({ section: c.section, chapter: c.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ chapter: string }> }): Promise<Metadata> {
  const { chapter } = await params
  const c = getChapter(chapter)
  return { title: c?.name ?? 'Practice', description: c?.summary }
}

export default async function ChapterPage({ params }: { params: Promise<{ section: string; chapter: string }> }) {
  const { section: sectionId, chapter: chapterId } = await params
  const chapter = getChapter(chapterId)
  if (!chapter || chapter.section !== sectionId) notFound()
  const section = getSection(chapter.section)!
  const tone = phaseTone[chapter.section]
  const list = stepsIn(chapter.n)
  const prev = chapters.find((c) => c.n === chapter.n - 1)
  const next = chapters.find((c) => c.n === chapter.n + 1)

  return (
    <article className="flex flex-col gap-10">
      <header className="flex flex-col gap-5">
        <Eyebrow>
          <span className={cn('font-semibold', tone.text)}>{section.name}</span> · Chapter {chapter.n} of {chapters.length}
        </Eyebrow>
        <h1 className="text-balance text-4xl font-light leading-tight tracking-tight md:text-5xl">{chapter.name}</h1>
        <p className="max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">{chapter.summary}</p>
      </header>

      <section aria-label="You leave with" className={cn('relative overflow-hidden rounded-[var(--radius-3)] p-6 md:p-8', tone.soft)}>
        <span className={cn('absolute inset-y-0 left-0 w-1', tone.bg)} aria-hidden="true" />
        <Eyebrow>You leave with</Eyebrow>
        <p className="mt-2 text-2xl font-semibold tracking-tight">{chapter.outcome}</p>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          Made of: {chapter.deliverables.join(', ')}. AI skill for this chapter:{' '}
          <Link href="/kit/skills" className="font-mono text-sm font-semibold text-foreground underline underline-offset-4">
            {chapter.skill}
          </Link>
          .
        </p>
      </section>

      <div className="flex flex-col gap-4">
        {list.map((s) => (
          <div key={s.id} className="flex flex-col gap-4">
            <StepCard step={s} section={chapter.section} />
            {s.id === '1.1' && <SnapshotExamples />}
          </div>
        ))}
      </div>

      <nav aria-label="Chapter navigation" className="grid gap-4 border-t pt-8 sm:grid-cols-2">
        {prev ? (
          <Link href={chapterHref(prev)} className="group flex flex-col gap-1 rounded-[var(--radius-3)] p-3 hover:bg-muted">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
              <ArrowLeft className="size-3.5" aria-hidden="true" /> Previous chapter
            </span>
            <span className="font-semibold">{prev.name}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={chapterHref(next)} className="group flex flex-col items-end gap-1 rounded-[var(--radius-3)] p-3 text-right hover:bg-muted">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
              Next chapter <ArrowRight className="size-3.5" aria-hidden="true" />
            </span>
            <span className="font-semibold">{next.name}</span>
          </Link>
        )}
      </nav>
    </article>
  )
}
