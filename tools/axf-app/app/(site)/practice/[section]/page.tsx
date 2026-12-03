import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { chapterHref, chaptersIn, getSection, phaseTone, sections, stepsIn } from '@/lib/axf'
import { LinkCard, PageIntro } from '@/components/axf/ui'
import { cn } from '@/lib/utils'
import type { PictogramKind } from '@/components/axf/pictogram'

export function generateStaticParams() {
  return sections.map((s) => ({ section: s.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const { section } = await params
  return { title: getSection(section)?.name ?? 'Practice' }
}

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section: id } = await params
  const section = getSection(id)
  if (!section) notFound()
  const tone = phaseTone[section.id]
  const list = chaptersIn(section.id)

  return (
    <>
      <PageIntro eyebrow={<span className={tone.text}>{section.name}</span>} title={section.summary} />
      <div className="grid gap-4 md:grid-cols-2">
        {list.map((c) => (
          <LinkCard
            key={c.id}
            href={chapterHref(c)}
            title={c.name}
            icon={section.id as PictogramKind}
            text={c.summary}
            meta={
              <span className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                <span className={cn('font-semibold', tone.text)}>Chapter {c.n}</span>
                <span>{stepsIn(c.n).length} steps</span>
              </span>
            }
          />
        ))}
      </div>
    </>
  )
}
