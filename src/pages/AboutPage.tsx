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
import CompanyLogo from '../components/about/CompanyLogo'
import { stops } from '../data/aboutJourney'

const portrait = '/images/about/about-hero.webp'

/** One line to open the page. */
const OPENING = 'Design once shaped objects. Now it shapes judgement.'

/** About me, as written. */
const ABOUT_ME = 'Somewhere between code and creative instinct, I found design. It gave me a way to question assumptions, connect seemingly unrelated things, and turn ideas into something useful. I’ve spent my career looking beyond interfaces: at the behaviour behind an interaction, the business behind a product, and the systems behind an experience. That curiosity has shaped my journey across five organisations and continues to inform my work advancing Forward Deployed Design (FDD) within SAP’s central design team and building SAP Design Hub India, the design community at SAP Labs India.'

/** Ordered by who is speaking, leadership first (Amit, 7 Dec 2026): Stepan, Manjusha, Liz, then the rest. Each person appears once. */
const byName = (n: string) => [...colleagueTestimonials, ...clientTestimonials].find(t => t.name.startsWith(n))!
const inTheirWords = [byName('Stepan'), byName('Manjusha'), byName('Liz'), byName('Saran'), byName('Tej'), byName('Mitesh'), byName('Naveen'), quoteExcerpts.mayura]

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

export default function AboutPage() {
  return (
    <>
      {/* 1. Hero: portrait left, statement right */}
      <header className="pt-32 md:pt-40 pb-16 md:pb-24" id="opening">
        <div className="container-site grid-site gap-y-10 items-center">
          <figure className="col-span-4 md:col-span-5 m-0">
            <img src={portrait} alt="Amit Kumar Tiwari speaking at a design event" className="w-full rounded-3 object-cover" style={{ aspectRatio: '4 / 5', objectPosition: '50% 22%' }} />
          </figure>
          <div className="col-span-4 md:col-span-6 md:col-start-7">
            <p className="text-overline text-ink-3 mb-6">About</p>
            <h1 className="text-display-l text-ink" style={{ textWrap: 'balance' }}>{OPENING}</h1>
          </div>
        </div>
      </header>

      {/* 2. About me, set as type, with the resume */}
      <section className="section-y hairline-top" id="about-me" data-rail="About me">
        <div className="container-site grid-site gap-y-10 items-start">
          <div className="col-span-4 md:col-span-7 flex flex-col gap-8">
            <p className="text-overline text-ink-3">About me</p>
            <h2 className="text-heading text-ink" style={{ textWrap: 'balance' }}>{ABOUT_ME.split('. ')[0]}.</h2>
            <p className="text-body-editorial text-ink-2 max-w-measure-xl">{ABOUT_ME.slice(ABOUT_ME.indexOf('. ') + 2)}</p>
          </div>
          <div className="col-span-4 md:col-span-4 md:col-start-9 flex flex-col gap-6 md:pt-12">
            <a className="btn btn-primary self-start" href="/downloads/Amit-Kumar-Tiwari-Resume.pdf" download>Download Resume</a>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <a href="https://linkedin.com/in/amitkrt" target="_blank" rel="noopener noreferrer" className="text-label text-ink-3 hover:text-ink transition-colors tap-target">LinkedIn</a>
              <a href="https://medium.com/@amitkrt" target="_blank" rel="noopener noreferrer" className="text-label text-ink-3 hover:text-ink transition-colors tap-target">Medium</a>
              <a href="https://adplist.org/mentors/amit-kumar-tiwari" target="_blank" rel="noopener noreferrer" className="text-label text-ink-3 hover:text-ink transition-colors tap-target">ADPList</a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Journey: logo, designation, company, one line, three contributions, what changed */}
      <section className="section-y hairline-top" id="journey" data-rail="My journey">
        <div className="container-site">
          <SectionHeader label="My journey" title="Five organisations. One thread: making design matter." />
          <ol>
            {[...stops].reverse().map((c, i) => {
              const links = c.links ? [...(c.links.work ?? []), ...(c.links.articles ?? []), ...(c.links.reflections ?? [])] : []
              return (
                <motion.li key={c.when} className="grid md:grid-cols-[16rem_1fr] gap-x-8 gap-y-4 hairline-top py-10 md:py-12"
                  initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-8%' }} transition={{ duration: 0.6, delay: i === 0 ? 0 : 0.05 }}>
                  <div className="flex md:flex-col gap-4 items-start">
                    <CompanyLogo org={c.org} />
                    <div>
                      <p className="text-label text-ink-2">{c.when}</p>
                      {c.now && <p className="text-label text-signal-ink mt-1">Now</p>}
                    </div>
                  </div>
                  <div className="max-w-2xl">
                    <h3 className="text-title text-ink">{c.role}</h3>
                    <p className="text-body-sm text-ink-3 mt-1">{c.org}</p>
                    <p className="text-body-lg text-ink mt-4">{c.intro}</p>
                    <ul className="mt-5 flex flex-col gap-2 list-disc pl-5 marker:text-ink-3">{c.points.map(h => <li key={h} className="text-body-sm text-ink-2">{h}</li>)}</ul>
                    {c.changed && c.changed.length > 0 && (
                      <div className="mt-6 rounded-3 bg-surface-1 p-5 md:p-6">
                        <p className="text-overline text-ink-3">What changed under me</p>
                        <p className="text-body-sm text-ink mt-3">{c.changed[0]}</p>
                        {links.length > 0 && (
                          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                            {links.map(l => l.external
                              ? <a key={l.to} href={l.to} className="text-label text-ink-2 hover:text-ink underline-offset-4 hover:underline">{l.label} &rarr;</a>
                              : <Link key={l.to} to={l.to} className="text-label text-ink-2 hover:text-ink underline-offset-4 hover:underline">{l.label} &rarr;</Link>)}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </motion.li>
              )
            })}
          </ol>
        </div>
      </section>

      {/* 4. Impact stats */}
      <div data-rail="Impact"><ImpactSnapshot atlas={false} /></div>

      {/* 5. Career canvas */}
      <section className="section-y hairline-top" id="canvas" data-rail="Career canvas">
        <div className="container-site">
          <SectionHeader label="Career Canvas" title="A snapshot of the work, year by year." />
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
