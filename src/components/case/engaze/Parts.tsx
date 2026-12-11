import { useEffect, useRef, useState, type ReactNode } from 'react'
import Tabs from '../../ds/Tabs'

/** Building blocks for the Engaze story. Everything uses the site tokens; the product screens are the real ones, cropped. */
const frame = { borderColor: 'var(--line-1)' }
const strong = { borderColor: 'var(--line-2)' }
const B = import.meta.env.BASE_URL
export const shot = (n: string) => `${B}images/case-studies/engaze-screens/${n}.webp`
export const hcm = (n: string) => `${B}images/case-studies/engaze-hcm/${n}.webp`

/** A section inside a chapter: one step below the chapter. Its name, a heading-size headline, a few paragraphs, then the evidence. */
export function Sec({ n, name, title, paras, size = 'support', children }: { n: string; name: string; title: string; paras?: string[]; size?: 'hero' | 'support' | 'compact'; children?: ReactNode }) {
  return (
    <div className={size === 'compact' ? 'mt-s80 md:mt-24' : 'mt-24 md:mt-32'} id={`s${n}`}>
      <p className="text-label text-ink-3">{name}</p>
      <h3 className="text-heading text-white mt-3 max-w-3xl" style={{ textWrap: 'balance' }}>{title}</h3>
      {paras && <div className="flex flex-col gap-4 mt-5 max-w-measure-xl">{paras.map(p => <p key={p} className="text-body text-ink-2">{p}</p>)}</div>}
      {children && <div className="mt-12">{children}</div>}
    </div>
  )
}

export function Tag({ children, tone = 'plain' }: { children: ReactNode; tone?: 'plain' | 'signal' }) {
  return <span className={tone === 'signal' ? 'tag text-signal-ink' : 'tag'}>{children}</span>
}

/** A real product screen, framed. */
export function Phone({ src, alt, caption, tag }: { src: string; alt: string; caption: string; tag?: string }) {
  return (
    <figure className="m-0 min-w-0">
      <div className="rounded-3 overflow-hidden border" style={strong}><img src={src} alt={alt} loading="lazy" decoding="async" className="ui-shot block w-full h-auto" /></div>
      <figcaption className="mt-3">
        {tag && <p className="text-label text-signal-ink">{tag}</p>}
        <p className="text-body-sm text-ink-2 mt-1">{caption}</p>
      </figcaption>
    </figure>
  )
}

/* 01 · Product facts */
export function Facts({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="grid grid-cols-2 md:grid-cols-4 gap-6 hairline-top pt-8 max-w-5xl">
      {rows.map(([k, v]) => <div key={k}><dt className="text-overline text-ink-3">{k}</dt><dd className="text-title mt-2 text-white">{v}</dd></div>)}
    </dl>
  )
}

/* 02 · Ecosystem: employee, Engaze, the capabilities and systems underneath */
export function Ecosystem() {
  const Arrow = () => <svg viewBox="0 0 40 12" className="hidden md:block w-10 shrink-0 text-ink-3" aria-hidden="true"><path d="M0 6h36M31 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
  return (
    <figure className="m-0" aria-label="Employee, Engaze, then the HCM capabilities and existing systems">
      <div className="flex flex-col md:flex-row md:items-stretch gap-4 md:gap-5">
        <div className="rounded-3 border p-6 md:w-48 shrink-0 bg-surface-1 flex flex-col justify-center" style={frame}>
          <p className="text-label text-ink-3">Starts here</p>
          <p className="text-title text-white mt-2">Employee</p>
          <p className="text-body-sm text-ink-2 mt-2">Asks in their own words.</p>
        </div>
        <div className="self-center"><Arrow /></div>
        <div className="rounded-3 p-6 md:flex-1 bg-signal text-signal-on flex flex-col justify-center">
          <p className="text-label opacity-70">The experience layer</p>
          <p className="text-title mt-2">Engaze</p>
          <p className="text-body mt-2 opacity-90">One conversation: find, understand, generate, visualise and act.</p>
        </div>
        <div className="self-center"><Arrow /></div>
        <div className="flex flex-col gap-4 md:flex-1">
          <div className="rounded-3 border p-6 bg-surface-1 flex-1" style={frame}>
            <p className="text-label text-ink-3">Underneath</p>
            <p className="text-title text-white mt-2">HCM capabilities</p>
            <p className="text-body-sm text-ink-2 mt-2">The modules the suite already has.</p>
          </div>
          <div className="rounded-3 border p-6 bg-surface-1 flex-1" style={frame}>
            <p className="text-label text-ink-3">Underneath</p>
            <p className="text-title text-white mt-2">Existing systems</p>
            <p className="text-body-sm text-ink-2 mt-2">Connected to, never replaced.</p>
          </div>
        </div>
      </div>
      <figcaption className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="card"><p className="text-label text-signal-ink">Shipped</p><p className="text-body text-ink-2 mt-2">The employee-experience module: the assistant employees talk to, tested with employees.</p></div>
        <div className="card"><p className="text-label text-ink-3">Design vision</p><p className="text-body text-ink-2 mt-2">The wider HCM direction, shown later and marked each time it appears.</p></div>
      </figcaption>
    </figure>
  )
}

/* 03 · The disconnect between how employees ask and how the suite is built */
const ASKS = ['How many leave days do I have?', 'Show my CTC breakup', 'Which tax regime is better for me?', 'Any new trainings for me?', 'What benefits do I have?']
const MODULES = ['HRIS', 'Compensation and Benefits', 'Learning and Development', 'Performance Management', 'Employee Relations Management']
export function Disconnect({ problems }: { problems: [string, string][] }) {
  return (
    <div>
      <div className="grid md:grid-cols-[1fr_auto_1fr] gap-4 md:gap-8 items-stretch">
        <div className="rounded-3 border p-6 bg-surface-1" style={frame}>
          <p className="text-label text-signal-ink">What an employee asks</p>
          <ul className="list-none p-0 mt-4 flex flex-col gap-3">{ASKS.map(a => <li key={a} className="text-body text-white rounded-3 px-4 py-3 bg-surface-2">{a}</li>)}</ul>
        </div>
        <div className="hidden md:flex items-center text-ink-3 text-label" aria-hidden="true">vs</div>
        <div className="rounded-3 border p-6" style={frame}>
          <p className="text-label text-ink-3">Where the answers live</p>
          <ul className="list-none p-0 mt-4 flex flex-col gap-3">{MODULES.map(m => <li key={m} className="text-body text-ink-2 rounded-3 px-4 py-3 border" style={frame}>{m}</li>)}</ul>
        </div>
      </div>
      <p className="text-body text-ink-3 mt-4">Everyday questions on one side. The modules that hold the answers on the other.</p>
      {problems.length > 0 && <ol className="grid md:grid-cols-3 gap-4 mt-12 list-none p-0">
        {problems.map(([t, d]) => (
          <li key={t} className="card"><p className="text-title text-white">{t}</p><p className="text-body text-ink-2 mt-3">{d}</p></li>
        ))}
      </ol>}
    </div>
  )
}

/* 04 · Principles as a connected chain */
const PRINCIPLES: [string, string, string][] = [
  ['Trust', 'Sources and confidence on every answer.', 'An employee can see where an answer comes from and how sure the assistant is before acting on it.'],
  ['Guidance', 'Suggest the next step, never a dead end.', 'Every reply offers a way forward, so nobody is left stranded.'],
  ['Discoverability', 'Capabilities surface in context.', 'The assistant shows what it can do at the moment it is useful, so nobody has to learn a menu.'],
  ['Cognitive simplicity', 'One decision per screen.', 'One decision at a time, in short turns that are easy to read on a phone.'],
  ['Continuity', 'The conversation follows you.', 'One thread carries the person between tasks and devices without starting over.'],
]
export function Principles() {
  return (
    <ol className="relative grid md:grid-cols-5 gap-4 list-none p-0">
      <i aria-hidden className="hidden md:block absolute left-0 right-0 hairline-top" style={{ top: 'var(--space-20)' }} />
      {PRINCIPLES.map(([t, line, d]) => (
        <li key={t} className="relative pt-0 md:pt-12">
          <span className="hidden md:block absolute top-s10 left-0 w-5 h-5 rounded-full bg-signal" aria-hidden="true" />
          <div className="card h-full">
            <p className="text-title text-white">{t}</p>
            <p className="text-body-sm text-signal-ink mt-2">{line}</p>
            <p className="text-body-sm text-ink-2 mt-3">{d}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

/* 06 · The interaction model and the shapes an answer can take */
const STEPS: [string, string][] = [
  ['Employee input', 'A request, in the employee’s words.'],
  ['Intent analysis', 'A language model works out what is being asked.'],
  ['Context and capability', 'Who is asking, and which capability can answer.'],
  ['Response generation', 'The answer is composed in the assistant’s voice.'],
  ['Employee outcome', 'Information, a draft, a view or a finished task.'],
]
const FORMS: [string, string][] = [
  ['Text', 'A policy answer with its source'],
  ['Image and card', 'Trainings with a picture and a due date'],
  ['Chart', 'Old and new tax regime, side by side'],
  ['Formatted view', 'Benefits, broken down'],
]
export function Interaction() {
  return (
    <div>
      <ol className="grid md:grid-cols-5 gap-3 list-none p-0 m-0">
        {STEPS.map(([t, d], i) => (
          <li key={t} className={`rounded-3 border p-5 ${i === 1 || i === 3 ? 'bg-surface-2' : 'bg-surface-1'}`} style={frame}>
            <p className="text-body text-white">{t}</p>
            <p className="text-body-sm text-ink-2 mt-1">{d}</p>
          </li>
        ))}
      </ol>
      <div className="grid md:grid-cols-[14rem_1fr] gap-4 md:gap-8 mt-10 items-start">
        <p className="text-label text-ink-3 pt-1">One request, several shapes of answer</p>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 list-none p-0 m-0">
          {FORMS.map(([t, d]) => <li key={t} className="rounded-3 border p-4" style={frame}><p className="text-body text-white">{t}</p><p className="text-body-sm text-ink-2 mt-1">{d}</p></li>)}
        </ul>
      </div>
    </div>
  )
}

/* 07 · Query taxonomy */
const TAXONOMY: { t: string; ex: string; out: string; demand: string }[] = [
  { t: 'Informational', ex: '“My leave balance”', out: 'A short answer with its source, or a card with the next step', demand: 'Accuracy and a visible source' },
  { t: 'Generative', ex: '“Write a feedback”', out: 'A draft the person can edit, send or discard', demand: 'The person stays in control of the words' },
  { t: 'Visualisation', ex: '“Show my CTC breakup”', out: 'A chart or a structured view of the person’s own data', demand: 'The right form for the data' },
  { t: 'Transactional', ex: '“Apply for leave”', out: 'A prepared form, a confirmation and a clear status', demand: 'Clarity, confirmation and a way to change course' },
  { t: 'Complex', ex: '“Evaluate old versus new tax regime for me”', out: 'A personalised comparison with the reasoning shown', demand: 'Context, personal data and an explanation' },
]
export function Taxonomy() {
  return (
    <ol className="grid md:grid-cols-5 gap-3 list-none p-0 m-0">
      {TAXONOMY.map((q) => (
        <li key={q.t} className="card flex flex-col gap-4">
          <p className="text-title text-white">{q.t}</p>
          <div><p className="text-overline text-ink-3">Example</p><p className="text-body-sm text-white mt-1">{q.ex}</p></div>
          <div><p className="text-overline text-ink-3">The answer</p><p className="text-body-sm text-ink-2 mt-1">{q.out}</p></div>
          <div><p className="text-overline text-signal-ink">What it demands</p><p className="text-body-sm text-ink-2 mt-1">{q.demand}</p></div>
        </li>
      ))}
    </ol>
  )
}

/* 08 · Archetypes, as written in the source */
const ARCH: { name: string; role: string; meta: string; needs: string[]; tasks: string[]; first: string }[] = [
  { name: 'Navin', role: 'New joiner', meta: '24 years, Software Developer', needs: ['Onboarding, networking, links and policies', 'Easy and findable'], tasks: ['Onboarding: company policies, documents, benefits information, team intro, training modules', 'Community building: messaging, forums and social groups', 'Knowing the organisation’s policies'], first: 'Onboarding and policies' },
  { name: 'Esha', role: 'Experienced employee', meta: '38 years, Sr. Dev Lead', needs: ['Links, policies, performance tracking and feedback requests in no time', 'Easy and quick processes'], tasks: ['Performance management: tracking goals, receiving feedback, requesting development opportunities', 'Learning and development: online courses, certifications and career development'], first: 'Performance and learning' },
  { name: 'Manoj', role: 'Manager and executive', meta: '48 years, Sr. Delivery Manager', needs: ['Performance management and the feedback process', 'Team management and staffing'], tasks: ['Team management: setting goals, giving feedback, conducting reviews', 'Recruiting and onboarding: hiring, managing onboarding, assigning roles', 'Performance reporting'], first: 'Team management and reporting' },
]
export function Archetypes() {
  return (
    <ul className="grid md:grid-cols-3 gap-4 list-none p-0 m-0">
      {ARCH.map(a => (
        <li key={a.name} className="card flex flex-col gap-5">
          <div className="flex items-center gap-4">
            <span className="inline-block px-s20 py-s20 leading-none rounded-full bg-surface-3 text-title text-white shrink-0" aria-hidden="true">{a.name[0]}</span>
            <div><p className="text-title text-white">{a.name}</p><p className="text-body-sm text-ink-2">{a.role}</p><p className="text-caption text-ink-3">{a.meta}</p></div>
          </div>
          <div><p className="text-overline text-ink-3">Needs</p><ul className="mt-2 flex flex-col gap-2 list-disc pl-5 marker:text-ink-3">{a.needs.map(n => <li key={n} className="text-body-sm text-ink-2">{n}</li>)}</ul></div>
          <div><p className="text-overline text-ink-3">Primary tasks</p><ul className="mt-2 flex flex-col gap-2 list-disc pl-5 marker:text-ink-3">{a.tasks.map(n => <li key={n} className="text-body-sm text-ink-2">{n}</li>)}</ul></div>
          <div className="hairline-top pt-4 mt-auto"><p className="text-overline text-signal-ink">The assistant leads with</p><p className="text-body text-white mt-1">{a.first}</p></div>
        </li>
      ))}
    </ul>
  )
}

/* 09 · The persona framework: eight dimensions, with what each looks like in the product */
type Dim = { n: string; t: string; d: string; seen?: string }
const BANDS: { name: string; line: string; dims: Dim[] }[] = [
  { name: 'Who it is', line: 'Set once, before anything is written.', dims: [
    { n: '01', t: 'Identity', d: 'Name, role and one-line purpose. Who it serves, and in which situations they reach for it.', seen: 'Hi! I’m Engaze, your workplace bestie! Feel free to ask me anything, and also get things done.' },
    { n: '02', t: 'Personality', d: 'Three traits, each with what it is and what it avoids. Warm and brief, for example.', seen: 'Aw, you’re making me blush! Always here to lend a hand.' },
  ] },
  { name: 'How it speaks', line: 'Tone and words, moment by moment.', dims: [
    { n: '03', t: 'Voice', d: 'Tone for each moment: greeting, answering, bad news, error. Sentence length, how it addresses the person, punctuation and emoji.', seen: 'I’m sorry to hear that.' },
    { n: '04', t: 'Vocabulary', d: 'Words it uses and words it never uses, including the terms the organisation uses for its own things.', seen: 'I’ll apply for the leave on your behalf.' },
  ] },
  { name: 'How it behaves', line: 'What it does when it matters.', dims: [
    { n: '05', t: 'Conversation pattern', d: 'How it opens, asks a clarifying question, confirms before acting and closes.', seen: 'Here is the form. Please review it and confirm if everything is correct.' },
    { n: '06', t: 'Knowledge and limits', d: 'What it knows, what it never does, and what it says when it does not know.', seen: 'Responses generated by AI. Never share sensitive information.' },
    { n: '07', t: 'Failure and handover', d: 'How it apologises, when it hands over to a person, and what it passes along so nobody repeats themselves.' },
  ] },
  { name: 'How it is tested', line: 'The check for every later turn.', dims: [
    { n: '08', t: 'Sample turns', d: 'Three short exchanges in its voice: a simple answer, an action with confirmation, and a refusal.', seen: 'Shown in full in the next section.' },
  ] },
]
const REACH = ['Informational', 'Generative', 'Visualisation', 'Transactional', 'Complex']
export function PersonaFramework() {
  return (
    <figure className="m-0" aria-label="The persona framework: eight dimensions">
      <div className="rounded-3 bg-signal text-signal-on p-6 md:p-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div><p className="text-label opacity-70">The persona</p><p className="text-title mt-2 max-w-2xl">Eight dimensions, defined before the first dialogue was written.</p></div>
        <p className="text-body-sm opacity-90 max-w-sm">Each dimension below shows what it asks for, and a line from the product where it can be seen.</p>
      </div>
      <div className="grid lg:grid-cols-4 gap-4 mt-4">
        {BANDS.map((b) => (
          <section key={b.name} className="flex flex-col gap-4" aria-label={b.name}>
            <header className="px-1">
              <p className="text-label text-signal-ink">{b.name}</p>
              <p className="text-body-sm text-ink-3 mt-1">{b.line}</p>
            </header>
            {b.dims.map(d => (
              <article key={d.n} className="card flex flex-col gap-3 flex-1">
                <h4 className="text-title text-white m-0">{d.t}</h4>
                <p className="text-body-sm text-ink-2">{d.d}</p>
                {d.seen && <p className="text-body-sm text-white rounded-3 bg-surface-2 p-3 mt-auto"><span className="text-overline text-ink-3 block mb-1">In the product</span>{d.seen}</p>}
              </article>
            ))}
          </section>
        ))}
      </div>
      <figcaption className="mt-4 rounded-3 border border-dashed p-5 flex flex-col md:flex-row md:items-center gap-4" style={strong}>
        <p className="text-body text-white md:w-72 shrink-0">One persona, applied to every kind of request.</p>
        <ul className="flex flex-wrap gap-2 list-none p-0 m-0">{REACH.map(r => <li key={r}><Tag>{r}</Tag></li>)}</ul>
      </figcaption>
    </figure>
  )
}

/* 10 · The persona in three situations */
type Turn = { who: 'e' | 'g'; text: string }
const PRACTICE: { t: string; situation: string; turns: Turn[]; dims: string[]; note?: string }[] = [
  { t: 'A simple question', situation: 'Esha asks for her tasks.', turns: [
    { who: 'e', text: 'Show my to-dos for today.' },
    { who: 'g', text: 'Here are tasks due for you. A procurement request, a job requisition approval and a training on Gen AI essentials.' },
  ], dims: ['Voice', 'Vocabulary', 'Conversation pattern'] },
  { t: 'A request to take action', situation: 'Esha needs a sick day.', turns: [
    { who: 'e', text: 'I need a sick leave for today.' },
    { who: 'g', text: 'I’m sorry to hear that. I’ll apply for the leave on your behalf. What’s the reason?' },
    { who: 'g', text: 'Here is the form. Please review it and confirm if everything is correct.' },
  ], dims: ['Voice', 'Conversation pattern', 'Vocabulary'] },
  { t: 'A situation where it cannot help', situation: 'Esha asks for something outside what the assistant does.', turns: [
    { who: 'e', text: 'What rating will I get in my review?' },
    { who: 'g', text: 'I can’t predict ratings. I can show your goals and the feedback you have received so far. Shall I?' },
  ], dims: ['Knowledge and limits', 'Failure and handover', 'Voice'], note: 'An illustrative turn, written to show the persona at its limits.' },
]
export function PersonaInPractice() {
  return (
    <ol className="grid md:grid-cols-3 gap-4 list-none p-0 m-0">
      {PRACTICE.map((p) => (
        <li key={p.t} className="card flex flex-col gap-5">
          <div><p className="text-title text-white">{p.t}</p><p className="text-body-sm text-ink-3 mt-1">{p.situation}</p></div>
          <div className="flex flex-col gap-2">
            {p.turns.map((u, k) => (
              <p key={k} className={`text-body-sm rounded-3 px-4 py-3 max-w-[92%] ${u.who === 'e' ? 'bg-signal text-signal-on self-end' : 'bg-surface-2 text-white self-start'}`}>{u.text}</p>
            ))}
          </div>
          <div className="mt-auto hairline-top pt-4"><p className="text-overline text-ink-3">Persona dimensions at work</p><ul className="flex flex-wrap gap-2 mt-2 list-none p-0">{p.dims.map(d => <li key={d}><Tag tone="signal">{d}</Tag></li>)}</ul>{p.note && <p className="text-caption text-ink-3 mt-3">{p.note}</p>}</div>
        </li>
      ))}
    </ol>
  )
}

/* 11 · Two transactional flows, turn by turn */
type Beat = { who: 'e' | 'g'; text: string; step?: string; key?: boolean; aside?: string }
const FLOWS: Record<string, { label: string; beats: Beat[]; notes: string[] }> = {
  leave: { label: 'Apply for sick leave', beats: [
    { who: 'e', text: 'I need a sick leave for today.', step: 'Understand the request' },
    { who: 'g', text: 'I’m sorry to hear that. You don’t have to worry about anything. I’ll apply for the leave on your behalf. What’s the reason for your sick leave?', step: 'Clarify what is missing' },
    { who: 'e', text: 'I have a toothache and a swollen gum. I think I need to see a dentist.' },
    { who: 'g', text: 'That’s painful. You should get it checked as soon as possible. Do you have a dental appointment?' },
    { who: 'e', text: 'Yes, I do. I have it at 11 am.' },
    { who: 'g', text: 'OK, great. I’ll fill out the sick leave form for you. You just need to confirm the details and sign it electronically.', step: 'Prepare the action' },
    { who: 'g', text: 'Here is the form. Please review it and confirm if everything is correct.', step: 'Hand back a review', key: true, aside: 'The form appears in the thread, filled in. Confirm, edit or deny.' },
    { who: 'e', text: 'Reviews the form and confirms.', step: 'Seek confirmation', key: true },
    { who: 'g', text: 'Perfect. Your sick leave request is submitted. I’ll also notify your team and your people lead about your absence. Is that OK?', step: 'Close clearly' },
    { who: 'e', text: 'Yes, please do that. Thank you.' },
    { who: 'g', text: 'You’re welcome. I hope you feel better soon. Please let me know if you need anything else.' },
  ], notes: ['The first draft asked for a go-ahead in one line and had no review step.', 'The revised flow asks the reason, prepares the form and returns it for the person to check.', 'Edit and deny stay available at the confirmation.'] },
  address: { label: 'Update an address', beats: [
    { who: 'e', text: 'I need to update my address in the system.', step: 'Understand the request' },
    { who: 'g', text: 'Sure. What would you like to update?' },
    { who: 'e', text: 'Home address. I recently moved.' },
    { who: 'g', text: 'Got it. Your current address on file is shown. Is that right?', step: 'Confirm what is on file', key: true, aside: 'Yes and No buttons.' },
    { who: 'e', text: 'Yes.' },
    { who: 'g', text: 'To update your home address, I need some details. Can you tell me your new street address, city and state or province?', step: 'Clarify what is missing', aside: 'A dropdown opens. Choose a country, then a city. Other details are filled in automatically.' },
    { who: 'e', text: 'Enters the new details.' },
    { who: 'g', text: 'Here’s your new address: 123 Main Street, Anytown, California. Is that correct?', step: 'Seek confirmation', key: true, aside: 'Yes and No buttons.' },
    { who: 'e', text: 'Yes.' },
    { who: 'g', text: 'Done. I’ve verified your current address and updated it with your new information. The change will be reflected in our system within 24 hours, and you will receive a confirmation email shortly.', step: 'Close clearly', key: true },
    { who: 'g', text: 'Is there anything else I can help you with today?' },
  ], notes: ['The assistant confirms what is on file before changing it.', 'It confirms the new value again before submitting.', 'The outcome states what happens next and when.'] },
}
export function Dialogue() {
  const [v, setV] = useState('leave')
  const f = FLOWS[v]
  return (
    <Tabs label="Transactional flow" tabs={Object.entries(FLOWS).map(([id, x]) => ({ id, label: x.label }))} value={v} onChange={setV} variant="chip">
      <div className="grid lg:grid-cols-[1fr_20rem] gap-10 items-start">
        <ol className="list-none p-0 m-0 flex flex-col gap-3">
          {f.beats.map((b, i) => (
            <li key={`${v}-${i}`} className="grid sm:grid-cols-[10rem_1fr] gap-x-6 gap-y-1">
              <p className={`text-label pt-3 ${b.key ? 'text-signal-ink' : 'text-ink-3'}`}>{b.step ?? ''}</p>
              <div className={`flex flex-col ${b.who === 'e' ? 'items-end' : 'items-start'}`}>
                <p className={`text-body rounded-3 px-5 py-3 max-w-xl border ${b.who === 'e' ? 'bg-signal text-signal-on' : b.key ? 'bg-surface-2 text-white' : 'bg-surface-1 text-white'}`} style={{ borderColor: b.key && b.who === 'g' ? 'var(--signal-ink)' : 'transparent' }}>
                  <span className="text-overline opacity-70 block mb-1">{b.who === 'e' ? 'Esha' : 'Engaze'}</span>{b.text}
                </p>
                {b.aside && <p className="text-body-sm text-ink-3 mt-2 max-w-xl">{b.aside}</p>}
              </div>
            </li>
          ))}
        </ol>
        <aside className="card lg:sticky" style={{ top: 'var(--space-80)' }}>
          <p className="text-overline text-ink-3">What this flow gets right</p>
          <ul className="mt-4 flex flex-col gap-3 list-none p-0">{f.notes.map(n => <li key={n} className="text-body text-ink-2">{n}</li>)}</ul>
          <p className="text-caption text-ink-3 mt-6">Highlighted turns are the confirmation and review moments.</p>
        </aside>
      </div>
    </Tabs>
  )
}

/* 15 · Three layers of the experience */
const LAYERS: { t: string; items: string[] }[] = [
  { t: 'Interface', items: ['Familiar, accessible layout with a wide input area', 'Clear visual hierarchy toward the core function', 'One primary function, for ease and attention', 'Bold, clean and minimal, with subtle micro-animation'] },
  { t: 'Content', items: ['Greet the person and say what the assistant can do', 'One to three light sentences, at most three messages in a row', 'Menus, buttons or carousels to guide the conversation', 'Be brief, nudge for turn-taking, test what is written'] },
  { t: 'Experience', items: ['Help people achieve their goals', 'Engage naturally and personalise', 'Adapt to context with emotional intelligence', 'Stay consistent from turn to turn'] },
]
export function Layers() {
  return (
    <ol className="flex flex-col gap-3 list-none p-0 m-0">
      {LAYERS.map((l) => (
        <li key={l.t} className="card grid sm:grid-cols-[8rem_1fr] gap-4">
          <div><p className="text-title text-white">{l.t}</p></div>
          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 list-disc pl-5 marker:text-ink-3">{l.items.map(x => <li key={x} className="text-body-sm text-ink-2">{x}</li>)}</ul>
        </li>
      ))}
    </ol>
  )
}

/** The six roles of the wider vision, as plain labels. */
export function RoleChips({ roles }: { roles: string[] }) {
  return <ul className="flex flex-wrap gap-2 list-none p-0 m-0">{roles.map(r => <li key={r}><Tag>{r}</Tag></li>)}</ul>
}

/* The live prototype, embedded wide, with the moments of one conversation beneath it. Picking a moment jumps the prototype there. */
const MOMENTS: { t: string; kind: string; d: string }[] = [
  { t: 'The HCM home', kind: 'Context', d: 'A bento overview of leave, pay, tasks and learning, with Engaze one tap away at the bottom right.' },
  { t: 'Companion opens', kind: 'Discoverability', d: 'A greeting over the page, two things worth a look today, and four questions that fit where you are.' },
  { t: 'Checks', kind: 'Understanding', d: 'Engaze checks the balance, the policy and who to tell, and shows its work.' },
  { t: 'Proposal', kind: 'Transactional', d: 'The leave is prepared with the policy and the people who will be told. Nothing happens until it is applied.' },
  { t: 'Applied', kind: 'Transactional', d: 'One tap applies it. The balance behind the panel updates, and an undo stays open for a short while.' },
  { t: 'Maximised', kind: 'Generative', d: 'Expanded into the workspace: history, the same thread, and what Engaze can see and remembers. A drafted out-of-office follows.' },
  { t: 'Turned on', kind: 'Confirmation', d: 'A plain confirmation of what is now on, and until when. Minimise to return to the page.' },
]
export function ProtoFlow() {
  const ref = useRef<HTMLIFrameElement>(null)
  const [cur, setCur] = useState(0)
  useEffect(() => {
    const on = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || e.source !== ref.current?.contentWindow) return
      if (e.data?.type === 'engaze:step' && Number.isInteger(e.data.step)) setCur(e.data.step)
    }
    window.addEventListener('message', on)
    return () => window.removeEventListener('message', on)
  }, [])
  const go = (i: number) => { setCur(i); ref.current?.contentWindow?.postMessage({ type: 'engaze:goto', step: i }, window.location.origin) }
  return (
    <div className="flex flex-col gap-8">
      <figure className="m-0 w-full">
        <div className="rounded-3 overflow-hidden border bg-white ez-frame" style={strong}>
          <iframe ref={ref} src={`${B}prototypes/engaze/?embed=1`} title="Engaze, interactive prototype" loading="lazy" className="block w-full h-full border-0" />
        </div>
        <figcaption className="text-body-sm text-ink-3 mt-3">Live prototype. Tap a prompt, type a question, or pick a moment below.</figcaption>
      </figure>
      <ol className="list-none p-0 m-0 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8" aria-label="Moments in the conversation">
        {MOMENTS.map((m, i) => (
          <li key={m.t} className="hairline-top">
            <button type="button" onClick={() => go(i)} aria-current={cur === i ? 'step' : undefined} className={`w-full text-left py-5 flex flex-col gap-1 transition-colors ${cur === i ? 'text-white' : 'text-ink-2 hover:text-white'}`}>
              <span className={`text-label ${cur === i ? 'text-signal-ink' : 'text-ink-3'}`}>{m.kind}</span>
              <span className="text-title block">{m.t}</span>
              <span className="text-body-sm text-ink-2 block">{m.d}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}

/** A heading one step below a section: used for the parts inside each of the three layers. */
export function Sub({ label, title, paras, children }: { label?: string; title: string; paras?: string[]; children?: ReactNode }) {
  return (
    <div className="mt-s80 first:mt-0">
      {label && <p className="text-label text-ink-3">{label}</p>}
      <h4 className="text-title text-white mt-2 max-w-3xl">{title}</h4>
      {paras && <div className="flex flex-col gap-3 mt-3 max-w-measure-xl">{paras.map(p => <p key={p} className="text-body text-ink-2">{p}</p>)}</div>}
      {children && <div className="mt-8">{children}</div>}
    </div>
  )
}

/* How a task turns into a ticket, from the research. */
const CHAIN: [string, string][] = [
  ['A task in mind', 'Apply for a day off, check pay, find a policy.'],
  ['A hunt across modules', 'Each answer lives in a different product, with its own menu and words.'],
  ['The task is not found', 'The software was built for the people who configure it.'],
  ['A ticket is filed', 'The question goes to HR, and the employee waits.'],
]
export function Chain() {
  return (
    <ol className="grid md:grid-cols-4 gap-3 list-none p-0 m-0">
      {CHAIN.map(([t, d], i) => (
        <li key={t} className={`rounded-3 border p-5 relative ${i === CHAIN.length - 1 ? 'bg-surface-2' : 'bg-surface-1'}`} style={i === CHAIN.length - 1 ? { borderColor: 'var(--signal-ink)' } : frame}>
          <p className={`text-label ${i === CHAIN.length - 1 ? 'text-signal-ink' : 'text-ink-3'}`}>Step {i + 1}</p>
          <p className="text-title text-white mt-2">{t}</p>
          <p className="text-body-sm text-ink-2 mt-2">{d}</p>
        </li>
      ))}
    </ol>
  )
}

/* Competition benchmarking: the count, the gap it showed, and how typical suites compare with the stance we took. */
export function Benchmark({ rows }: { rows: [string, string, string][] }) {
  return (
    <div className="grid lg:grid-cols-[18rem_1fr] gap-10 items-start">
      <div className="card">
        <p className="text-display-l text-white">45+</p>
        <p className="text-body text-ink-2 mt-3">Conversational and generative AI products evaluated before the direction was set.</p>
        <p className="text-body text-white mt-6 hairline-top pt-4">What most of them lacked: a persona defined up front.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-0">
          <thead><tr className="text-label text-ink-3"><th className="py-3 pr-4 font-normal">Where it shows</th><th className="py-3 pr-4 font-normal">Typical suites</th><th className="py-3 font-normal text-signal-ink">The stance we took</th></tr></thead>
          <tbody>{rows.map(([k, a, b]) => <tr key={k} className="hairline-top align-top"><td className="py-4 pr-4 text-body text-white">{k}</td><td className="py-4 pr-4 text-body-sm text-ink-2">{a}</td><td className="py-4 text-body-sm text-white">{b}</td></tr>)}</tbody>
        </table>
        <p className="text-caption text-ink-3 mt-3">A design hypothesis, drawn from the benchmark.</p>
      </div>
    </div>
  )
}

/* Three directions, one chosen. */
const DIRECTIONS: { t: string; d: string; why: string; pick?: boolean }[] = [
  { t: 'Tidy each module', d: 'Better menus and search inside every product.', why: 'Each product gets easier, and the employee still has to know which one holds the answer.' },
  { t: 'An assistant in each module', d: 'A chatbot or a summarise button added product by product.', why: 'Nothing is shared between them: not the context, not the trust, not the person.' },
  { t: 'One companion above them all', d: 'A single conversation that sits over the modules and connects to the systems underneath.', why: 'It starts from the task, so the employee never has to learn how HR is organised.', pick: true },
]
export function Directions() {
  return (
    <ol className="grid md:grid-cols-3 gap-4 list-none p-0 m-0">
      {DIRECTIONS.map((x, i) => (
        <li key={x.t} className={`rounded-3 border p-6 flex flex-col gap-3 ${x.pick ? 'bg-signal text-signal-on' : 'bg-surface-1'}`} style={x.pick ? { borderColor: 'transparent' } : frame}>
          <p className={`text-label ${x.pick ? 'opacity-70' : 'text-ink-3'}`}>{x.pick ? 'The direction we chose' : `Direction ${i + 1}`}</p>
          <p className={`text-title ${x.pick ? '' : 'text-white'}`}>{x.t}</p>
          <p className={`text-body-sm ${x.pick ? 'opacity-90' : 'text-ink-2'}`}>{x.d}</p>
          <p className={`text-body-sm mt-auto pt-4 hairline-top ${x.pick ? '' : 'text-ink-3'}`}>{x.why}</p>
        </li>
      ))}
    </ol>
  )
}

/* The content layer, as written on the team's guidelines board. */
const CONTENT_RULES: [string, string][] = [
  ['Greet, then offer', 'Say hello and give an overview of what the assistant can do.'],
  ['Light and short', 'One to three light sentences, and at most three messages in a row.'],
  ['Informative, but brief', 'Cut every word that does not help the person reach the goal.'],
  ['Guide with controls', 'Menus, buttons and carousels steer the conversation.'],
  ['Nudge, don’t burden', 'Invite the next turn without pushing.'],
  ['Don’t monopolise', 'Ask, and let the person opt in.'],
]
export function ContentRules() {
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 list-none p-0 m-0">
      {CONTENT_RULES.map(([t, d]) => <li key={t} className="card"><p className="text-title text-white">{t}</p><p className="text-body-sm text-ink-2 mt-2">{d}</p></li>)}
    </ul>
  )
}

/* The shipped journey, screen by screen, across the full width. */
const JOURNEY: [string, string, string][] = [
  ['greeting', 'Greeting and prompts', 'The first screen offers ideas, not a blank box.'],
  ['todos-ask', 'A question', 'Esha asks for her to-dos.'],
  ['tasks', 'Informational', 'What is due, with dates and areas.'],
  ['trainings-ask', 'A follow-up', 'Any new trainings?'],
  ['trainings', 'Informational, as cards', 'Assigned and recommended learning.'],
  ['benefits', 'Visualisation', 'Benefits ranked, then explained.'],
  ['draft-email', 'Generative', 'A leave email to send or discard.'],
  ['upload', 'Transactional', 'Tickets uploaded, the amount read.'],
  ['reimbursed', 'Done', 'Claim filed, with a ticket to track.'],
]
export function Journey() {
  return (
    <figure className="m-0">
      <ol className="flex gap-4 overflow-x-auto list-none p-0 m-0 pb-4 snap-x" aria-label="The shipped conversation, screen by screen">
        {JOURNEY.map(([n, t, d], i) => (
          <li key={n} className="snap-start shrink-0 w-48 md:w-auto md:flex-1 md:min-w-0">
            <div className="rounded-3 overflow-hidden border" style={strong}><img src={shot(n)} alt={`${t}: ${d}`} loading="lazy" decoding="async" className="ui-shot block w-full h-auto" /></div>
            <p className="text-label text-ink-3 mt-3">{String(i + 1).padStart(2, '0')}</p>
            <p className="text-body-sm text-white mt-1">{t}</p>
            <p className="text-caption text-ink-3 mt-1">{d}</p>
          </li>
        ))}
      </ol>
      <figcaption className="text-body-sm text-ink-3 mt-2">The module that shipped, in the order an employee meets it.</figcaption>
    </figure>
  )
}

/* One prototype, one question per kind of interaction. Picking a kind asks that question live. */
const KINDS: { id: string; t: string; ask: string; d: string }[] = [
  { id: 'balance', t: 'Informational', ask: 'My leave balance', d: 'A short answer from her own data, with the rule that matters next.' },
  { id: 'ctc', t: 'Visualisation', ask: 'Show my CTC breakup', d: 'Pay, broken down into a view she can read at a glance.' },
  { id: 'feedback', t: 'Generative', ask: 'Write a feedback for Arjun', d: 'A draft she can shorten, copy or rewrite. The words stay hers.' },
  { id: 'leave', t: 'Transactional', ask: 'I need a sick leave for today.', d: 'Checks first, then a prepared leave that only happens when she applies it.' },
  { id: 'tax', t: 'Complex', ask: 'Compare the tax regimes for me', d: 'A comparison with her numbers, and the reasoning shown.' },
]
export function KindsLive() {
  const ref = useRef<HTMLIFrameElement>(null)
  const [cur, setCur] = useState('')
  const go = (id: string) => { setCur(id); ref.current?.contentWindow?.postMessage({ type: 'engaze:ask', go: id }, window.location.origin) }
  return (
    <div className="grid lg:grid-cols-[minmax(0,1fr)_26rem] gap-8 lg:gap-16 items-start">
      <ol className="list-none p-0 m-0 flex flex-col" aria-label="Kinds of interaction">
        {KINDS.map(k => (
          <li key={k.id} className="hairline-top">
            <button type="button" onClick={() => go(k.id)} aria-pressed={cur === k.id} className={`w-full text-left py-4 flex flex-col gap-1 transition-colors ${cur === k.id ? 'text-white' : 'text-ink-2 hover:text-white'}`}>
              <span className={`text-label ${cur === k.id ? 'text-signal-ink' : 'text-ink-3'}`}>{k.t}</span>
              <span className="text-body block">“{k.ask}”</span>
              <span className="text-body-sm text-ink-3 block">{k.d}</span>
            </button>
          </li>
        ))}
      </ol>
      <figure className="m-0 w-full max-w-md mx-auto lg:sticky" style={{ top: 'var(--space-120)' }}>
        <div className="rounded-3 overflow-hidden border ez-solo" style={strong}>
          <iframe ref={ref} src={`${B}prototypes/engaze/?embed=1&solo=1`} title="Engaze companion, interactive prototype" loading="lazy" className="block w-full h-full border-0" />
        </div>
        <figcaption className="text-body-sm text-ink-3 mt-3">Pick a kind of question, or type your own. Illustrative data.</figcaption>
      </figure>
    </div>
  )
}
