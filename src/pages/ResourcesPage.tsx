import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import PageHeader from '../components/ui/PageHeader'
import Button from '../components/ds/Button'
import { useContact } from '../components/contact/ContactProvider'
import { hubSections } from '../data/resourceHub'
import { MentoringPictogram, ResourcesPictogram, PracticePictogram, StackPictogram, BooksPictogram } from './grow/GrowPictograms'

const grid = { backgroundImage: 'linear-gradient(var(--on-field-strong) 1px, transparent 1px), linear-gradient(90deg, var(--on-field-strong) 1px, transparent 1px)', backgroundSize: '20px 20px' }
const art: Record<string, ReactNode> = { grow: <MentoringPictogram />, frameworks: <ResourcesPictogram />, playbooks: <PracticePictogram />, 'ai-stack': <StackPictogram />, 'design-books': <BooksPictogram /> }
const tones: Record<string, string> = { grow: 'var(--field-cobalt)', frameworks: 'var(--field-teal)', playbooks: 'var(--field-graphite)', 'ai-stack': 'var(--field-plum)', 'design-books': 'var(--field-cobalt)' }

/** Resources is one page with five places to go: the same pattern as Leadership. */
export default function ResourcesPage() {
  const { open } = useContact()
  return (
    <>
      <PageHeader
        label="Resources"
        title="A practitioner's toolkit. A knowledge vault."
        subtitle="Frameworks, playbooks, writing and mentoring, built from years of experimentation, workshops, mentoring conversations and enterprise design challenges."
        image="/images/about/practice-focus.webp" imagePosition="58% 29%" mono imageAlt="Amit working through an exercise with designers at a workshop table"
      />
      <section className="section-y hairline-top">
        <div className="container-site">
          <ul className="grid md:grid-cols-6 gap-5 md:gap-6">
            {hubSections.map((s, k) => (
              <motion.li key={s.id} className={k < 3 ? 'md:col-span-2' : 'md:col-span-3'} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-5%' }} transition={{ duration: 0.5, delay: k * 0.08 }}>
                <Link to={s.to} className="group card !p-0 flex flex-col h-full overflow-hidden hover:bg-surface-1 transition-colors">
                  <div className="relative h-64 md:h-72 overflow-hidden" style={{ background: tones[s.id] }}>
                    <div className="absolute inset-0 opacity-[0.07]" style={grid} />
                    <span className="absolute left-5 top-4 font-mono text-t-tiny tracking-overline uppercase" style={{ color: 'var(--on-field-accent)' }}>{String(k + 1).padStart(2, '0')} / {String(hubSections.length).padStart(2, '0')}</span>
                    <div className="absolute inset-0 grid place-items-center pg-motif transition-transform duration-slow group-hover:scale-[1.04]"><div className="pg-fig" style={{ aspectRatio: '120 / 70' }}>{art[s.id]}</div></div>
                  </div>
                  <div className="p-7 md:p-8 flex flex-col gap-3 flex-1 min-w-0">
                    <h2 className="text-heading text-ink break-words" style={{ fontWeight: 300 }}>{s.name}</h2>
                    <p className="text-body text-ink-2 max-w-measure-m">{s.line}</p>
                    <p className="text-label text-ink-3 group-hover:text-ink mt-auto pt-4">Open &rarr;</p>
                  </div>
                </Link>
              </motion.li>
            ))}
          </ul>
          <div className="hairline-top pt-16 mt-16 grid md:grid-cols-[2fr_1fr] gap-10 items-end">
            <div>
              <p className="text-overline text-ink-3 mb-4">Looking for something specific?</p>
              <p className="text-heading text-ink mb-3">Many of these came from real projects, workshops, mentoring conversations and community work.</p>
              <p className="text-body text-ink-2">If you need something particular, reach out.</p>
            </div>
            <div className="flex md:justify-end"><Button variant="secondary" onClick={() => open({ topic: 'other' })}>Get in touch</Button></div>
          </div>
        </div>
      </section>
    </>
  )
}
