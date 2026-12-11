import type { Metadata } from 'next'
import { sharedWords } from '@/lib/axf/kit'
import { PageIntro } from '@/components/axf/ui'

export const metadata: Metadata = { title: 'Shared words' }

export default function WordsPage() {
  const sorted = [...sharedWords].sort((a, b) => a.term.localeCompare(b.term))
  return (
    <>
      <PageIntro
        eyebrow="Experience Kit · Taxonomy"
        title="Shared words."
        lead="One word for one concept, used the same way in the brief, the design, the code and the session."
      />
      <dl className="flex flex-col overflow-hidden rounded-[var(--radius-3)] border bg-card">
        {sorted.map((w) => (
          <div key={w.term} className="grid gap-1 border-b p-5 last:border-b-0 md:grid-cols-[14rem_1fr] md:gap-8">
            <dt className="font-semibold">{w.term}</dt>
            <dd className="leading-relaxed text-muted-foreground">{w.def}</dd>
          </div>
        ))}
      </dl>
    </>
  )
}
