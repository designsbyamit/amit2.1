import { useState } from 'react'
import PageHeader from '../components/ui/PageHeader'
import Button from '../components/ds/Button'
import NextUp from '../components/case/NextUp'
import { StrengthsArt, PassionArt, DemandArt } from '../components/illustrations/CareerCanvasArt'
import { nextResource } from '../data/sequence'
import { copyText, useLocalState } from '../hooks/useLocalState'

const signals = [
  { id: 'strengths', art: <StrengthsArt />, name: 'Strengths', sub: 'What your work shows', text: 'What your projects actually demonstrate, beyond what you would put on a CV: what you did, what came of it and what people said.',
    alone: 'You get very good at things nobody needs.', source: 'From your own projects: what you did, where, what it led to and the feedback you got. If the evidence is thin, say so.',
    prompts: ['Pick three projects. For each, what did you do, what came of it and what did people say?', 'What do colleagues ask you for, again and again?', 'Where is your evidence thin, and what would strengthen it?'] },
  { id: 'passion', art: <PassionArt />, name: 'Passion', sub: 'What energises you', text: 'The work that gives you energy, and the areas you would explore without being asked.',
    alone: 'You chase work that cannot be done yet, or that nobody is hiring for.', source: 'From how past projects felt and what pulls at you. It never replaces the evidence.',
    prompts: ['Which project gave you energy rather than taking it, and why?', 'What would you read about or try on a free weekend?', 'What do you avoid, even when you are good at it?'] },
  { id: 'demand', art: <DemandArt />, name: 'Market demand', sub: 'Where things are heading', text: 'Where hiring and skills are moving, and how exposed each direction is to AI and automation.',
    alone: 'You end up in work that drains you.', source: 'From dated, cited research by named sources, not from hunches.',
    prompts: ['Which directions are growing, and which are shrinking? Name your sources and their dates.', 'For each direction you like, how exposed is it to AI and automation?', 'Who is hiring for the skills you would need to add?'] },
]

const outputs = [
  { name: 'Design DNA', text: 'The patterns in how you work, drawn from your projects.' },
  { name: 'Sweet spot', text: 'Where strengths, energy and demand overlap.' },
  { name: 'Career possibilities', text: 'The directions that sweet spot opens up.' },
  { name: 'Growth roadmap', text: 'The next steps that move you along one of them.' },
]

const steps = [
  { n: '01', t: 'Bring your projects', d: 'Start from real work, not from a job title.' },
  { n: '02', t: 'Check what is picked up', d: 'Read the patterns back and correct what is missing or wrong.' },
  { n: '03', t: 'Choose a direction', d: 'Pick the possibility you want to test, and set the next step.' },
]

/** Career Canvas: the three-signal framework behind AlphaVector. */
export default function CareerCanvasPage() {
  const [sheet, setSheet] = useLocalState<Record<string, string>>('canvas.sheet', {})
  const [copied, setCopied] = useState(false)
  const text = ['MY CAREER CANVAS', '', ...signals.flatMap(s => [s.name.toUpperCase(), sheet[s.id] || '', '']), 'WHERE ALL THREE OVERLAP', sheet.overlap || ''].join('\n')
  return (
    <>
      <PageHeader mark="portfolio" label="Resources · Frameworks" title="Career Canvas." subtitle="Your experience holds more clues than you think. Three signals, read together, point to a direction you can act on."
        image="/images/about/works-focus.webp" imagePosition="45% 34%" mono imageAlt="Amit explaining a flow diagram on a screen" />

      <section className="section-y hairline-top">
        <div className="container-site">
          <p className="home-label text-body-lg text-ink-3 mb-6">What it looks at</p>
          <h2 className="text-display-l text-ink max-w-measure-xl">Your experience holds more clues than you think.</h2>
          <p className="text-body-lg text-ink-2 mt-6 max-w-measure-xl">Your projects tell a story. Your skills reveal patterns. Your interests point towards possibilities. And the industry offers hints about where things are heading. The Career Canvas brings all of it together so you can see the bigger picture.</p>
          <ul className="grid md:grid-cols-3 gap-x-8 gap-y-12 mt-14">
            {signals.map(s => (
              <li key={s.id} className="flex flex-col">
                {s.art}
                <h3 className="text-heading text-ink mt-6">{s.name}</h3>
                <p className="text-body text-ink mt-3">{s.sub}</p>
                <p className="text-body text-ink-2 mt-3">{s.text}</p>
                <details className="mt-6 hairline-top group">
                  <summary className="py-4 flex items-center justify-between cursor-pointer text-body text-ink list-none">Why you need all three<span aria-hidden className="text-ink-3 group-open:rotate-45 transition-transform duration-base">+</span></summary>
                  <p className="text-body text-ink-2 pb-3"><span className="text-ink">On its own: </span>{s.alone}</p>
                  <p className="text-body text-ink-3 pb-5">{s.source}</p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y hairline-top">
        <div className="container-site grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <p className="home-label text-body-lg text-ink-3 mb-6">How it works</p>
            <h2 className="text-display-l text-ink">Three steps, then a direction.</h2>
          </div>
          <ol className="md:col-span-7">
            {steps.map(s => (
              <li key={s.n} className="hairline-top py-6 grid grid-cols-[3rem_1fr] gap-4">
                <span className="text-label text-ink-3 pt-1">{s.n}</span>
                <div><h3 className="text-title text-ink">{s.t}</h3><p className="text-body text-ink-2 mt-2">{s.d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-y hairline-top">
        <div className="container-site">
          <p className="home-label text-body-lg text-ink-3 mb-6">What you walk away with</p>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {outputs.map((o, i) => (
              <li key={o.name} className="card flex flex-col gap-3"><span className="text-label text-ink-3">{String(i + 1).padStart(2, '0')}</span><h3 className="text-title text-ink">{o.name}</h3><p className="text-body-sm text-ink-2">{o.text}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y hairline-top">
        <div className="container-site">
          <p className="home-label text-body-lg text-ink-3 mb-6">Try it by hand</p>
          <h2 className="text-display-l text-ink max-w-measure-xl">Answer in your own words, one signal at a time.</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {signals.map(s => (
              <label key={s.id} className="card flex flex-col gap-3">
                <span className="text-title text-ink">{s.name}</span>
                <ul className="text-body-sm text-ink-3 flex flex-col gap-2">{s.prompts.map(p => <li key={p}>{p}</li>)}</ul>
                <textarea rows={7} value={sheet[s.id] || ''} onChange={e => setSheet(v => ({ ...v, [s.id]: e.target.value }))} className="mt-2 w-full rounded-2 border border-[color:var(--line-1)] bg-surface-0 p-3 text-body text-ink focus:outline-none focus:border-[color:var(--signal-ink)]" />
              </label>
            ))}
          </div>
          <label className="card flex flex-col gap-3 mt-6">
            <span className="text-title text-ink">Where do all three overlap?</span>
            <span className="text-body-sm text-ink-3">Read your three answers back. Write the one or two directions where strength, energy and demand all point the same way.</span>
            <textarea rows={4} value={sheet.overlap || ''} onChange={e => setSheet(v => ({ ...v, overlap: e.target.value }))} className="mt-2 w-full rounded-2 border border-[color:var(--line-1)] bg-surface-0 p-3 text-body text-ink focus:outline-none focus:border-[color:var(--signal-ink)]" />
          </label>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button variant="secondary" onClick={async () => { setCopied(await copyText(text)); setTimeout(() => setCopied(false), 1800) }}>{copied ? 'Copied' : 'Copy my canvas'}</Button>
            <span className="text-label text-ink-3">Saved in this browser only.</span>
          </div>
        </div>
      </section>

      <section className="section-y hairline-top">
        <div className="container-site">
          <div className="card !p-0 overflow-hidden grid md:grid-cols-[1.35fr_1fr]">
            <div className="relative min-h-full overflow-hidden"><img src="/images/alphavector-mockup.webp" alt="The AlphaVector portal on a laptop, showing the Strengths, Passion and Market demand signals" loading="lazy" className="ui-shot w-full h-full object-cover" /></div>
            <div className="p-7 md:p-12 flex flex-col justify-center gap-5">
              <p className="text-label text-ink-2">The Career Canvas, as a tool</p>
              <h2 className="text-display-l text-ink">AlphaVector</h2>
              <p className="text-body-lg text-ink-2 max-w-measure-m">AlphaVector reads your projects against the three signals and turns them into a direction and the next steps along it. It is free, with no sign-up.</p>
              <div className="pt-2"><Button variant="primary" href="https://alphavector.designsbyamit.com/" arrow>Try AlphaVector</Button></div>
            </div>
          </div>
        </div>
      </section>
      <NextUp link={nextResource('/resources/career-canvas')} />
    </>
  )
}
