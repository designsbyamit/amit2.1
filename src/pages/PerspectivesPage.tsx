import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageHeader from '../components/ui/PageHeader'
import Chip from '../components/ds/Chip'
import { Tag } from '../components/ds/Tag'
import StoryCover from '../components/ds/StoryCover'
import { reflections } from '../data/reflections'
import { library, readMinutes } from '../data/library'
import { publishedStories, storySlug } from '../data/leadership'
import { cases } from '../data/cases'

type Kind = 'Essays' | 'Articles' | 'Stories'
type Item = { id: string; kind: Kind; tag: string; title: string; text: string; to?: string; href?: string; image?: string; motif?: Parameters<typeof StoryCover>[0]['motif']; tone?: 'cobalt' | 'teal' | 'plum'; meta?: string }

const KINDS: Kind[] = ['Essays', 'Articles', 'Stories']

/** Every piece of writing on the site, in one place: essays on Medium, articles from the Library, and the leadership stories. */
export default function PerspectivesPage() {
  const [kind, setKind] = useState<Kind | null>(null)
  const items = useMemo<Item[]>(() => [
    ...reflections.map<Item>(r => ({ id: r.id, kind: 'Essays', tag: r.category, title: r.title, text: r.excerpt, href: r.url, image: r.image, motif: 'influence', tone: 'cobalt', meta: 'Read on Medium' })),
    ...library.map<Item>(e => ({ id: e.slug, kind: 'Articles', tag: e.category, title: e.title, text: e.summary, to: `/learn/library/${e.slug}`, motif: 'cocreate', tone: 'teal', meta: `${readMinutes(e)} min read · ${e.published}` })),
    ...publishedStories.map<Item>(s => ({ id: s.id, kind: 'Stories', tag: s.principle ?? 'Leadership story', title: s.title, text: s.lesson, to: `/leadership/stories/${storySlug(s)}`, motif: s.motif ?? 'culture', tone: s.tone ?? 'plum', meta: 'Read the story' })),
    ...cases.map<Item>(c => ({ id: c.slug, kind: 'Stories', tag: 'Leadership story', title: c.title, text: c.lesson, to: `/leadership/cases/${c.slug}`, motif: 'culture', tone: 'teal', meta: 'Read the story' })),
  ], [])
  const shown = kind ? items.filter(i => i.kind === kind) : items
  return (
    <>
      <PageHeader
        mark="notes"
        label="Perspectives"
        title="Thinking out loud about where design goes next."
        subtitle="Essays, articles and stories on design, AI and leading design teams: the questions worth asking out loud."
      />
      <section className="section-y hairline-top" id="perspectives">
        <div className="container-site">
          <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Filter perspectives">
            <Chip pressed={kind === null} onClick={() => setKind(null)}>All <span className="opacity-60">{items.length}</span></Chip>
            {KINDS.map(k => <Chip key={k} pressed={kind === k} onClick={() => setKind(kind === k ? null : k)}>{k} <span className="opacity-60">{items.filter(i => i.kind === k).length}</span></Chip>)}
          </div>
          <p className="text-label text-ink-3 mb-8 md:mb-10" aria-live="polite">{shown.length} {shown.length === 1 ? 'piece' : 'pieces'}{kind ? ` in ${kind}` : ''}</p>
          <ul className="grid md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
            {shown.map((it, i) => {
              const body = (
                <>
                  <div className="relative aspect-[16/9] overflow-hidden" style={{ background: 'var(--field-graphite)' }}>
                    {it.image
                      ? <img src={it.image} alt="" referrerPolicy="no-referrer" loading="lazy" className="w-full h-full object-cover transition-transform duration-slow group-hover:scale-[1.04]" />
                      : <StoryCover motif={it.motif!} tone={it.tone} ratio="16 / 9" className="!rounded-none h-full transition-transform duration-slow group-hover:scale-[1.03]" />}
                  </div>
                  <div className="p-7 md:p-8 flex flex-col gap-3 flex-1">
                    <div className="flex flex-wrap gap-2"><Tag>{it.kind}</Tag><Tag>{it.tag}</Tag></div>
                    <h2 className="text-title text-ink">{it.title}</h2>
                    <p className="text-body text-ink-2 max-w-measure-m line-clamp-4">{it.text}</p>
                    <p className="text-label text-ink-3 group-hover:text-ink mt-auto pt-4">{it.meta} &rarr;{it.href && <span className="sr-only"> (opens in a new tab)</span>}</p>
                  </div>
                </>
              )
              const cls = 'group card !p-0 flex flex-col h-full overflow-hidden hover:bg-surface-1 transition-colors'
              return (
                <motion.li key={it.id} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-5%' }} transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}>
                  {it.to ? <Link to={it.to} className={cls}>{body}</Link> : <a href={it.href} target="_blank" rel="noopener noreferrer" className={cls}>{body}</a>}
                </motion.li>
              )
            })}
          </ul>
        </div>
      </section>
    </>
  )
}
