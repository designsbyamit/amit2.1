import { useContact } from '../components/contact/ContactProvider'
import Testimonials from '../components/sections/Testimonials'
import Button from '../components/ds/Button'
import Card from '../components/ds/Card'
import SectionHeader from '../components/ds/SectionHeader'
import { menteeTestimonials } from '../data/testimonials'
import ResourceCover from '../components/ds/ResourceCover'

// The first sentence of Eshwar's review, verbatim, set large above the other reviews.
const eshwarFull = menteeTestimonials.find(t => t.name === 'Eshwar Venkatesan')
const eshwarLead = eshwarFull && { ...eshwarFull, quote: 'My session with Amit was one of the most outcome oriented and meaningful 1:1 conversations I have had in terms of my career outlook and my portfolio.' }

const ADPLIST = 'https://adplist.org/mentors/amit-kumar-tiwari'
const TOPMATE = 'https://topmate.io/amitkrt'

// From the ADPList "Impact at a glance" dashboard: 5,175 minutes (86 hours), 106 bookings, 4 countries.
const stats = [
  { value: '5,175', unit: '', label: 'Mentoring minutes' },
  { value: '106', unit: '', label: 'Sessions so far' },
  { value: '4', unit: '', label: 'Countries' },
]

const sessions = [
  {
    name: 'A 60 or 45 minute session',
    length: 'One-to-one · ADPList',
    body: 'A 60-minute mentorship session on your career, your craft and what to do next, or a 45-minute portfolio review with feedback on visual appeal, how the content is organised and how well it speaks to your audience. Bring a question, a decision or a piece of work.',
    cta: 'Book on ADPList',
    href: ADPLIST,
    variant: 'primary' as const,
  },
  {
    name: 'Coaching over weeks',
    length: 'Several sessions · Topmate',
    body: 'For designers moving towards leadership, or rebuilding a portfolio and a career story over several sessions, with goals set at the start and a plan we revisit together.',
    cta: 'Book on Topmate',
    href: TOPMATE,
    variant: 'secondary' as const,
  },
]

const templates: { id: string; title: string; motif: 'checklist' | 'loop' | 'phases' | 'spark'; tone: 'cobalt' | 'teal' | 'plum' | 'graphite'; use: string; prompts: string[] }[] = [
  {
    id: 'session-prep', title: 'Session prep sheet', motif: 'checklist', tone: 'cobalt',
    use: 'Fill it in before we meet, so the hour goes to decisions.',
    prompts: ['The one question I want answered by the end of the session', 'What I have already tried, and what happened', 'The work I am sharing (links) and what I want feedback on', 'What “useful” looks like for me after this call'],
  },
  {
    id: 'portfolio-review', title: 'Portfolio review checklist', motif: 'phases', tone: 'teal',
    use: 'Run your portfolio through it before a review or an application.',
    prompts: ['Who is this portfolio for, and what should they believe after five minutes?', 'Does each case study open with the problem, your role and the outcome?', 'Can someone skim it from headings and images alone?', 'Where do you show decisions and trade-offs, not only final screens?'],
  },
  {
    id: 'growth-map', title: 'One-year growth map', motif: 'loop', tone: 'plum',
    use: 'Set the direction first; we work backwards from it together.',
    prompts: ['Where I want to be in twelve months (role, skills, kind of work)', 'The gap between that and today, in three bullets', 'The next three moves, smallest first', 'Who can help, and what I will ask them'],
  },
  {
    id: 'portfolio-viz', title: 'Career Canvas', motif: 'spark', tone: 'graphite',
    use: 'Enter your projects once and visualise your career as a living story: range, depth and patterns.',
    prompts: ['Project name, year and your role', 'Type of work and the outcome you can evidence', 'Skills each project shows', 'What the picture says about the story you are telling'],
  },
]


export default function MentoringPage() {
  const { open } = useContact()
  return (
    <>
      <section className="relative" style={{ paddingTop: 'var(--header-h)' }}>
        <div className="container-site pt-14 md:pt-20 pb-14 md:pb-20">
          <p className="text-overline text-ink-3 mb-8">Mentoring &amp; coaching</p>
          <h1 className="sr-only">Mentoring and coaching with Amit Kumar Tiwari</h1>
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-y-10 gap-x-6 hairline-top pt-8">
            {stats.map(st => (
              <div key={st.label} className="flex flex-col gap-2">
                <dd className="text-display-l text-ink font-extralight tracking-tighter leading-none">{st.value}{st.unit && <span className="text-title text-ink-3 ml-2">{st.unit}</span>}</dd>
                <dt className="text-label text-ink-3">{st.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section-y hairline-top">
        <div className="container-site">
          <SectionHeader label="Sessions" title="Two ways to have a conversation." intro="Pick the hour that fits where you are." />
          <div className="grid md:grid-cols-2 gap-6">
            {sessions.map(x => (
              <Card key={x.name}>
                <div className="flex flex-col gap-4 h-full">
                  <p className="text-overline text-ink-3">{x.length}</p>
                  <h3 className="text-title text-ink">{x.name}</h3>
                  <p className="text-body-sm text-ink-2 flex-1">{x.body}</p>
                  <div className="pt-2"><Button variant={x.variant} href={x.href} arrow>{x.cta}</Button></div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y hairline-top">
        <div className="container-site">
          <SectionHeader label="Worksheets" title="Come prepared, leave with a plan." intro="Four worksheets I use with mentees. See what each one asks, then request the editable version by email." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {templates.map((tpl, i) => (
              <article key={tpl.id} className="card !p-0 overflow-hidden flex flex-col" aria-labelledby={`tpl-${tpl.id}`}>
                <div className="p-6 pb-0"><div className="max-w-note-s"><ResourceCover title={tpl.title} kind="Worksheet" motif={tpl.motif} tone={tpl.tone} index={i + 1} /></div></div>
                <div className="p-6 flex flex-col gap-4 flex-1">
                  <h3 id={`tpl-${tpl.id}`} className="text-title text-ink">{tpl.title}</h3>
                  <p className="text-body-sm text-ink-2">{tpl.use}</p>
                  <details className="group">
                    <summary className="cursor-pointer list-none flex items-center justify-between gap-3 text-body-sm text-ink hairline-top pt-4">
                      What it asks
                      <svg aria-hidden="true" viewBox="0 0 16 16" className="w-4 h-4 shrink-0 text-ink-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M3 8h10" /><path d="M8 3v10" className="group-open:opacity-0 transition-opacity" /></svg>
                    </summary>
                    <ol className="mt-4 flex flex-col gap-2.5">
                      {tpl.prompts.map((p, j) => <li key={j} className="flex gap-3 text-body-sm text-ink-2"><span className="text-label text-signal-ink pt-0.5">{String(j + 1).padStart(2, '0')}</span>{p}</li>)}
                    </ol>
                  </details>
                  <div className="mt-auto pt-2"><Button small variant="secondary" onClick={() => open({ topic: 'mentoring', subject: `Worksheet request - ${tpl.title}`, message: `Could you send me the “${tpl.title}” worksheet?` })}>Request a worksheet</Button></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Testimonials label="Mentee voices" title="What mentees say." lead={eshwarLead} items={menteeTestimonials.filter(t => t.name !== 'Eshwar Venkatesan')} />

    </>
  )
}
