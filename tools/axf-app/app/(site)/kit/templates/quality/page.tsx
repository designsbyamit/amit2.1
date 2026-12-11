import type { Metadata } from 'next'
import { Check } from 'lucide-react'
import { qualityAudit, qualityDimensions, qualityGuide, qualityIssues, qualityMetrics } from '@/lib/axf/kit'
import { DataTable, PageIntro, Panel, SectionTitle, UsedIn } from '@/components/axf/ui'

export const metadata: Metadata = { title: 'Quality evaluation template' }

export default function QualityPage() {
  return (
    <>
      <PageIntro
        eyebrow="Experience Kit · Templates"
        title="Quality evaluation template."
        lead="Evaluate an agent on four dimensions, from whether it does the right things to how it feels to work with."
      >
        <UsedIn items={[{ label: '8 Validate and test', href: '/practice/build/validate' }]} />
      </PageIntro>

      <section>
        <SectionTitle title="Four dimensions" />
        <DataTable
          caption="Quality dimensions"
          columns={['Dimension', 'What it means', 'Metrics', 'Good looks like', 'Signals']}
          rows={qualityDimensions.map((d) => [d.dim, d.means, d.metrics, d.good, d.signals])}
        />
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Panel>
          <p className="font-semibold">Common quality issues</p>
          <ul className="mt-3 flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground">
            {qualityIssues.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </Panel>
        <Panel>
          <p className="font-semibold">How to run it</p>
          <ol className="mt-3 flex flex-col gap-2 text-sm leading-relaxed">
            {qualityGuide.map((q, i) => (
              <li key={q} className="flex gap-3">
                <span className="font-mono text-xs font-semibold leading-5 text-build">{i + 1}</span>
                {q}
              </li>
            ))}
          </ol>
        </Panel>
      </section>

      <section>
        <SectionTitle title="Key metrics" />
        <div className="grid gap-4 md:grid-cols-2">
          {qualityMetrics.map((g) => (
            <Panel key={g.group}>
              <p className="font-semibold">{g.group}</p>
              <dl className="mt-3 flex flex-col divide-y">
                {g.items.map((m) => (
                  <div key={m.name} className="flex flex-col gap-0.5 py-2.5">
                    <dt className="text-sm font-semibold">{m.name}</dt>
                    <dd className="text-sm text-muted-foreground">{m.text}</dd>
                  </div>
                ))}
              </dl>
            </Panel>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle title="Audit checklist" />
        <ul className="grid gap-2 sm:grid-cols-2">
          {qualityAudit.map((q) => (
            <li key={q} className="flex gap-3 rounded-[var(--radius-3)] border bg-card p-4 text-sm leading-relaxed">
              <Check className="mt-0.5 size-4 shrink-0 text-positive" aria-hidden="true" />
              {q}
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
