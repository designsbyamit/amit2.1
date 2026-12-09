import { useState } from 'react'
import PageHeader from '../components/ui/PageHeader'
import Button from '../components/ds/Button'
import NextUp from '../components/case/NextUp'
import { nextResource } from '../data/sequence'
import { copyText } from '../hooks/useLocalState'

const why = [
  { t: 'To improve the work', d: 'A critique is judged by what changes afterwards, not by how it felt in the room.' },
  { t: 'To test the thinking', d: 'It checks whether the design solves the stated problem for the stated person.' },
  { t: 'To share a standard', d: 'Repeated well, it teaches a team what good looks like, and why.' },
]

const steps = [
  { n: '01', name: 'Frame', min: 5, who: 'Presenter', d: 'State the problem, the person, the constraints and the stage of the work. Say what feedback you want and what is not up for discussion.', ask: ['What is this for, and who is it for?', 'What decision am I trying to make?', 'What would not help right now?'] },
  { n: '02', name: 'Clarify', min: 3, who: 'Everyone', d: 'Ask questions to understand, not to suggest. Hold opinions until the next step.', ask: ['What did you try and drop?', 'What is the riskiest assumption?', 'Where does a person start and finish?'] },
  { n: '03', name: 'React', min: 7, who: 'Critics', d: 'Say what you see and what it does to you, in the order a person would meet it. Describe before you judge.', ask: ['What do I notice first?', 'Where did I hesitate or get lost?', 'What is working that we should keep?'] },
  { n: '04', name: 'Reason', min: 8, who: 'Critics', d: 'Tie each point to the goal, the person or a principle. A reaction without a reason is an opinion.', ask: ['How does this help or block the goal?', 'What would the person expect here?', 'Which principle or evidence supports this?'] },
  { n: '05', name: 'Decide', min: 7, who: 'Presenter, with the facilitator', d: 'The presenter sorts feedback into change, test and leave, and says why. Name the next step and who owns it.', ask: ['What will change before the next review?', 'What do we need to test?', 'What are we choosing to leave?'] },
]

const giving = [
  'Speak to the work, not the person.',
  'Describe what you see before you say what you think.',
  'Say who it affects and how: the person using it, the team building it, the business.',
  'Offer a reason with every point, and a question where you do not have an answer.',
  'Separate what is wrong from what you would do differently.',
  'Hold back taste unless it is tied to the goal.',
]
const receiving = [
  'Listen for the problem behind each suggestion, not the suggestion itself.',
  'Write down what you hear and do not defend it in the room.',
  'Ask for an example when a comment is vague.',
  'You decide what changes. Say what you will change, test or leave, and why.',
  'Thank people for the ones that are hard to hear.',
]
const patterns = [
  { bad: 'The solution session', fix: 'Critics start designing in the room. Return to the problem and ask what they saw.' },
  { bad: 'The loudest voice', fix: 'Ask everyone to write reactions first, then read them out together.' },
  { bad: 'Taste as verdict', fix: '"I do not like it" gets a follow-up: what does it do to the goal or the person?' },
  { bad: 'Critique with no owner', fix: 'End with a named decision-maker and a next step, or it was a conversation.' },
  { bad: 'Everything at once', fix: 'Say what stage the work is at, so you get feedback on structure early and on detail late.' },
]

const template = `DESIGN CRITIQUE

PRESENTER:
WORK AND STAGE:
PROBLEM AND PERSON:
CONSTRAINTS:
FEEDBACK WANTED:
NOT UP FOR DISCUSSION:

REACTIONS (what I see, in order)
-

REASONS (tied to the goal, the person or a principle)
-

DECISIONS
Change:
Test:
Leave (and why):

NEXT STEP AND OWNER:`

/** Design Critique: a five-step framework for giving and getting critique. */
export default function DesignCritiquePage() {
  const [copied, setCopied] = useState(false)
  return (
    <>
      <PageHeader mark="persona" label="Resources · Frameworks" title="Design Critique." subtitle="A framework for giving and getting critique: set the frame, react, reason, then decide what changes."
        image="/images/about/works-focus.webp" imagePosition="45% 34%" mono imageAlt="Amit explaining a flow diagram on a screen" />

      <section className="section-y hairline-top">
        <div className="container-site">
          <p className="home-label text-body-lg text-ink-3 mb-6">What critique is for</p>
          <ul className="grid md:grid-cols-3 gap-x-10 gap-y-8">
            {why.map(w => <li key={w.t}><h2 className="text-title text-ink">{w.t}</h2><p className="text-body text-ink-2 mt-2">{w.d}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="section-y hairline-top">
        <div className="container-site">
          <p className="home-label text-body-lg text-ink-3 mb-6">The five steps</p>
          <h2 className="text-display-l text-ink max-w-measure-xl">Frame, clarify, react, reason, decide.</h2>
          <p className="text-body-lg text-ink-2 mt-5 max-w-measure-xl">A thirty minute session. The time on each step is a guide: spend more on the step the work needs.</p>
          <ol className="mt-12">
            {steps.map(s => (
              <li key={s.n} className="hairline-top py-8 grid md:grid-cols-12 gap-x-8 gap-y-4">
                <div className="md:col-span-3"><span className="text-label text-ink-3">{s.n}</span><h3 className="text-heading text-ink mt-2">{s.name}</h3><p className="text-label text-ink-3 mt-3">{s.min} min · {s.who}</p></div>
                <p className="md:col-span-5 text-body text-ink-2">{s.d}</p>
                <ul className="md:col-span-4 flex flex-col gap-2 text-body-sm text-ink-3">{s.ask.map(a => <li key={a}>{a}</li>)}</ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-y hairline-top">
        <div className="container-site grid md:grid-cols-2 gap-x-16 gap-y-12">
          <div>
            <p className="home-label text-body-lg text-ink-3 mb-6">Giving critique</p>
            <ul className="flex flex-col gap-3">{giving.map(g => <li key={g} className="flex gap-3 text-body text-ink-2"><span aria-hidden className="text-ink-3">-</span>{g}</li>)}</ul>
          </div>
          <div>
            <p className="home-label text-body-lg text-ink-3 mb-6">Getting critique</p>
            <ul className="flex flex-col gap-3">{receiving.map(g => <li key={g} className="flex gap-3 text-body text-ink-2"><span aria-hidden className="text-ink-3">-</span>{g}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section-y hairline-top">
        <div className="container-site">
          <p className="home-label text-body-lg text-ink-3 mb-6">When it goes wrong</p>
          <ul>{patterns.map(p => (
            <li key={p.bad} className="hairline-top py-6 grid md:grid-cols-[1fr_2fr] gap-x-10 gap-y-2"><h3 className="text-title text-ink">{p.bad}</h3><p className="text-body text-ink-2">{p.fix}</p></li>
          ))}</ul>
        </div>
      </section>

      <section className="section-y hairline-top">
        <div className="container-site">
          <p className="home-label text-body-lg text-ink-3 mb-6">A template to start from</p>
          <pre className="card !p-6 text-body-sm text-ink-2 whitespace-pre-wrap overflow-x-auto" style={{ fontFamily: 'var(--font-mono, ui-monospace, monospace)' }}>{template}</pre>
          <div className="mt-6"><Button variant="secondary" onClick={async () => { setCopied(await copyText(template)); setTimeout(() => setCopied(false), 1800) }}>{copied ? 'Copied' : 'Copy the template'}</Button></div>
        </div>
      </section>
      <NextUp link={nextResource('/resources/design-critique')} />
    </>
  )
}
