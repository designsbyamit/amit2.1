import type { Metadata } from 'next'
import { PageIntro, UsedIn } from '@/components/axf/ui'
import { GuardrailChecklist } from '@/components/axf/tools/guardrail-checklist'

export const metadata: Metadata = { title: 'Guardrails' }

export default function GuardrailsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Experience Kit · Guardrails"
        title="Twelve guardrails, four groups."
        lead="Each guardrail has one check question and the step where it applies. Run the checklist before a prototype goes in front of people."
      >
        <UsedIn items={[{ label: '8.1 Guardrails and guidelines', href: '/practice/build/validate#step-8-1' }]} />
      </PageIntro>
      <GuardrailChecklist />
    </>
  )
}
