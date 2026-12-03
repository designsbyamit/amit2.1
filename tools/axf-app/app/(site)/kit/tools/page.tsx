import type { Metadata } from 'next'
import { DataTable, PageIntro, SectionTitle, UsedIn } from '@/components/axf/ui'
import { ReframeStudio } from '@/components/axf/tools/reframe-studio'
import { ResearchStudio } from '@/components/axf/tools/research-studio'
import { ShapeStudio } from '@/components/axf/tools/shape-studio'
import { ExperienceBar } from '@/components/axf/tools/experience-bar'

export const metadata: Metadata = { title: 'Tools' }

const toolsInUse = [
  ['Research studio', 'Pick the research mode and run it with a prompt', 'Claude Code or Codex', '2 Research the space'],
  ['Shape studio', 'IA, agent flows, swim lanes, user flows, screen flows and interfaces', 'FigJam and Figma', '3 to 7'],
  ['Experience bar', 'Evaluate the prototype against twelve checks', 'In the handbook', '8 Validate and test'],
  ['Reframe studio', 'Sort the brief into the problem worth solving', 'In the handbook', '1 Read the challenge'],
]

export default function ToolsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Experience Kit · Tools"
        title="Tools that do the work with you."
        lead="The tools the practice actually uses, in the order you meet them: research the space, shape the experience in FigJam and Figma, then evaluate it against the experience bar."
      />

      <section>
        <SectionTitle title="Tools in the system" />
        <DataTable caption="Tools in the system" columns={['Tool', 'What it does', 'Runs in', 'Chapter']} rows={toolsInUse} />
      </section>

      <section className="flex flex-col gap-4">
        <SectionTitle
          id="research"
          title="Research studio"
          lead="Four ways to research, from strongest to weakest evidence. Each comes with a method, a guardrail and a prompt."
        />
        <UsedIn items={[{ label: '2.1 Research the business', href: '/practice/frame/research#step-2-1' }]} />
        <ResearchStudio />
      </section>

      <section className="flex flex-col gap-4">
        <SectionTitle
          id="shape"
          title="Shape studio"
          lead="The shape and build artefacts live as boards in FigJam, with interfaces in Figma. Each board has a FigJam skill that draws it from the files the chapter skills wrote."
        />
        <UsedIn
          items={[
            { label: '4 Map the human-agent flow', href: '/practice/shape/flow' },
            { label: '6 Structure the experience', href: '/practice/build/structure' },
            { label: 'FigJam skills', href: '/kit/skills' },
          ]}
        />
        <ShapeStudio />
      </section>

      <section className="flex flex-col gap-4">
        <SectionTitle
          id="bar"
          title="Experience bar"
          lead="Experience evaluation: twelve checks across the four lenses. A prototype is ready for people only when it clears all of them."
        />
        <UsedIn items={[{ label: '8.2 Experience quality', href: '/practice/build/validate#step-8-2' }]} />
        <ExperienceBar />
      </section>

      <section className="flex flex-col gap-4">
        <SectionTitle
          id="reframe"
          title="Reframe studio"
          lead="Optional. Sort every line of the brief into struggle, goal, constraint, idea or assumption. The axf-challenge skill does this for you; use the studio when you want to do it by hand."
        />
        <UsedIn items={[{ label: '1.2 Read the brief and pick what to probe', href: '/practice/frame/challenge#step-1-2' }]} />
        <ReframeStudio />
      </section>
    </>
  )
}
