import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { selectedWorks, leadershipItems, resourceItems, kitItems } from '../../data/ia'
import { hubById } from '../../data/resourceHub'
import { storyTitles } from '../../data/storyTitles'
import { casePath, caseIdFromSlug } from '../../data/caseSlugs'

/** One bar under the header on every inner page: where you are, a link back up the tree, and (on a section crumb)
 *  a menu of the pages next to this one. All routes are described here, in one place. */
type Sib = { label: string; to: string }
type Crumb = { label: string; to?: string; sibs?: Sib[]; leaf?: boolean }

const sibs = (xs: { label: string; to: string }[]): Sib[] => xs.filter(x => x.to).map(x => ({ label: x.label, to: x.to }))
const WORKS: Crumb = { label: 'Works', to: '/craft', sibs: selectedWorks.map(c => ({ label: storyTitles[c.id]?.name ?? c.shortTitle ?? c.title, to: casePath(c.id, '/details') })) }
const LEAD: Crumb = { label: 'Leadership', to: '/leadership', sibs: sibs(leadershipItems) }
const RES: Crumb = { label: 'Resources', to: '/resources', sibs: sibs(resourceItems) }
const KIT: Crumb = { label: 'Leaders Kit', to: '/leadership/kit', sibs: sibs(kitItems) }
const GROW: Crumb = { label: 'Grow', to: '/resources/grow', sibs: hubById.grow.groups[0].items.filter(x => x.to).map(x => ({ label: x.title, to: x.to! })) }
const AIF: Crumb = { label: 'Frameworks', to: '/resources/frameworks', sibs: hubById.frameworks.groups.flatMap(g => g.items).filter(x => x.to).map(x => ({ label: x.title, to: x.to! })) }
const PLAY: Crumb = { label: 'Playbooks and Toolkits', to: '/resources/playbooks' }
const PERSP: Crumb = { label: 'Perspectives', to: '/perspectives' }
const name = (slug: string) => { const id = caseIdFromSlug(slug); return storyTitles[id]?.name ?? selectedWorks.find(c => c.id === id)?.shortTitle }
const LEAF: Crumb = { label: '', leaf: true }

/** The trail for a path, or null where the bar is not shown. Where a page's own name is not known here the last crumb is read from its h1. */
export function trailFor(path: string): Crumb[] | null {
  const p = path.replace(/\/+$/, '') || '/'
  let m: RegExpMatchArray | null
  if (p === '/' || /^\/home-/.test(p) || /^\/labs\//.test(p) || p === '/admin') return null
  if (p === '/craft') return [{ ...WORKS, to: undefined }]
  if ((m = p.match(/^\/craft\/stories\/[^/]+$/))) return [WORKS, LEAF]
  if ((m = p.match(/^\/craft\/([^/]+)\/details$/))) return [WORKS, name(m[1]) ? { label: name(m[1])! } : LEAF]
  if ((m = p.match(/^\/craft\/([^/]+)\/film/))) return [WORKS, { label: name(m[1]) ?? 'Case study', to: `/craft/${m[1]}/details` }, { label: 'Film' }]
  if (p === '/leadership') return [{ ...LEAD, to: undefined }]
  if (p === '/leadership/stories') return [LEAD, { label: 'Experience' }]
  if (/^\/leadership\/stories\/[^/]+$/.test(p)) return [LEAD, { label: 'Experience', to: '/leadership/stories' }, LEAF]
  if (/^\/leadership\/cases\/[^/]+$/.test(p)) return [LEAD, LEAF]
  if (p === '/community') return [LEAD, { label: 'Collective' }]
  if (p === '/community/design-hub') return [LEAD, { label: 'Collective', to: '/community' }, { label: 'Design Hub India' }]
  if (p === '/leadership/kit') return [LEAD, { label: 'Leaders Kit' }]
  if (p === '/resources/leading-design') return [LEAD, KIT, { label: 'Leading Design' }]
  if (/^\/resources\/leading-design\/[^/]+$/.test(p)) return [LEAD, KIT, { label: 'Leading Design', to: '/resources/leading-design' }, LEAF]
  if (/^\/resources\/hiring/.test(p)) return [LEAD, KIT, LEAF]
  if (p === '/resources') return [{ ...RES, to: undefined }]
  if (p === '/resources/grow') return [RES, { label: 'Grow' }]
  if (p === '/resources/frameworks') return [RES, { label: 'Frameworks' }]
  if (p === '/resources/playbooks') return [RES, { label: 'Playbooks and Toolkits' }]
  if (p === '/resources/ai-stack') return [RES, { label: 'AI Stack' }]
  if (p === '/resources/design-books') return [RES, { label: 'Design Books' }]
  if (p === '/resources/ai-native-patterns/glossary') return [RES, AIF, { label: 'AI-Native Experience Framework', to: '/resources/ai-native-patterns' }, { label: 'Glossary' }]
  if (p === '/resources/ai-native-patterns') return [RES, AIF, LEAF]
  if (/^\/resources\/(dual-fluency|design-critique|career-canvas)$/.test(p)) return [RES, AIF, LEAF]
  if (/^\/resources\/(conversation-experience|usability-testing)$/.test(p)) return [RES, PLAY, LEAF]
  if ((m = p.match(/^\/resources\/[^/]+$/))) return [RES, LEAF]
  if (p === '/mentoring') return [RES, GROW, { label: 'Get mentored' }]
  if (p === '/perspectives') return [{ label: 'Perspectives' }]
  if (/^\/perspectives\/[^/]+$/.test(p)) return [PERSP, LEAF]
  if (p === '/learn/practice') return [RES, GROW, { label: 'Grow Your AI Acumen' }]
  if (/^\/learn\/practice\/[^/]+\/[^/]+$/.test(p)) return [RES, GROW, { label: 'Grow Your AI Acumen', to: '/learn/practice' }, LEAF]
  if (p === '/learn/portfolio') return [RES, GROW, { label: 'Fix Your Portfolio' }]
  if (/^\/learn\/library\/[^/]+$/.test(p)) return [PERSP, LEAF]
  if (p === '/about') return [{ label: 'About' }]
  if (p === '/contact') return [{ label: 'Contact' }]
  if (p === '/design-system') return [{ label: 'Design system' }]
  if (p === '/design-system/reference') return [{ label: 'Design system', to: '/design-system' }, { label: 'Full reference' }]
  return null
}

const chev = <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M2 3.5l3 3 3-3" strokeLinecap="round" strokeLinejoin="round" /></svg>
const home = <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M2.5 7.2L8 2.5l5.5 4.7V13a.5.5 0 0 1-.5.5H9.5V9.5h-3v4H3a.5.5 0 0 1-.5-.5z" strokeLinejoin="round" /></svg>

function Sibs({ c, here }: { c: Crumb; here: string }) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLLIElement>(null)
  useEffect(() => {
    if (!open) return
    const off = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false) }
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', off); document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('mousedown', off); document.removeEventListener('keydown', esc) }
  }, [open])
  useEffect(() => setOpen(false), [here])
  const label = c.label
  return (
    <li ref={box} className="sitecrumb__item sitecrumb__item--menu" onMouseEnter={() => matchMedia('(hover: hover)').matches && setOpen(true)} onMouseLeave={() => setOpen(false)}>
      {c.to ? <Link to={c.to} className="sitecrumb__link">{label}</Link> : <span className="sitecrumb__link" aria-current="page">{label}</span>}
      <button type="button" className="sitecrumb__caret" aria-label={`Pages in ${label}`} aria-expanded={open} aria-haspopup="true" onClick={() => setOpen(o => !o)}>{chev}</button>
      <AnimatePresence>{open && (
        <motion.ul className="sitecrumb__pop" initial={{ opacity: 0, y: -4, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -4, scale: 0.98 }} transition={{ duration: 0.14, ease: [0.2, 0, 0, 1] }}>
          {c.sibs!.map(s => { const cur = here === s.to || here.startsWith(s.to + '/')
            return <li key={s.to}><Link to={s.to} aria-current={cur ? 'page' : undefined} className={cur ? 'is-here' : ''}>{s.label}</Link></li> })}
        </motion.ul>)}
      </AnimatePresence>
    </li>
  )
}

export default function SiteCrumb() {
  const { pathname, search } = useLocation()
  const trail = new URLSearchParams(search).get('embed') === '1' ? null : trailFor(pathname)
  const [leaf, setLeaf] = useState('')
  useEffect(() => {
    if (document.documentElement.dataset.crumb !== undefined && !trail) delete document.documentElement.dataset.crumb
    if (trail) document.documentElement.dataset.crumb = ''
    return () => { delete document.documentElement.dataset.crumb }
  }, [trail])
  useEffect(() => {
    setLeaf('')
    const read = () => { const h = document.querySelector('main h1')?.textContent?.trim(); if (h) setLeaf(h.length > 48 ? h.slice(0, 46).trimEnd() + '…' : h) }
    const a = setTimeout(read, 350), b = setTimeout(read, 1200)
    return () => { clearTimeout(a); clearTimeout(b) }
  }, [pathname])
  if (!trail) return null
  const items = [{ label: 'Home', to: '/', isHome: true } as Crumb & { isHome?: boolean }, ...trail.map(c => c.leaf ? { ...c, label: leaf || '…' } : c)]
  return (
    <nav aria-label="Breadcrumb" className="sitecrumb">
      <div className="container-site">
        <AnimatePresence mode="wait" initial={false}>
          <motion.ol key={pathname} className="sitecrumb__list" initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}>
            {items.map((c, i) => {
              const last = i === items.length - 1
              const isHome = (c as { isHome?: boolean }).isHome
              return (
                <li key={i + c.label} className={`sitecrumb__item${last ? ' is-last' : ''}${isHome ? ' is-home' : ''}`}>
                  {isHome ? <Link to="/" className="sitecrumb__link" aria-label="Home">{home}</Link>
                    : c.sibs && c.sibs.length ? <Sibs c={c} here={pathname} />
                    : last || !c.to ? <span className="sitecrumb__here" aria-current="page">{c.label}</span>
                    : <Link to={c.to} className="sitecrumb__link">{c.label}</Link>}
                  {!last && <span className="sitecrumb__sep" aria-hidden="true">/</span>}
                </li>)
            })}
          </motion.ol>
        </AnimatePresence>
      </div>
    </nav>
  )
}
