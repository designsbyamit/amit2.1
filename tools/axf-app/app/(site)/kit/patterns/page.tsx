import type { Metadata } from 'next'
import { annexAreas, complianceGates, highRiskArtefacts, patterns } from '@/lib/axf/kit'
import { AiMark, DataTable, PageIntro, Panel, SectionTitle, UsedIn } from '@/components/axf/ui'

export const metadata: Metadata = { title: 'Patterns' }

export default function PatternsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Experience Kit · Patterns"
        title="Eleven AgentUX patterns."
        lead="The patterns every agentic experience needs, from saying it is an AI to keeping an audit trail. Use them as a design checklist and as a test checklist."
      >
        <UsedIn
          items={[
            { label: '7 Build the prototype', href: '/practice/build/prototype' },
            { label: '8 Validate and test', href: '/practice/build/validate' },
          ]}
        />
      </PageIntro>

      <section className="grid gap-4 md:grid-cols-2">
        {patterns.map((p) => (
          <Panel key={p.n} className="flex flex-col gap-3">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-sm font-semibold text-shape">{p.n}</span>
              <h2 className="text-lg font-semibold tracking-tight">{p.name}</h2>
            </div>
            <p className="leading-relaxed">{p.what}</p>
            <p className="text-sm leading-relaxed text-muted-foreground">{p.why}</p>
            <p className="mt-auto flex gap-2 rounded-[var(--radius-3)] bg-agent-soft p-3 text-sm leading-relaxed">
              <AiMark className="mt-1 shrink-0" />
              <span>{p.example}</span>
            </p>
          </Panel>
        ))}
      </section>

      <section className="flex flex-col gap-6 rounded-3xl bg-ink p-6 text-ink-foreground md:p-10">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">The high-risk path</p>
          <h2 className="text-balance text-2xl font-semibold tracking-tight">When the agent touches a high-risk area</h2>
          <p className="max-w-3xl leading-relaxed text-ink-muted">
            Under the EU AI Act, these Annex III areas carry extra obligations. If the agent operates in any of them, the nine artefacts
            and ten gates below are part of the design, not paperwork after it.
          </p>
        </div>
        <ul className="grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
          {annexAreas.map((a) => (
            <li key={a} className="border-t border-ink-muted/20 pt-2 leading-relaxed">
              {a}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <SectionTitle title="Nine artefacts" />
        <DataTable caption="High-risk artefacts" columns={['ID', 'Artefact', 'What it holds']} rows={highRiskArtefacts.map((a) => [a.id, a.name, a.holds])} />
      </section>

      <section>
        <SectionTitle title="Ten compliance gates" />
        <DataTable caption="Compliance gates" columns={['Gate', 'Milestone', 'Standard']} rows={complianceGates.map((g) => [g.gate, g.milestone, g.standard])} />
      </section>
    </>
  )
}
