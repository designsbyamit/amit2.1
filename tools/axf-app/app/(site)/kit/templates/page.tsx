import type { Metadata } from 'next'
import { chapters } from '@/lib/axf'
import { dataTemplate } from '@/lib/axf/kit'
import { DataTable, LinkCard, PageIntro, SectionTitle } from '@/components/axf/ui'
import { PromptBlock } from '@/components/axf/copy-button'

export const metadata: Metadata = { title: 'Template pack and data template' }

const dataRequest = `Data request for: [challenge name]

PEOPLE
- Roles and headcount:
- A typical day, in their words:
- Volumes they handle per week:
- Tickets and complaints (last 6 months):
- What they decide alone, and what they escalate:

PROBLEM
- Volumes, delays, error and rework rates:
- Cost per case, if known:
- When it started, and how often it happens:
- Three examples of it going wrong:

SYSTEM
- Systems in use, and what each does:
- Data objects and where they live:
- APIs and constraints:
- Who owns what:
- What cannot change:`

export default function TemplatesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Experience Kit · Templates"
        title="Template pack and data template."
        lead="One template per chapter deliverable, plus the data request you send before chapter 2 so research starts from real numbers."
      />

      <section>
        <SectionTitle title="Template pack" lead="Every chapter leaves with one deliverable. Each template mirrors its structure." />
        <DataTable
          caption="Deliverables by chapter"
          columns={['Chapter', 'Deliverable', 'Made of']}
          rows={chapters.map((c) => [`${c.n}. ${c.name}`, c.outcome, c.deliverables.join(', ')])}
        />
      </section>

      <section>
        <SectionTitle title="Data template" lead="Ask for these three buckets. Everything you cannot get becomes an assumption to test." />
        <DataTable caption="Data template" columns={['Bucket', 'What to collect']} rows={dataTemplate.map((d) => [d.bucket, d.collect])} />
        <div className="mt-4">
          <PromptBlock prompt={dataRequest} title="Data request" />
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <LinkCard href="/kit/templates/narrative" title="Agent narrative template" text="Outcome anchor, responsibilities, handoffs, narratives and failure-to-UI." />
        <LinkCard href="/kit/templates/quality" title="Quality evaluation template" text="Four dimensions, common issues, metrics and the audit checklist." />
      </section>
    </>
  )
}
