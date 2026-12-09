import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageHeader from '../components/ui/PageHeader'
import ResourceCover from '../components/ds/ResourceCover'
import Button from '../components/ds/Button'
import AlphaVectorMock from '../components/illustrations/AlphaVectorMock'
import { hubById, type HubItem, type HubSection } from '../data/resourceHub'

function ItemCard({ item, index }: { item: HubItem; index: number }) {
  const soon = !item.to && !item.href
  const inner = (
    <>
      <ResourceCover title={item.title} kind={item.kind} motif={item.motif} tone={item.tone} index={index + 1} />
      <div className="pt-5 flex flex-col gap-2 flex-1">
        <h3 className={`text-title ${soon ? 'text-ink-2' : 'text-ink'}`}>{item.title}</h3>
        <p className="text-body-sm text-ink-2">{item.text}</p>
        <p className="text-label text-ink-3 group-hover:text-ink mt-auto pt-3">{soon ? 'Coming soon' : <>Open &rarr;</>}{item.href && !soon && <span className="sr-only"> (opens in a new tab)</span>}</p>
      </div>
    </>
  )
  const cls = 'group flex flex-col h-full'
  if (soon) return <div className={cls} style={{ opacity: 0.8 }}>{inner}</div>
  if (item.to) return <Link to={item.to} className={`${cls} transition-transform duration-base hover:-translate-y-1`}>{inner}</Link>
  return <a href={item.href} target="_blank" rel="noopener noreferrer" className={`${cls} transition-transform duration-base hover:-translate-y-1`}>{inner}</a>
}

/** A wide card of its own: the visual on the left, the words on the right. */
function FeatureCard({ item, count, total }: { item: HubItem; count: number; total: number }) {
  const f = item.feature!
  return (
    <div className="card !p-0 overflow-hidden grid md:grid-cols-[1.35fr_1fr]">
      <div className="relative min-h-full">
        <div style={{ aspectRatio: '16 / 10' }} className="w-full" />
        <AlphaVectorMock label={`${String(count).padStart(2, '0')} / ${String(total).padStart(2, '0')}`} />
      </div>
      <div className="p-7 md:p-12 flex flex-col justify-center gap-5">
        <p className="text-label text-ink-2">{f.label}</p>
        <h2 className="text-display-l text-ink">{item.title}</h2>
        <p className="text-body-lg text-ink-2 max-w-measure-m">{item.text}</p>
        <div className="pt-2"><Button variant="primary" href={item.href} arrow>{f.cta}</Button></div>
      </div>
    </div>
  )
}

/** One of the three Resources sections: everything in the section on one page. */
export default function ResourceSectionPage({ section }: { section: HubSection['id'] }) {
  const s = hubById[section]
  return (
    <>
      <PageHeader label={`Resources · ${s.name}`} title={s.title} subtitle={s.subtitle} image={s.image} imagePosition={s.imagePosition} mono imageAlt={s.imageAlt} />
      {s.groups.map((g, gi) => (
        <section key={g.name} className="section-y hairline-top" id={g.name.toLowerCase()}>
          <div className="container-site">
            {s.groups.length > 1 && (
              <div className="flex flex-col md:flex-row md:items-baseline gap-x-8 gap-y-2 mb-8 md:mb-10">
                <h2 className="text-display-l text-ink">{g.name}</h2>
                {g.line && <p className="text-body text-ink-2">{g.line}</p>}
              </div>
            )}
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
              {g.items.filter(it => !it.feature).map((it, i) => (
                <motion.li key={it.title} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-5%' }} transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}>
                  <ItemCard item={it} index={gi * 10 + i} />
                </motion.li>
              ))}
            </ul>
            {g.items.filter(it => it.feature).map(it => (
              <motion.div key={it.title} className="mt-12" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-5%' }} transition={{ duration: 0.5 }}>
                <FeatureCard item={it} count={g.items.indexOf(it) + 1} total={g.items.length} />
              </motion.div>
            ))}
          </div>
        </section>
      ))}
    </>
  )
}
