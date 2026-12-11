import type { Metadata } from 'next'
import { PageIntro, Panel, SectionTitle } from '@/components/axf/ui'
import { SkillsPicker } from '@/components/axf/skills-picker'

export const metadata: Metadata = { title: 'AI skills' }

export default function SkillsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Experience Kit · AI skills"
        title="One skill per chapter."
        lead="Chapter skills for Codex and Claude Code, plus FigJam skills that draw the boards. Choose your tool, or download the whole pack."
      />

      <SkillsPicker />

      <section>
        <SectionTitle title="How the skills work together" />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { t: 'Chained', d: 'Each skill reads the files the previous one wrote, so context is never re-explained.' },
            { t: 'Human-gated', d: 'Every skill stops at a decision point and asks before it moves on.' },
            { t: 'Evidence-tagged', d: 'Every claim is marked measured, from a person, simulated or assumed.' },
          ].map((x) => (
            <Panel key={x.t}>
              <p className="font-semibold">{x.t}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{x.d}</p>
            </Panel>
          ))}
        </div>
      </section>
    </>
  )
}
