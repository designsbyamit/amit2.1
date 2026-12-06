import CaseHero from '../components/case/CaseHero'
import { Section, Head, Fig, Metrics, Closing } from '../components/case/Chapter'
import { Sec, Phone, Facts, Ecosystem, Disconnect, Principles, Interaction, Taxonomy, Archetypes, PersonaFramework, PersonaInPractice, Dialogue, Layers, RoleChips, Tag, shot, hcm } from '../components/case/engaze/Parts'
import { caseStudies } from '../data/work'
import { engaze as E } from '../data/engaze'

const cs = caseStudies.find(c => c.id === 'engaze')!
const B = import.meta.env.BASE_URL
const O = (n: string) => `${B}images/case-studies/${n}`

/** Engaze, told as one story in six chapters. The shipped module is the evidence; the wider suite is labelled design vision wherever it appears. */
export default function EngazeStoryPage() {
  return (
    <div className="bg-surface-0 min-h-screen">
      <CaseHero id={cs.id} crumb="Engaze" kicker={cs.category} title={cs.title} strap={cs.tagline} facts={[['Role', cs.role ?? ''], ['Timeline', cs.timeline ?? ''], ['Domain', cs.domain ?? ''], ['EX module CSAT', '90%']]}>
        <div className="flex flex-wrap gap-2 mt-8">{(cs.tags ?? []).map(t => <Tag key={t}>{t}</Tag>)}</div>
      </CaseHero>

      {/* Chapter 1 */}
      <Section id="proposition" rail="The proposition">
        <Head n={1} title="What is Engaze?" intro="How do you turn a complex HR ecosystem into a conversational experience that employees can actually rely on?" />
        <Sec n="01" name="Opening" size="hero" title="Meet Engaze. One conversation for the everyday business of being an employee."
          paras={['Leave, pay, benefits, trainings and approvals usually live in different places. Engaze brings them into one thread, where an employee can ask, understand, create and act.']}>
          <div className="grid lg:grid-cols-[1fr_1.1fr] gap-10 items-start">
            <div className="grid grid-cols-3 gap-3">
              <Phone src={shot('greeting')} alt="Engaze greeting with suggested prompts" caption="Greeting and suggested prompts" />
              <Phone src={shot('tasks')} alt="A list of tasks due, shown in the conversation" caption="Tasks, in the thread" />
              <Phone src={shot('benefits')} alt="Benefits shown as a formatted view" caption="Benefits, formatted" />
            </div>
            <div className="flex flex-col gap-8">
              <Fig src={O('engaze-11.png')} alt="Engaze companion inside the workplace portal on a tablet" caption="The module that shipped: the companion sits beside the portal people already use." />
              <Facts rows={[['Role', cs.role ?? ''], ['Timeline', cs.timeline ?? ''], ['Domain', cs.domain ?? ''], ['Scope', 'Employee experience']]} />
            </div>
          </div>
        </Sec>
        <Sec n="02" name="Product context" size="compact" title="An experience layer for everything employees need from HR."
          paras={['Engaze does not replace the HR systems underneath. It sits above them and gives the employee one place to ask.']}>
          <Ecosystem />
        </Sec>
      </Section>

      {/* Chapter 2 */}
      <Section id="tension" raised rail="The tension">
        <Head n={2} title="Why is it needed?" intro="Employees arrive with a task in mind. The systems they meet are organised around something else." />
        <Sec n="03" name="The problem" title="Employees think in tasks. HR systems are organised around modules." size="support">
          <Disconnect problems={E.problem} />
        </Sec>
        <Sec n="04" name="Experience principles" size="compact" title="The experience needed to feel simple, connected and trustworthy."
          paras={['Five principles were set before any dialogue was written. Each answers a way earlier HR assistants let people down.']}>
          <Principles />
        </Sec>
      </Section>

      {/* Chapter 3 */}
      <Section id="intelligence" rail="The intelligence">
        <Head n={3} title="What must make it work?" intro="Before the conversation can feel simple, the layers beneath it have to be clear about who does what." />
        <Sec n="05" name="Platform architecture" title="The assistant sits above HR systems, bringing capabilities together around the employee."
          paras={['A trust layer applies to every answer and every action. The shipped module uses the experience and assistant layers; the full stack is the design vision.']}>
          <Fig src={E.architecture.image} alt="Layered platform architecture: experience, Engaze, trust layer, orchestration and underlying systems" caption="Design vision. The shipped employee-experience module covers the experience and assistant layers." />
          <ul className="grid md:grid-cols-3 gap-4 mt-8 list-none p-0">
            {E.architecture.points.map(([t, d]) => <li key={t} className="card"><p className="text-title text-white">{t}</p><p className="text-body text-ink-2 mt-3">{d}</p></li>)}
          </ul>
        </Sec>
        <Sec n="06" name="AI capabilities" title="Understanding a request is only the beginning. The assistant must know how to respond.">
          <Interaction />
        </Sec>
        <Sec n="07" name="Query taxonomy" title="Five kinds of intent. Five different conversational demands."
          paras={['Each kind of question calls for a different shape of answer, so each got its own response pattern.']}>
          <Taxonomy />
          <div className="mt-8"><Fig src={O('engaze-04.png')} alt="Five query types with examples, and a design workshop photo" caption="The taxonomy as it was worked out on the wall." /></div>
        </Sec>
      </Section>

      {/* Chapter 4 */}
      <Section id="behaviour" raised rail="The behaviour">
        <Head n={4} title="How should it interact?" intro="The same assistant has to behave the same way, whoever is asking and whatever they ask." />
        <Sec n="08" name="Employee contexts" title="The same assistant has to make sense in different working lives."
          paras={['Navin, Esha and Manoj are design archetypes, not research participants. They kept the work anchored to real situations.']}>
          <Archetypes />
        </Sec>
        <Sec n="09" name="The central design contribution" size="hero" title="Consistency starts with the assistant’s identity, not its individual answers."
          paras={['The team looked at 45+ conversational and generative AI products. What most lacked was a persona defined up front. So the persona was written first, in eight dimensions, and every later turn was tested against it.']}>
          <PersonaFramework />
        </Sec>
        <Sec n="10" name="Persona in practice" title="One personality. Different responses. Consistent behaviour.">
          <PersonaInPractice />
        </Sec>
      </Section>

      {/* Chapter 5 */}
      <Section id="experience" rail="The experience">
        <Head n={5} title="What does that look like in practice?" intro="The persona, the taxonomy and the principles, seen in the conversations employees actually have." />
        <Sec n="11" name="Transactional conversations" size="hero" title="When the assistant acts, clarity and confirmation matter most."
          paras={['Earlier HR assistants asked for a go-ahead in a line and moved on. These flows clarify, prepare, hand the result back for review, confirm, and close.']}>
          <Dialogue />
          <div className="mt-12"><Fig src={O('engaze-08.png')} alt="Dialog flows for applying sick leave and updating an address, as designed" caption="The two flows as they were designed." /></div>
        </Sec>
        <Sec n="12" name="Information and generation" title="From finding information to getting useful work done."
          paras={['Asking where something is and asking for something to be made are different jobs. The assistant answers the first and drafts for the second, and the person stays in control of what is sent.']}>
          <div className="grid sm:grid-cols-3 gap-4">
            <Phone src={shot('todos-ask')} alt="Asking for to-dos" caption="Ask for what is due." tag="Informational" />
            <Phone src={shot('trainings-ask')} alt="Asking for trainings" caption="Ask what to learn next." tag="Informational" />
            <Phone src={shot('draft-email')} alt="A drafted leave email with send and discard" caption="A draft to edit, send or discard." tag="Generative" />
          </div>
        </Sec>
        <Sec n="13" name="Visualisation and multimodal responses" title="The answer should take the form that makes it easiest to understand.">
          <div className="grid md:grid-cols-[18rem_1fr] gap-10 items-start">
            <Phone src={shot('ctc-breakdown')} alt="CTC breakdown as a ring chart" caption="A pay breakdown as a chart, from a single request." tag="Visualisation" />
            <div className="grid sm:grid-cols-2 gap-4">
              <Phone src={shot('trainings')} alt="Trainings shown as cards with images" caption="Trainings as cards with an image and a due date." tag="Image and card" />
              <Phone src={shot('benefits')} alt="Benefits shown as a formatted view" caption="Benefits in a structured view." tag="Formatted view" />
            </div>
          </div>
        </Sec>
        <Sec n="14" name="The complete interface" size="hero" title="A conversation that connects information, actions and everyday employee needs."
          paras={['One thread carries a greeting, to-dos, trainings, benefits, a drafted email and a reimbursement, with sources and feedback controls on every answer.']}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            <Phone src={shot('greeting')} alt="Greeting" caption="Greeting and prompts" />
            <Phone src={shot('tasks')} alt="Tasks" caption="To-dos" />
            <Phone src={shot('trainings')} alt="Trainings" caption="Trainings" />
            <Phone src={shot('draft-email')} alt="Draft email" caption="Draft email" />
            <Phone src={shot('reimbursed')} alt="Reimbursement from an uploaded ticket" caption="Reimbursement" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4 mt-8">
            <Phone src={shot('upload')} alt="Uploading a ticket for reimbursement" caption="Upload a ticket and the claim is prepared." />
            <Fig src={O('engaze-10.png')} alt="Engaze conversational screens" caption="The screens, together." />
          </div>
        </Sec>
        <Sec n="15" name="Experience and visual language" size="compact" title="A recognisable experience, across every interaction."
          paras={['Graphik for type, a violet palette, a dark visual direction, and reusable patterns. Bold and minimal, closer to a consumer product than a compliance tool.']}>
          <Layers />
          <div className="mt-8"><Fig src={O('engaze-09.png')} alt="Typography, components, moodboard, layout, patterns and colours" caption="Type, components, mood and colour." className="max-w-2xl" /></div>
        </Sec>
      </Section>

      {/* Chapter 6 */}
      <Section id="impact" raised rail="The impact">
        <Head n={6} title="What did it achieve?" />
        <Sec n="16" name="Outcome" size="hero" title="A measurable employee experience."
          paras={['These results belong to the employee-experience module that shipped.']}>
          <Metrics items={[{ v: '90%', l: 'CSAT in usability testing of the employee-experience module' }, { v: '#1', l: 'The most praised HR AI product at the client' }, { v: '45+', l: 'Conversational products evaluated before the direction was set' }]} />
        </Sec>
        <Sec n="17" name="The wider opportunity" size="compact" title="A foundation for a more connected HCM experience."
          paras={['The same assistant, trust model and principles extend to other roles and stages. This is design direction, built as a case-study exercise on top of the shipped module.']}>
          <Fig src={hcm('hcm-map')} alt="Suite scope across Attract, Join, Work, Grow, Reward and Understand" caption="Design vision. Illustrative data." />
          <div className="mt-6"><RoleChips roles={E.roles.map(r => r.label)} /></div>
        </Sec>
      </Section>

      <Closing id="reflection" label="18 · Closing reflection" title="The quality of a conversational experience is defined by the thinking behind every turn."
        body="A good answer is the visible part. Behind it sit a persona, a set of principles, and a team that kept testing each turn against them. We carried that thinking from one flow to the next, together."
        quote="Greatly impressed by the quality of designs, the attention to detail and delightful experience. Happy to see that the standards are set quite high and it proudly stands beside any other leading studios’ work globally."
        cite="Saran S., Managing Director, Accenture Operations" />
    </div>
  )
}
