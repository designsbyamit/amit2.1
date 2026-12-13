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
import { siteEssays } from '../data/essays'

type Kind = 'Essays' | 'Articles' | 'Stories'
type Topic = 'AI and the future of design' | 'Leadership' | 'Community and culture' | 'Craft and practice'
type Item = { id: string; kind: Kind; topic: Topic; when: string; tag: string; title: string; text: string; to?: string; href?: string; image?: string; motif?: Parameters<typeof StoryCover>[0]['motif']; tone?: 'cobalt' | 'teal' | 'plum' | 'graphite'; meta?: string }

const TOPICS: Topic[] = ['AI and the future of design', 'Leadership', 'Community and culture', 'Craft and practice']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const label = (when: string) => { const [y, m] = when.split('-'); return `${MONTHS[Number(m) - 1]} ${y}` }

/** Month of publication (YYYY-MM). Essays: their Medium dates. Stories and the case: when they went live on this site. */
const essayWhen: Record<string, string> = { 'design-leader-skills': '2023-06', 'ever-evolving-design': '2023-10', 'vedic-design-series': '2023-11', 'conversational-ux': '2024-05', 'ai-genai-framework': '2024-05', 'design-trends-2025': '2024-08' }
const essayTopic: Record<string, Topic> = { 'design-leader-skills': 'Leadership', 'ever-evolving-design': 'AI and the future of design', 'vedic-design-series': 'Craft and practice', 'conversational-ux': 'AI and the future of design', 'ai-genai-framework': 'AI and the future of design', 'design-trends-2025': 'AI and the future of design' }
const storyTopic: Record<string, Topic> = { 'story-co-creation': 'Craft and practice', 'story-first-team': 'Leadership', 'story-influence': 'Leadership', 'story-business-seat': 'Leadership', 'story-sap-community': 'Community and culture', 'story-design-culture': 'Community and culture' }
const monthNum = (s: string) => { const [m, y] = s.split(' '); return `${y}-${String(MONTHS.findIndex(x => m.startsWith(x)) + 1).padStart(2, '0')}` }

/** Every piece of writing on the site, in one place: essays on Medium, articles from the Library, and the leadership stories. */
export default function PerspectivesPage() {
  const [topic, setTopic] = useState<Topic | null>(null)
  const items = useMemo<Item[]>(() => [
    ...siteEssays.map<Item>(e => ({ id: e.slug, kind: 'Essays', topic: e.topic, when: e.when, tag: 'Essay', title: e.title, text: e.summary, to: `/perspectives/${e.slug}`, motif: 'beyond', tone: 'graphite', meta: `${e.minutes} min read` })),
    ...reflections.map<Item>(r => ({ id: r.id, kind: 'Essays', topic: essayTopic[r.id] ?? 'Craft and practice', when: essayWhen[r.id] ?? '2023-01', tag: r.category, title: r.title, text: r.excerpt, href: r.url, image: r.image, motif: 'influence', tone: 'cobalt', meta: 'Read on Medium' })),
    ...library.map<Item>(e => ({ id: e.slug, kind: 'Articles', topic: 'AI and the future of design', when: monthNum(e.published), tag: e.category, title: e.title, text: e.summary, to: `/learn/library/${e.slug}`, motif: 'path', tone: 'teal', meta: `${readMinutes(e)} min read` })),
    ...publishedStories.map<Item>(s => ({ id: s.id, kind: 'Stories', topic: storyTopic[s.id] ?? 'Leadership', when: '2026-11', tag: s.principle ?? 'Leadership story', title: s.title, text: s.lesson, to: `/leadership/stories/${storySlug(s)}`, motif: s.motif ?? 'culture', tone: s.tone ?? 'plum', meta: 'Read the story' })),
    ...cases.map<Item>(c => ({ id: c.slug, kind: 'Stories', topic: 'AI and the future of design', when: '2026-11', tag: 'Leadership story', title: c.title, text: c.lesson, to: `/leadership/cases/${c.slug}`, motif: 'culture', tone: 'teal', meta: 'Read the story' })),
  ].map((it, i) => ({ it, i })).sort((a, b) => b.it.when.localeCompare(a.it.when) || a.i - b.i).map(x => x.it), [])
  const shown = topic ? items.filter(i => i.topic === topic) : items
  return (
    <>
      <PageHeader
        label="Perspectives"
        title="Thinking out loud about where design goes next."
        subtitle="Essays, articles and stories on design, AI and leading design teams: the questions worth asking out loud."
        image="/images/about/perspectives-focus.webp" imagePosition="50% 34%" mono imageAlt="Amit sketching on paper at an exhibition"
      />
      <section className="section-y hairline-top" id="perspectives">
        <div className="container-site">
          <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Filter perspectives">
            <Chip pressed={topic === null} onClick={() => setTopic(null)}>All <span className="opacity-60">{items.length}</span></Chip>
            {TOPICS.map(k => <Chip key={k} pressed={topic === k} onClick={() => setTopic(topic === k ? null : k)}>{k} <span className="opacity-60">{items.filter(i => i.topic === k).length}</span></Chip>)}
          </div>
          <p className="text-label text-ink-3 mb-8 md:mb-10" aria-live="polite">{shown.length} {shown.length === 1 ? 'piece' : 'pieces'}{topic ? ` on ${topic.toLowerCase()}` : ', newest first'}</p>
          <ul className="grid md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
            {shown.map((it, i) => {
              const body = (
                <>
                  <div className="relative aspect-[16/10] overflow-hidden" style={{ background: 'var(--field-graphite)' }}>
                    {it.image
                      ? <img src={it.image} alt="" referrerPolicy="no-referrer" loading="lazy" className="w-full h-full object-cover transition-transform duration-slow group-hover:scale-[1.04]" />
                      : <StoryCover motif={it.motif!} tone={it.tone} ratio="16 / 10" className="!rounded-none h-full transition-transform duration-slow group-hover:scale-[1.03]" />}
                  </div>
                  <div className="p-7 md:p-8 flex flex-col gap-3 flex-1">
                    <div className="flex flex-wrap gap-2"><Tag>{it.kind}</Tag><Tag>{it.topic}</Tag><Tag>{label(it.when)}</Tag></div>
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
