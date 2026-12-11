import CaseHero from '../components/case/CaseHero'
import CoverStage from '../components/case/CoverStage'
import Experiment from '../components/case/cds/Experiment'
import { Layer, Integration, Contracts } from '../components/case/cds/Architecture'
import Boundary from '../components/case/cds/Boundary'
import Loop from '../components/case/cds/Loop'
import Artefacts from '../components/case/cds/Artefacts'
import Callout from '../components/ds/Callout'
import { Link } from 'react-router-dom'
import { caseStudies } from '../data/work'
import { Section, Head, ScreenTabs, Numbered, Defs, Grid, Closing } from '../components/case/Chapter'

const cs = caseStudies.find(c => c.id === 'sap-compositional')!
const B = import.meta.env.BASE_URL
const img = (n: string) => `${B}images/case-studies/sap-compositional/${n}.webp`

const facts: [string, string][] = [
  ['Kind', 'Research and point of view'],
  ['Form', 'A 17 page research site'],
  ['Working models', 'EOM and a vertical slice lab'],
  ['Status', 'Working hypothesis'],
]

const beliefs = [
  { t: 'Experience Intelligence is a reasoning layer, separate from the design system.', d: 'It is a reasoning and orchestration capability that can work with different AI systems, tools, data sources and design systems.' },
  { t: 'Diagnosis is a loop.', d: 'It forms hypotheses, plans what to inspect, checks evidence, revises its understanding and validates whether the proposed direction addresses the problem.' },
  { t: 'The design system remains an independent capability.', d: 'It provides the design language and the governed composition space. Experience Intelligence decides when and why that design capability should be used.' },
]

const parts: [string, string][] = [
  ['LLM', 'The reasoning engine. It interprets what the person asks and plans. It does not decide how the experience looks.'],
  ['CDS', 'The organisation’s design language and composition space: what components and patterns mean, what they can do, how they relate, and which combinations are valid.'],
  ['Composition', 'The decision about which experience to assemble, given intent, context, the business situation and what the CDS allows.'],
  ['EOM', 'A reasoning layer that turns a business situation into experience direction: what matters, what the system knows, what the agent may do and what stays human.'],
  ['Guardrails', 'The boundaries: patterns, accessibility, brand, policy, permissions, trust, safety and compliance.'],
]

const measures = [
  { t: 'Intent fidelity', d: 'Did the system address the underlying decision, or only echo the prompt?' },
  { t: 'Evidence quality', d: 'Were sources authoritative, relevant, traceable and sufficient?' },
  { t: 'Diagnostic quality', d: 'Were hypotheses tested, uncertainty represented and alternatives considered?' },
  { t: 'Outcome quality', d: 'Could users reach a better-supported decision with less unnecessary effort?' },
]

const shifts: [string, string][] = [
  ['Design screens', 'Design experience spaces and decision journeys'],
  ['Create components', 'Define component semantics and composition rules'],
  ['Write guidelines', 'Encode design intent, constraints and heuristics'],
  ['Map workflows', 'Model intent, diagnosis and human-AI orchestration'],
  ['Review UI', 'Evaluate experience behaviour and outcomes'],
  ['Maintain libraries', 'Maintain design intelligence and its contracts'],
]

const screens = [
  { id: 'home', label: 'The site', src: img('home'), alt: 'The CDS research site home', ratio: '1440 / 900', note: 'A research publication and technical handbook in one, read from first principles to implementation.' },
  { id: 'anatomy', label: 'Anatomy', src: img('anatomy'), alt: 'Anatomy of a CDS', ratio: '1440 / 900', note: 'Where a CDS sits between what the AI understands and what the person finally sees.' },
  { id: 'composition', label: 'Composition', src: img('composition'), alt: 'How composition works', ratio: '1440 / 900', note: 'How intent and context become an experience, step by step.' },
  { id: 'eom', label: 'EOM and IXO', src: img('eom'), alt: 'EOM and IXO', ratio: '1440 / 900', note: 'Diagnose first, then orchestrate. Marked on the site itself as a working hypothesis.' },
  { id: 'guardrails', label: 'Guardrails', src: img('guardrails'), alt: 'The guardrails layer', ratio: '1440 / 900', note: 'The boundaries around AI generated experiences, kept separate from the design language.' },
  { id: 'slice', label: 'Vertical slice lab', src: img('vertical-slice'), alt: 'The vertical slice lab', ratio: '1440 / 900', note: 'Eight deliverables assembled into one inspectable flow from prompt to outcome, where every runtime decision traces to evidence, guidance, policy and an owner.' },
]


export default function SAPCompositionalStoryPage() {
  return (
    <div className="bg-surface-0 min-h-screen">
      <CaseHero id={cs.id} crumb="Compositional design system" kicker={cs.category} title={cs.title} strap="A compositional design system gives AI a governed design language. Experience Intelligence helps an AI system understand a business situation, diagnose what matters and decide what experience should come to life." facts={facts} figure={<CoverStage id="sap-compositional" alt="A question about attrition answered by a composed experience, over the layers of the design system" />} />

      <Section id="story" raised>
        <p className="text-label text-ink-3">The story</p>
        <h2 className="text-display-l text-white mt-4 max-w-4xl">Knowing the ingredients isn’t knowing what to make.</h2>
        <div className="mt-8 flex flex-col gap-5 max-w-measure-xl">
          <p className="text-body-lg text-ink-2">An AI system may have a powerful model, rich business context and a sophisticated design system, and still produce the wrong experience. The missing capability is the ability to diagnose the situation, plan a response, validate the plan and orchestrate an experience around the outcome.</p>
          <p className="text-body-lg text-ink-2">The story runs in nine chapters: the beliefs behind it, an experiment, the architecture, the boundaries, the diagnostic loop, the artefacts, how to measure it, the designer’s role, and the research it rests on.</p>
        </div>
      </Section>

      <Section id="thesis">
        <Head n={1} title="Three beliefs that shape everything else." intro="The work starts from a position, and the position is meant to be tested." />
        <Numbered items={beliefs} />
      </Section>

      <Section id="experiment" raised>
        <Head n={2} title="Same request. Different job to be done." intro="Two approaches receive the same user request, data, permissions, model and design system. The difference is whether an experience optimisation layer diagnoses the business situation and validates an experience plan before composition." />
        <Experiment />
      </Section>

      <Section id="architecture">
        <Head n={3} title="A capability you can integrate into an AI system." intro="Experience Intelligence depends on no single model, agent framework or design system. It is a model-agnostic reasoning and orchestration layer between the application’s intent and context, and its execution, tools and experience renderer." />
        <Layer />
        <h3 className="text-heading text-white mt-s120 mb-s40">Two ways to integrate it</h3>
        <Integration />
        <h3 className="text-heading text-white mt-s120 mb-s40">Suggested integration contracts</h3>
        <Contracts />
        <div className="mt-s80 max-w-measure-xl"><Callout title="Implementation principle">Keep the EOM and IXO contracts independent of any specific LLM. The model can reason, but the host system must enforce permissions, tool execution, policy, schema validation and approval. EOM sits beside the model, the business services, the agent runtime and the CDS, and replaces none of them.</Callout></div>
      </Section>

      <Section id="boundaries" raised>
        <Head n={4} title="Two different systems. One composed experience." intro="Experience Intelligence and a compositional design system solve different problems. They connect through explicit contracts, and each keeps its own identity." />
        <Boundary />
        <h3 className="text-heading text-white mt-s120">Five things that are easy to blur together</h3>
        <p className="text-body text-ink-2 mt-3 mb-8 max-w-measure-xl">Most confusion about generative interfaces comes from collapsing these into one AI layer. Keeping them apart is the first design decision.</p>
        <Defs rows={parts} />
      </Section>

      <Section id="loop">
        <Head n={5} title="Diagnose through an iterative loop." intro="EOM alternates between planning and validation until the system has enough grounded understanding to recommend an experience direction, or knows what it cannot yet establish. EOM is a working hypothesis." />
        <Loop />
        <div className="mt-s80 max-w-measure-xl"><Callout title="Exit conditions">Sufficient evidence for a bounded diagnosis, explicit uncertainty with a request for more information, or escalation to a human decision-maker. The loop does not continue indefinitely.</Callout></div>
      </Section>

      <Section id="artefacts" raised>
        <Head n={6} title="What the work actually produces." intro="Eight worked examples for one scenario: an HR business partner investigating rising attrition. Each specimen shows the kind of content a team would create, review and pass to the next stage." />
        <div className="mb-s80 max-w-measure-xl"><Callout title="How to read these examples">The scenario, numbers, teams and findings are fictional. The structures are proposed working templates, and none is a validated production schema. Each can become a document, a structured JSON object, a service contract, a workflow record or a design-system specification.</Callout></div>
        <Artefacts />
        <div className="mt-s80 max-w-measure-xl"><Callout title="The shape of the whole">Artefacts 01 to 04 establish and validate the problem. Artefacts 05 and 06 make capabilities and boundaries explicit. Artefact 07 turns the validated direction into a buildable experience. Artefact 08 tests the result and feeds learning back into the system.</Callout></div>
      </Section>

      <Section id="measure">
        <Head n={7} title="Measure more than the interface." intro="A fair evaluation tests whether EOM improves the quality of the diagnosis and the user’s ability to reach a sound next step. Visual polish and the number of reasoning steps are weak measures of that." />
        <Numbered items={measures} cols={2} />
        <div className="mt-s80 max-w-measure-xl"><Callout title="Experiment design">Hold model, prompt, context, data, permissions and CDS constant. Compare task completion, diagnosis accuracy, evidence use, time, user corrections and decision quality across both paths. Use expert review and realistic user tasks, with outcomes as the measure of success.</Callout></div>
      </Section>

      <Section id="designer" raised>
        <Head n={8} title="Design the conditions for better experiences." intro="Designers help shape the intelligence around the experience: what the system should understand, what it should reason about, which boundaries it must respect and how quality should be judged. The open question worth keeping is what designers should encode, what AI should infer, and what should stay a human call." />
        <Grid head={['From', 'Towards']} rows={shifts.map(([a, b]) => [a, b])} />
      </Section>

      <Section id="site">
        <Head n={9} title="The research it rests on." intro="The thinking lives in a 17 page site designed like a publication. These are real pages from it." />
        <ScreenTabs label="Pages of the research site" screens={screens} />
        <h3 className="text-heading text-white mt-s120 mb-s40">Where it stands</h3>
        <Grid head={['Part', 'State']} rows={[
          ['Thesis and conceptual model', 'Written and published on an internal research site'],
          ['EOM and IXO', 'Working hypothesis'],
          ['Toolkit and vertical slice lab', 'Built as templates and a lab'],
          ['Use in product teams', 'Not reported here'],
        ]} />
      </Section>

      <Closing id="closing" label="The proposition" title="From generating interfaces to engineering better experiences." body="Experience Intelligence and compositional design systems are distinct capabilities. One helps AI determine what should happen and why. The other gives AI a governed design language to bring the experience to life. Together they create a stronger foundation for contextual, useful and trustworthy AI experiences." quote="The goal is to help AI make better experience decisions, then give it the design intelligence to realise them.">
        <Link to="/craft" className="btn btn-secondary">All case studies</Link>
        <Link to="/contact" className="btn btn-primary">Talk about experience intelligence</Link>
      </Closing>
    </div>
  )
}
