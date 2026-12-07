import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SectionHeader from '../components/ds/SectionHeader'
import Button from '../components/ds/Button'
import { useContact } from '../components/contact/ContactProvider'
import type { ContactOptions } from '../lib/contact'
import Testimonials from '../components/sections/Testimonials'
import { colleagueTestimonials, clientTestimonials, quoteExcerpts } from '../data/testimonials'
import ImpactSnapshot from '../components/sections/ImpactSnapshot'
import CareerAtlasPreview from '../components/sections/CareerAtlasPreview'
import HumanSide from '../components/about/HumanSide'

const portrait = '/images/about/about-hero.webp'

/** One line to open the page. */
const OPENING = 'Design once shaped objects. Now it shapes judgement.'

/** About me, as written. */
const ABOUT_ME = 'Somewhere between code and creative instinct, I found design. It gave me a way to question assumptions, connect seemingly unrelated things, and turn ideas into something useful. I’ve spent my career looking beyond interfaces: at the behaviour behind an interaction, the business behind a product, and the systems behind an experience. That curiosity has shaped my journey across five organisations and continues to inform my work advancing Forward Deployed Design (FDD) within SAP’s central design team and building SAP Design Hub India, the design community at SAP Labs India.'

/** Each stop has three slots for links: work, articles and reflections. An empty slot shows nothing, so a link appears only once there is a page to open. */
type Slot = { label: string; to: string; external?: boolean }[]
type Links = { work?: Slot; articles?: Slot; reflections?: Slot }

/** The career, listed on the page newest first (the data below is oldest first): each stop with what it was about and the few things that mattered there. */
type Stop = { when: string; phase: string; role: string; org: string; intro: string; points: string[]; now?: boolean; links?: Links }
const stops: Stop[] = [
  { when: '2011 - 2014', phase: 'Early practice', role: 'Senior UX Designer', org: 'Infosys', intro: 'Building my foundations in UX across 20+ client engagements.', points: ['Ran the UX cycle end to end: interfaces, research and artefacts.', 'Learned interaction design on real client constraints.'] },
  { when: '2014 - 2015', phase: 'Founding lead', role: 'Creative UX Lead | Founding UX Lead', org: 'Photon Interactive', intro: 'The founding UX lead, creating digital experiences for e-commerce and other industries.', points: ['Built the UX capability from the start.', 'Brought research and analytics into the work.', 'Started a design culture in the team.'] },
  { when: '2015 - 2018', phase: 'Enterprise scale', role: 'Staff Product Designer', org: 'Hewlett Packard Enterprise', intro: 'Designing enterprise cloud experiences and strengthening design practices.', points: ['Led UX initiatives for the GreenLake cloud platform.', 'Contributed to the Grommet design system.', 'Set up DesignOps, design hiring and local communities of practice.'] },
  { when: '2018 - 2024', phase: 'Strategic leadership', role: 'User Experience Manager', org: 'Accenture Song', intro: 'Scaling UX capabilities, leading multidisciplinary teams and shaping complex B2B and B2C experiences.', points: ['Led the UX practice across B2B and B2C.', 'Led teams of 6 to 30 designers.', 'Founding member of the studio’s Generative AI and Conversational AI design capabilities.', 'Worked across experience strategy and product delivery.'],
    links: { work: [{ label: 'Engaze', to: '/craft/engaze/details' }, { label: 'Dynamic Network Manager', to: '/craft/dnetworx/details' }], articles: [{ label: 'Conversation Experience', to: '/resources/conversation-experience' }] } },
  { when: '2024 - Present', phase: 'AI-native era', role: 'Design Leader | User Experience Manager', org: 'SAP Labs', intro: 'Shaping connected enterprise experiences, exploring AI and agentic interactions, and contributing to SAP’s Suite-first direction.', points: ['AI-powered search and agentic experiences.', 'Driving design initiatives across enterprise products.', 'Leading SAP Design Hub India, a community of 250+ designers.', 'Curating Impulse India.'], now: true,
    links: { work: [{ label: 'Supplier Order Confirmations', to: '/craft/sap-agentic/details' }], articles: [{ label: 'Agentic Experience Handbook', to: '/axf/', external: true }], reflections: [{ label: 'Reflections', to: '/reflections' }] } },
]

/** Colleagues, clients and a mentee, mixed. Each person appears once: the short excerpts stand in for Mayura, Stepan and Mahesh. */
const inTheirWords = [quoteExcerpts.mayura, clientTestimonials[0], colleagueTestimonials[0], colleagueTestimonials[1], clientTestimonials[1], quoteExcerpts.mahesh, colleagueTestimonials[2], clientTestimonials[2], quoteExcerpts.stepan]

type Path = { label: string; body: string; cta: string } & ({ to: string } | { open: ContactOptions })
const paths: Path[] = [
  { label: 'Leadership opportunities', body: 'Building a product organisation or looking for design leadership?', cta: 'Let’s talk', open: { topic: 'work', message: 'Role and organisation:\n\nScope of the design team:\n\nWhat success looks like in the first year:\n' } },
  { label: 'Collaborations', body: 'Have an interesting challenge around product design, enterprise UX or AI?', cta: 'Explore a collaboration', open: { topic: 'collaboration', message: 'Organisation and role:\n\nWhat we are trying to achieve:\n' } },
  { label: 'Mentorship', body: 'Working through your next career move or figuring out what’s next for your design journey?', cta: 'Let’s connect', to: '/mentoring' },
  { label: 'Speaking & workshops', body: 'Let’s exchange ideas on design leadership, AI, product thinking and the future of design.', cta: 'Invite me', open: { topic: 'speaking', message: 'Event or organisation:\n\nDate and location:\n\nAudience and format:\n' } },
  { label: 'Just saying hello', body: 'A good question, an interesting perspective or even a healthy disagreement. Always welcome.', cta: 'Say hello', open: { topic: 'other' } },
]

function AboutContact() {
  const { open } = useContact()
  return (
    <section className="section-y hairline-top" id="contact">
      <div className="container-site">
        <SectionHeader label="Start a conversation" title="Have something interesting in mind? Let’s talk." intro="I’m always interested in good ideas, thoughtful conversations and challenges worth solving." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {paths.map((p, i) => (
            <motion.div key={p.label} className="card flex flex-col" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}>
              <h3 className="text-title text-ink mb-4">{p.label}</h3>
              <p className="text-body-sm text-ink-2 mb-8 flex-1">{p.body}</p>
              <div>{'to' in p ? <Button variant="secondary" to={p.to}>{p.cta}</Button> : <Button variant="secondary" onClick={() => open(p.open)}>{p.cta}</Button>}</div>
            </motion.div>
          ))}
        </div>
        <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10 hairline-top pt-8 mt-14">
          <div className="flex flex-wrap items-center gap-6">
            <a href="https://linkedin.com/in/amitkrt" target="_blank" rel="noopener noreferrer" className="text-label text-ink-3 hover:text-ink transition-colors tap-target">LinkedIn</a>
            <a href="https://medium.com/@amitkrt" target="_blank" rel="noopener noreferrer" className="text-label text-ink-3 hover:text-ink transition-colors tap-target">Medium</a>
            <a href="https://adplist.org/mentors/amit-kumar-tiwari" target="_blank" rel="noopener noreferrer" className="text-label text-ink-3 hover:text-ink transition-colors tap-target">ADPList</a>
            <a href="https://topmate.io/amitkrt" target="_blank" rel="noopener noreferrer" className="text-label text-ink-3 hover:text-ink transition-colors tap-target">Topmate</a>
          </div>
          <p className="text-label text-ink-3 md:ml-auto">Bengaluru, India · Open to global conversations</p>
        </div>
      </div>
    </section>
  )
}

function SlotRow({ name, items }: { name: string; items?: Slot }) {
  if (!items || items.length === 0) return null
  return (
    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
      <span className="text-overline text-ink-3 w-24 shrink-0">{name}</span>
      {items.map(l => l.external
        ? <a key={l.to} href={l.to} className="text-label text-ink hover:underline underline-offset-4">{l.label} &rarr;</a>
        : <Link key={l.to} to={l.to} className="text-label text-ink hover:underline underline-offset-4">{l.label} &rarr;</Link>)}
    </div>
  )
}

export default function AboutPage() {
  return (
    <>
      {/* 1. Opening thought */}
      <header className="pt-32 md:pt-44 pb-16 md:pb-24" id="opening">
        <div className="container-site">
          <p className="text-overline text-ink-3 mb-6">About</p>
          <h1 className="text-display-xl text-ink max-w-5xl" style={{ textWrap: 'balance' }}>{OPENING}</h1>
        </div>
      </header>

      {/* 2. About me */}
      <section className="section-y hairline-top" id="about-me" data-rail="About me">
        <div className="container-site grid-site gap-y-10 items-start">
          <figure className="col-span-4 md:col-span-4 m-0">
            <img src={portrait} alt="Amit Kumar Tiwari speaking at a design event" loading="lazy" className="w-full rounded-3 object-cover" style={{ aspectRatio: '4 / 5', objectPosition: '50% 22%' }} />
          </figure>
          <div className="col-span-4 md:col-span-7 md:col-start-6 flex flex-col gap-6">
            <p className="text-overline text-ink-3">About me</p>
            <p className="text-body-editorial text-ink">{ABOUT_ME}</p>
          </div>
        </div>
      </section>

      {/* 3. My journey */}
      <section className="section-y hairline-top" id="journey" data-rail="My journey">
        <div className="container-site">
          <SectionHeader label="My journey" title="Five organisations. One thread: making design matter." />
          <ol>
            {[...stops].reverse().map((c, i) => (
              <motion.li key={c.when} className="grid md:grid-cols-[14rem_1fr] gap-x-6 gap-y-3"
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-8%' }} transition={{ duration: 0.6, delay: i === 0 ? 0 : 0.05 }}>
                <div className="md:pr-6">
                  <p className="text-label text-ink-3">{c.when}</p>
                  <p className="text-overline text-signal-ink mt-2">{c.now ? `${c.phase} · Now` : c.phase}</p>
                </div>
                <div className="relative border-l pl-8 md:pl-10 pb-12" style={{ borderColor: i === stops.length - 1 ? 'transparent' : 'var(--line-2)' }}>
                  <span aria-hidden="true" className={`absolute -left-2 top-0.5 w-4 h-4 rounded-full border-2 ${c.now ? 'bg-signal border-signal' : 'bg-bg border-[var(--line-control)]'}`} />
                  <h3 className="text-title text-ink">{c.role}</h3>
                  <p className="text-body-sm text-ink-3 mt-1">{c.org}</p>
                  <p className="text-body text-ink-2 mt-4 max-w-2xl">{c.intro}</p>
                  <ul className="mt-4 flex flex-col gap-2 list-disc pl-5 marker:text-ink-3 max-w-2xl">{c.points.map(h => <li key={h} className="text-body-sm text-ink-2">{h}</li>)}</ul>
                  {c.links && (
                    <div className="mt-6 flex flex-col gap-2">
                      <SlotRow name="Work" items={c.links.work} />
                      <SlotRow name="Articles" items={c.links.articles} />
                      <SlotRow name="Reflections" items={c.links.reflections} />
                    </div>
                  )}
                </div>
              </motion.li>
            ))}
          </ol>
          <div className="mt-12">
            <a className="btn btn-ghost !px-0" href="/downloads/Amit-Kumar-Tiwari-CV.pdf" download>Download my CV</a>
          </div>
        </div>
      </section>

      {/* 4. Impact stats */}
      <div data-rail="Impact"><ImpactSnapshot atlas={false} /></div>

      {/* 5. Career canvas */}
      <section className="section-y hairline-top" id="canvas" data-rail="Career canvas">
        <div className="container-site">
          <SectionHeader label="Career canvas" title="A snapshot of the work, year by year." />
          <CareerAtlasPreview />
        </div>
      </section>

      {/* 6. The human side */}
      <section className="section-y hairline-top" id="human" data-rail="The human side">
        <div className="container-site">
          <SectionHeader label="The human side" title="Things that keep me grounded." />
          <HumanSide />
        </div>
      </section>

      {/* 7. Leads and clients */}
      <Testimonials rotate label="A little perspective from others" title="The work matters. The people matter more." intro={['Grateful for the people I’ve worked with, learned from, challenged and grown alongside.']} items={inTheirWords} />

      {/* 8. Contact */}
      <AboutContact />
    </>
  )
}
