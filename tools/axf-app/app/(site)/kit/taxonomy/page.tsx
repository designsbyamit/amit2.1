import type { Metadata } from 'next'
import { TriangleAlert } from 'lucide-react'
import { designCheck, governanceDimensions, governanceRoles, multiAgent, ontology, taxonomyDimensions, taxonomyWatch } from '@/lib/axf/kit'
import { DataTable, LinkCard, PageIntro, Panel, SectionTitle, UsedIn } from '@/components/axf/ui'

export const metadata: Metadata = { title: 'Agent taxonomy and ontology' }

function TermGrid({ items }: { items: { name: string; text: string }[] }) {
  return (
    <dl className="grid gap-px overflow-hidden rounded-[var(--radius-3)] border bg-border sm:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => (
        <div key={i.name} className="flex flex-col gap-1 bg-card p-5">
          <dt className="font-semibold">{i.name}</dt>
          <dd className="text-sm leading-relaxed text-muted-foreground">{i.text}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function TaxonomyPage() {
  return (
    <>
      <PageIntro
        eyebrow="Experience Kit · Taxonomy"
        title="Agent taxonomy and ontology."
        lead="A shared way to classify an agent and name its parts, so product, design and engineering describe the same thing the same way."
      >
        <UsedIn items={[{ label: '3 Plan the AI solution', href: '/practice/shape/solution' }]} />
      </PageIntro>

      <section>
        <SectionTitle title="Five dimensions" lead="Place every agent on each dimension before you design it." />
        <DataTable
          caption="Taxonomy dimensions"
          columns={['', 'Dimension', 'Question', 'Levels']}
          rows={taxonomyDimensions.map((d) => [d.id, d.dim, d.question, d.levels])}
        />
      </section>

      <section>
        <SectionTitle title="Ontology" lead="The parts every agent is made of." />
        <TermGrid items={ontology} />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div>
          <SectionTitle title="Governance roles" />
          <TermGrid items={governanceRoles} />
        </div>
        <div>
          <SectionTitle title="Governance dimensions" />
          <TermGrid items={governanceDimensions} />
        </div>
      </section>

      <section>
        <SectionTitle title="Multi-agent patterns" />
        <TermGrid items={multiAgent} />
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Panel>
          <p className="font-semibold">Design check</p>
          <dl className="mt-3 flex flex-col divide-y">
            {designCheck.map((d) => (
              <div key={d.name} className="flex gap-4 py-2.5 text-sm">
                <dt className="w-28 shrink-0 font-semibold">{d.name}</dt>
                <dd className="text-muted-foreground">{d.text}</dd>
              </div>
            ))}
          </dl>
        </Panel>
        <Panel>
          <p className="font-semibold">Watch out for</p>
          <ul className="mt-3 flex flex-col gap-2.5 text-sm leading-relaxed">
            {taxonomyWatch.map((w) => (
              <li key={w} className="flex gap-2">
                <TriangleAlert className="mt-0.5 size-4 shrink-0 text-critical" aria-hidden="true" />
                {w}
              </li>
            ))}
          </ul>
        </Panel>
      </section>

      <LinkCard href="/kit/taxonomy/words" title="Shared words" text="The glossary the whole team uses, from agent to grounding." />
    </>
  )
}
