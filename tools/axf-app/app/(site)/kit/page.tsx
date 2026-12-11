import type { Metadata } from 'next'
import { kitNav } from '@/lib/axf/kit'
import { LinkCard, PageIntro } from '@/components/axf/ui'
import { SessionDeckButton } from '@/components/axf/session-deck-button'

export const metadata: Metadata = { title: 'Experience Kit' }

export default function KitPage() {
  return (
    <div>
      <PageIntro
        eyebrow="Agentic experience kit"
        title="Everything the practice uses, in one place."
        lead="Tools, AI skills, prompts, templates, patterns, guardrails, taxonomy, the design system and sample data."
      >
        <SessionDeckButton />
      </PageIntro>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {kitNav.map((l) => (
          <LinkCard
            key={l.label}
            href={l.href}
            title={l.label}
            text={l.blurb ?? l.children?.map((c) => c.label).join(' · ')}
          />
        ))}
      </div>
    </div>
  )
}
