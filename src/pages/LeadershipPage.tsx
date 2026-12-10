import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { NAMES } from '../data/ia'
import PageHeader from '../components/ui/PageHeader'
import Journey from '../components/sections/Journey'
import { ExperiencePictogram, CollectivePictogram, HiringPictogram } from '../components/ds/HubPictograms'
import type { ReactNode } from 'react'

const heroImg = '/images/about/leadership-focus.webp'
const grid = { backgroundImage: 'linear-gradient(var(--on-field-strong) 1px, transparent 1px), linear-gradient(90deg, var(--on-field-strong) 1px, transparent 1px)', backgroundSize: '20px 20px' }

const tiles: { to: string; title: string; text: string; tone: string; art: ReactNode }[] = [
  { to: '/leadership/stories', title: 'Experience', text: 'Moments that shaped how I lead: the conflicts, the first team, the community and the culture work.', tone: 'var(--field-cobalt)', art: <ExperiencePictogram /> },
  { to: '/community', title: 'Collective', text: 'The community initiatives, events and collaborations that extend the practice beyond organisational walls.', tone: 'var(--field-teal)', art: <CollectivePictogram /> },
  { to: '/leadership/kit', title: 'Leaders Kit', text: 'Leading Design, a hiring guide and a reading list for people who lead design teams.', tone: 'var(--field-graphite)', art: <HiringPictogram /> },
]

/** The pages under Leadership, as tiles: the same pattern as the Grow hub. */
function Tiles() {
  return (
    <section className="section-y hairline-top">
      <div className="container-site">
        <ul className="grid lg:grid-cols-2 gap-5 md:gap-6">
          {tiles.map((t, k) => (
            <motion.li key={t.to} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-5%' }} transition={{ duration: 0.5, delay: k * 0.08 }}>
              <Link to={t.to} className="group card !p-0 flex flex-col sm:flex-row h-full overflow-hidden hover:bg-surface-1 transition-colors">
                <div className="relative aspect-[16/10] sm:aspect-auto sm:min-h-72 sm:w-[56%] shrink-0 overflow-hidden" style={{ background: t.tone }}>
                  <div className="absolute inset-0 opacity-[0.07]" style={grid} />
                  <span className="absolute left-5 top-4 font-mono text-t-tiny tracking-overline uppercase" style={{ color: 'var(--on-field-accent)' }}>{String(k + 1).padStart(2, '0')} / {String(tiles.length).padStart(2, '0')}</span>
                  <div className="absolute inset-0 grid place-items-center pg-motif transition-transform duration-500 group-hover:scale-[1.04]"><div className="pg-fig" style={{ aspectRatio: '120 / 70' }}>{t.art}</div></div>
                </div>
                <div className="p-7 md:p-8 flex flex-col gap-3 flex-1">
                  <h2 className="text-heading text-ink" style={{ fontWeight: 300 }}>{t.title}</h2>
                  <p className="text-body text-ink-2 max-w-measure-m">{t.text}</p>
                  <p className="text-label text-ink-3 group-hover:text-ink mt-auto pt-4">Open &rarr;</p>
                </div>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}


export default function LeadershipPage() {
  return (
    <>
      <PageHeader
        mark="lead"
        label={NAMES.leadership}
        title="Design is a leadership practice."
        subtitle="The career arc, the philosophy, and what I've learned about making design matter inside large organizations, where influence is earned."
        image={heroImg} imagePosition="85% 36%"
        imageAlt="Amit Kumar Tiwari on stage"
      />
      <Journey />
      <Tiles />
    </>
  )
}
