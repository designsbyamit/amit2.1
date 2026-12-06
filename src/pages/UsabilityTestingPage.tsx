import { useState } from 'react'
import { Link } from 'react-router-dom'
import Breadcrumb from '../components/ds/Breadcrumb'
import NextUp from '../components/case/NextUp'
import { Section, Head } from '../components/case/Chapter'
import { Sec } from '../components/case/engaze/Parts'
import { nextResource } from '../data/sequence'

const B = import.meta.env.BASE_URL
const D = (n: string) => `${B}downloads/usability/${n}`
const line1 = { borderColor: 'var(--line-1)' }
const line2 = { borderColor: 'var(--line-2)' }

type Mode = 'classic' | 'ai'

/* The standard System Usability Scale (John Brooke, 1986). Odd items are positive, even items negative. */
const SUS = [
  'I think that I would like to use this system frequently.',
  'I found the system unnecessarily complex.',
  'I thought the system was easy to use.',
  'I think that I would need the support of a technical person to be able to use this system.',
  'I found the various functions in this system were well integrated.',
  'I thought there was too much inconsistency in this system.',
  'I would imagine that most people would learn to use this system very quickly.',
  'I found the system very cumbersome to use.',
  'I felt very confident using the system.',
  'I needed to learn a lot of things before I could get going with this system.',
]
/* NASA Task Load Index (Hart and Staveland, 1988): six subscales. Raw TLX is their average. */
const TLX = [
  { t: 'Mental demand', q: 'How mentally demanding was the task?' },
  { t: 'Physical demand', q: 'How physically demanding was the task?' },
  { t: 'Temporal demand', q: 'How hurried or rushed was the pace of the task?' },
  { t: 'Performance', q: 'How successful were you in doing what you were asked? (0 is perfect)' },
  { t: 'Effort', q: 'How hard did you have to work to reach your level of performance?' },
  { t: 'Frustration', q: 'How insecure, discouraged, irritated, stressed or annoyed were you?' },
]

const STEPS: { t: string; classic: string[]; ai: string[]; prompt: string; check: string; file?: [string, string] }[] = [
  { t: 'Plan', file: ['usability-test-plan.md', 'Download the test plan template'],
    classic: ['Write objectives a finding can answer: navigation, effectiveness, usefulness, appearance, overall usability.', 'Choose summative or formative, moderated or not, remote or in person.', 'Write five to seven task scenarios with success criteria. Agree the plan with product and engineering.'],
    ai: ['Give an AI assistant your product context and goals; it drafts objectives, task scenarios and success criteria.', 'Ask it to flag any task whose wording leads the participant.'],
    prompt: 'You are a senior UX researcher. Product context: [context]. Goals: [goals]. Draft a usability test plan with objectives a finding can answer, 5 to 7 task scenarios in plain language with no hints, success criteria per task, a 60 minute session outline, NASA-TLX after each task and SUS at the end. Flag any task that leads the participant.',
    check: 'You own the objectives. Rewrite any scenario that sounds like your product team talking.' },
  { t: 'Recruit',
    classic: ['Five to eight people per user group usually surface most problems; more if you need tighter numbers.', 'Match your archetypes: role, experience, how often they use the product.', 'Write a screener and agree the incentive.'],
    ai: ['Let AI draft the screener, with disqualifying answers and no questions that reveal what you test.', 'Use it to draft the invitation and the consent wording in plain language.'],
    prompt: 'Write a screener for [archetype] that filters for [role, tools, frequency of use]. Include disqualifying answers, and avoid questions that reveal what we are testing.',
    check: 'Consent stays human: say plainly if recordings will be transcribed or summarised by AI.' },
  { t: 'Prepare', file: ['moderator-script.md', 'Download the moderator script and task cards'],
    classic: ['Write the moderator script: welcome, think-aloud briefing, warm-up questions, neutral prompts, close.', 'Prepare one card per task, a TLX sheet per task, and the SUS form.', 'Run a pilot with a colleague and fix confusing wording.'],
    ai: ['Ask AI to play a first-time participant and read your task cards back to you, pointing out wording that confuses or gives the answer away.'],
    prompt: 'Review these task scenarios as a first-time participant. Where would you be confused by the wording, and which ones give away the answer?',
    check: 'A pilot with a real person is still the test. The AI pilot only saves you a round.' },
  { t: 'Run',
    classic: ['About 60 minutes: welcome (8 to 10), tasks (25 to 30), summative feedback (5 to 10).', 'One moderator, one to three note takers, one participant.', 'NASA-TLX straight after each task; SUS at the very end, before any discussion.'],
    ai: ['Turn on transcription in your call tool so note takers can watch behaviour instead of typing.', 'After each session, have AI pull observed behaviour, quotes with timestamps and moments of hesitation per task.'],
    prompt: 'From this transcript, list observed behaviours, verbatim quotes with timestamps, and moments of hesitation or error for each task. Separate what the participant did from what they said. Do not interpret.',
    check: 'Moderate in person, every time. AI never runs the session or speaks to the participant.' },
  { t: 'Score', file: ['sus-scoring-sheet.csv', 'Download the SUS scoring sheet'],
    classic: ['SUS: for odd items subtract 1, for even items subtract the answer from 5, add up and multiply by 2.5. That gives 0 to 100.', 'Raw NASA-TLX: the average of the six subscales, 0 to 100, per task.', 'Note completion and time on task alongside the scores.'],
    ai: ['Paste the answers into the sheets; they score themselves. Use AI to compare tasks and spot the hardest subscale.'],
    prompt: 'Here are SUS answers per participant (1 to 5 for items 1 to 10). Score each with the standard method and show your working, then give the mean and range. Here are raw NASA-TLX ratings per task: give the raw TLX per task and the highest subscale for each.',
    check: 'Score one participant by hand and compare. If it differs, trust your hand.' },
  { t: 'Report', file: ['usability-report-template.md', 'Download the report template'],
    classic: ['Group observations into issues with evidence: how many participants, quotes, which task.', 'Rate severity and effort to fix, then agree owners.', 'Lead with a five-line summary; list what you fixed and what you chose not to, and why.'],
    ai: ['Have AI cluster observations into issues with counts and the strongest quote, then draft the report from your template.'],
    prompt: 'Group these observations into issues. For each: what happened, how many participants (of [n]), the strongest quote, and which task. Do not rate severity; list the evidence I need to rate it.',
    check: 'Severity and recommendations are judgement calls. Those stay with the team.' },
]

function band(s: number) { return s >= 80.3 ? 'Excellent' : s >= 68 ? 'Above average' : s >= 51 ? 'Below average' : 'Poor' }

function SusCalc() {
  const [a, setA] = useState<number[]>(Array(10).fill(0))
  const done = a.every(v => v > 0)
  const score = done ? a.reduce((s, v, i) => s + (i % 2 === 0 ? v - 1 : 5 - v), 0) * 2.5 : null
  return (
    <div className="rounded-3 border p-6 md:p-8 bg-surface-1" style={line1}>
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <p className="text-title text-white">System Usability Scale</p>
        <p className="text-body-sm text-ink-3">1 strongly disagree, 5 strongly agree</p>
      </div>
      <ol className="list-none p-0 m-0 mt-s30 flex flex-col">
        {SUS.map((q, i) => (
          <li key={q} className="hairline-top py-4 grid md:grid-cols-[1fr_auto] gap-3 items-center">
            <span className="text-body text-ink-2">{q}</span>
            <span className="flex gap-1" role="radiogroup" aria-label={q}>
              {[1, 2, 3, 4, 5].map(v => (
                <button key={v} type="button" role="radio" aria-checked={a[i] === v} onClick={() => setA(p => p.map((x, j) => (j === i ? v : x)))}
                  className={`w-10 h-10 rounded-full border text-body-sm transition-colors ${a[i] === v ? 'bg-white text-black' : 'text-ink-2 hover:text-white'}`} style={line2}>{v}</button>
              ))}
            </span>
          </li>
        ))}
      </ol>
      <div className="hairline-top pt-s30 flex flex-wrap items-center gap-6" aria-live="polite">
        <p className="text-display-l text-white">{score === null ? '?' : score}</p>
        <p className="text-body text-ink-2">{score === null ? `Answer all ten to see the score (${a.filter(Boolean).length} of 10).` : `${band(score)}. About 68 is average across products.`}</p>
        <button type="button" className="btn btn-secondary ml-auto" onClick={() => setA(Array(10).fill(0))}>Clear answers</button>
      </div>
    </div>
  )
}

function TlxCalc() {
  const [v, setV] = useState<number[]>(Array(6).fill(50))
  const raw = Math.round(v.reduce((s, x) => s + x, 0) / 6)
  const top = TLX[v.indexOf(Math.max(...v))].t
  return (
    <div className="rounded-3 border p-6 md:p-8 bg-surface-1" style={line1}>
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <p className="text-title text-white">NASA Task Load Index, for one task</p>
        <p className="text-body-sm text-ink-3">0 very low, 100 very high</p>
      </div>
      <div className="mt-s30 flex flex-col">
        {TLX.map((x, i) => (
          <label key={x.t} className="hairline-top py-4 grid md:grid-cols-[1fr_1fr_auto] gap-3 items-center">
            <span><span className="text-body text-white block">{x.t}</span><span className="text-body-sm text-ink-3">{x.q}</span></span>
            <input type="range" min={0} max={100} step={5} value={v[i]} onChange={e => setV(p => p.map((y, j) => (j === i ? +e.target.value : y)))} className="w-full" style={{ accentColor: 'rgb(var(--signal-rgb))' }} aria-label={x.t} />
            <span className="text-title text-white tabular-nums w-12 text-right">{v[i]}</span>
          </label>
        ))}
      </div>
      <div className="hairline-top pt-s30 flex flex-wrap items-center gap-6" aria-live="polite">
        <p className="text-display-l text-white">{raw}</p>
        <p className="text-body text-ink-2">Raw TLX for this task. The heaviest load is {top.toLowerCase()}.</p>
      </div>
    </div>
  )
}

function Steps({ mode }: { mode: Mode }) {
  const [open, setOpen] = useState<string>(STEPS[0].t)
  const [copied, setCopied] = useState('')
  return (
    <ol className="list-none p-0 m-0 flex flex-col">
      {STEPS.map((s, i) => {
        const on = open === s.t
        return (
          <li key={s.t} className="hairline-top">
            <button type="button" aria-expanded={on} onClick={() => setOpen(on ? '' : s.t)} className="w-full text-left py-6 flex items-center gap-6">
              <span className="text-label text-ink-3 w-16 shrink-0">Step {i + 1}</span>
              <span className="text-heading text-white flex-1">{s.t}</span>
              <span className="text-ink-3 text-title" aria-hidden="true">{on ? '−' : '+'}</span>
            </button>
            {on && (
              <div className="pb-s60 md:pl-24 grid lg:grid-cols-2 gap-8">
                <ul className="list-none p-0 m-0 flex flex-col">
                  {(mode === 'classic' ? s.classic : s.ai).map(t => <li key={t} className="hairline-top py-3 text-body text-ink-2">{t}</li>)}
                  {s.file && <li className="pt-4"><a className="btn btn-secondary" href={D(s.file[0])} download>{s.file[1]}</a></li>}
                </ul>
                {mode === 'ai' ? (
                  <div className="rounded-3 border p-6 bg-surface-1 flex flex-col gap-4" style={line1}>
                    <p className="text-label text-signal-ink">Prompt to start from</p>
                    <p className="text-body text-white">{s.prompt}</p>
                    <button type="button" className="btn btn-secondary self-start" onClick={() => { navigator.clipboard?.writeText(s.prompt).catch(() => {}); setCopied(s.t); setTimeout(() => setCopied(''), 1600) }}>{copied === s.t ? 'Copied' : `Copy the ${s.t.toLowerCase()} prompt`}</button>
                    <p className="text-body-sm text-ink-3 hairline-top pt-4"><span className="text-white">Human check: </span>{s.check}</p>
                  </div>
                ) : (
                  <div className="rounded-3 border p-6 flex flex-col gap-3" style={line1}>
                    <p className="text-label text-ink-3">Want it faster?</p>
                    <p className="text-body text-ink-2">The AI-assisted kit does the drafting for this step: {s.ai[0].charAt(0).toLowerCase() + s.ai[0].slice(1)}</p>
                  </div>
                )}
              </div>
            )}
          </li>
        )
      })}
    </ol>
  )
}

/** A formal usability testing kit: SUS and NASA-TLX, in a classic version and an AI-assisted version. */
export default function UsabilityTestingPage() {
  const [mode, setMode] = useState<Mode>('classic')
  return (
    <div className="bg-surface-0 min-h-screen">
      <section className="container-site pt-s120 pb-s80">
        <Breadcrumb items={[{ label: 'Resources', to: '/resources' }, { label: 'Usability testing kit' }]} />
        <p className="text-label text-ink-3 mt-s60">Toolkit · Research · Usability</p>
        <h1 className="text-display-xl text-white mt-s20 max-w-5xl">Formal usability testing, with SUS and NASA-TLX.</h1>
        <p className="text-body-lg text-ink-2 mt-s30 max-w-measure-xl">Prove that a design works for the people who will use it, with two measures every stakeholder can read: how hard each task was, and how usable the whole thing felt. Use the classic kit, or let AI take the drafting and sorting so you can spend your time with users.</p>
        <div className="mt-s40 inline-flex rounded-full border p-1" style={line2} role="tablist" aria-label="Kit version">
          {([['classic', 'Classic kit'], ['ai', 'AI-assisted kit']] as [Mode, string][]).map(([k, l]) => (
            <button key={k} role="tab" type="button" aria-selected={mode === k} onClick={() => setMode(k)} className={`rounded-full px-s30 py-s10 text-body transition-colors ${mode === k ? 'bg-white text-black' : 'text-ink-2 hover:text-white'}`}>{l}</button>
          ))}
        </div>
        <p className="text-body-sm text-ink-3 mt-s20">{mode === 'classic' ? 'Every step done by the team, with templates.' : 'The same steps, with prompts for an approved AI assistant and a human check at each one.'}</p>
      </section>

      <Section id="choose" rail="Pick the measure">
        <Head n={1} title="Pick the measure that answers your question." intro="SUS tells you how usable the whole product feels. NASA-TLX tells you which task is too heavy. Together they tell you what to fix first." />
        <div className="grid md:grid-cols-3 gap-4">
          {[
            ['SUS', 'System Usability Scale', 'Once, at the end of the session', 'Ten statements on a five-point scale. One score from 0 to 100 for the whole experience. About 68 is average.', 'Comparing versions, products or releases.'],
            ['NASA-TLX', 'Task Load Index', 'After every task', 'Six subscales from 0 to 100: mental, physical and temporal demand, performance, effort, frustration. Raw TLX is their average.', 'Finding which task, and which kind of load, needs work.'],
            ['Both', 'SUS and NASA-TLX', 'TLX per task, SUS at the end', 'The overall verdict and the evidence behind it, from the same sessions.', 'Summative tests before release, and stakeholder reviews.'],
          ].map(([k, t, when, what, best], i) => (
            <div key={k} className={`rounded-3 border p-6 md:p-8 flex flex-col gap-3 ${i === 2 ? 'bg-signal text-signal-on' : 'bg-surface-1'}`} style={i === 2 ? undefined : line1}>
              <p className={`text-heading ${i === 2 ? '' : 'text-white'}`}>{k}</p>
              <p className={`text-body-sm ${i === 2 ? 'opacity-80' : 'text-ink-3'}`}>{t} · {when}</p>
              <p className={`text-body ${i === 2 ? '' : 'text-ink-2'}`}>{what}</p>
              <p className={`text-body-sm mt-auto pt-4 border-t ${i === 2 ? 'opacity-90' : 'text-ink-2'}`} style={{ borderColor: i === 2 ? 'currentColor' : 'var(--line-1)' }}>Best for: {best}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="steps" raised rail="Run it">
        <Head n={2} title={mode === 'classic' ? 'Six steps, from plan to report.' : 'Six steps, with AI doing the drafting.'} intro={mode === 'classic' ? 'Open a step to see what to do, and download its template.' : 'Open a step for what AI can take on, a prompt to start from, and what must stay with you.'} />
        <Steps mode={mode} />
      </Section>

      <Section id="score" rail="Score it">
        <Head n={3} title="Score it while you read this." intro="Try both measures on your own product. Nothing you enter leaves this page." />
        <Sec n="s1" name="Overall" title="Ten statements, one score.">
          <SusCalc />
        </Sec>
        <Sec n="s2" name="Per task" title="Six kinds of load, one task at a time.">
          <TlxCalc />
        </Sec>
      </Section>

      <Section id="kit" raised rail="Download">
        <Head n={4} title="Take the kit with you." intro="Plain files you can open anywhere. The scoring sheets calculate as you type." />
        <ul className="list-none p-0 m-0 flex flex-col">
          {[
            ['usability-test-plan.md', 'Test plan', 'Objectives, measures, participants, session format, roles and outputs.'],
            ['moderator-script.md', 'Moderator script and task cards', 'Welcome, think-aloud briefing, neutral prompts, task card template, close.'],
            ['sus-scoring-sheet.csv', 'SUS scoring sheet', 'Eight participants, scored with the standard formula.'],
            ['nasa-tlx-sheet.csv', 'NASA-TLX sheet', 'Six subscales per task, raw TLX, completion and time on task.'],
            ['usability-report-template.md', 'Report template', 'Summary, method, scores, findings with evidence, what you fixed and what you did not.'],
            ['ai-prompt-pack.md', 'AI prompt pack', 'Seven prompts for the AI-assisted kit, with the human check for each.'],
          ].map(([f, t, d]) => (
            <li key={f} className="hairline-top py-5 grid md:grid-cols-[1fr_2fr_auto] gap-3 items-center">
              <span className="text-title text-white">{t}</span><span className="text-body text-ink-2">{d}</span>
              <a className="btn btn-secondary" href={D(f)} download>Download {t.toLowerCase()}</a>
            </li>
          ))}
        </ul>
        <div className="mt-s80 rounded-3 border p-6 md:p-8 bg-surface-1 grid md:grid-cols-[2fr_auto] gap-6 items-center" style={line1}>
          <div><p className="text-label text-ink-3">In practice</p><p className="text-title text-white mt-2">Eight sessions, six tasks, TLX after each one and SUS at the end.</p><p className="text-body text-ink-2 mt-2">This kit grew out of the summative test we ran for a telecom provider’s network management tool.</p></div>
          <Link className="btn btn-primary" to="/craft/dnetworx/details#validation">See how the network management test ran</Link>
        </div>
      </Section>

      <NextUp link={nextResource('/resources/usability-testing')} />
    </div>
  )
}
