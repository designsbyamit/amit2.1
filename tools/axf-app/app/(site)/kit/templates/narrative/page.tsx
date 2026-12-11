import type { Metadata } from 'next'
import { Check, TriangleAlert } from 'lucide-react'
import {
  agenticTraits,
  failureToUi,
  journeyStages,
  narrativeChecklist,
  narrativeFramework,
  narrativePrinciples,
  narrativeWatch,
  surfaces,
} from '@/lib/axf/kit'
import { DataTable, PageIntro, Panel, SectionTitle, UsedIn } from '@/components/axf/ui'

export const metadata: Metadata = { title: 'Agent narrative template' }

export default function NarrativePage() {
  return (
    <>
      <PageIntro
        eyebrow="Experience Kit · Templates"
        title="Agent narrative template."
        lead="Describe the agent's work over time, before any screen. Start from the outcome, design the full journey, and design failure as carefully as success."
      >
        <UsedIn items={[{ label: '5 Write the agent narrative', href: '/practice/shape/narrative' }]} />
      </PageIntro>

      <section>
        <SectionTitle title="What makes an experience agentic" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {agenticTraits.map((t) => (
            <Panel key={t.title} className="p-5">
              <p className="font-semibold">{t.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t.text}</p>
            </Panel>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle title="Three surfaces, three postures" />
        <DataTable caption="Surfaces" columns={['Surface', 'Mode of the person', 'Posture']} rows={surfaces.map((s) => [s.surface, s.mode, `“${s.posture}”`])} />
      </section>

      <section>
        <SectionTitle title="The framework" lead="Five moves, each with one output." />
        <ol className="grid gap-4 md:grid-cols-5">
          {narrativeFramework.map((f, i) => (
            <li key={f.title} className="flex flex-col gap-2 rounded-[var(--radius-3)] border bg-card p-5">
              <span className="font-mono text-xs font-semibold text-shape">0{i + 1}</span>
              <p className="font-semibold leading-snug">{f.title}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{f.text}</p>
              <p className="mt-auto border-t pt-2 text-xs font-semibold">{f.output}</p>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <SectionTitle title="The journey over time" lead="Eight stages, each on the surface that fits it." />
        <DataTable caption="Journey stages" columns={['Stage', 'What happens', 'Surface']} rows={journeyStages.map((j) => [j.stage, j.what, j.surface])} />
      </section>

      <section>
        <SectionTitle title="Failure to UI" lead="Route each failure to the surface where the person can act on it." />
        <DataTable
          caption="Failure to UI"
          columns={['Failure type', 'Surface', 'What the person sees', 'Their action']}
          rows={failureToUi.map((f) => [f.type, f.surface, f.sees, f.action])}
        />
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <Panel>
          <p className="font-semibold">Principles</p>
          <ul className="mt-3 flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground">
            {narrativePrinciples.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </Panel>
        <Panel>
          <p className="font-semibold">Checklist</p>
          <ul className="mt-3 flex flex-col gap-2 text-sm leading-relaxed">
            {narrativeChecklist.map((p) => (
              <li key={p} className="flex gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-positive" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </Panel>
        <Panel>
          <p className="font-semibold">Watch out for</p>
          <ul className="mt-3 flex flex-col gap-2 text-sm leading-relaxed">
            {narrativeWatch.map((p) => (
              <li key={p} className="flex gap-2">
                <TriangleAlert className="mt-0.5 size-4 shrink-0 text-critical" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </Panel>
      </section>
    </>
  )
}
