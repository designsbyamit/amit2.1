import { useEffect, useState } from 'react'
import './case-template.css'

type Item = { id: string; label: string }
const pretty = (id: string) => id.replace(/[-_]+/g, ' ').replace(/^\w/, c => c.toUpperCase())

/** The page's anchor tabs, stuck to the left edge. It reads the sections of the case study (every section with an id; a data-rail attribute
 *  renames one, data-rail="off" leaves it out), so each case page gets the same rail without listing its sections twice. */
export default function CaseRail() {
  const [items, setItems] = useState<Item[]>([])
  const [active, setActive] = useState('')

  useEffect(() => {
    const scan = () => {
      const els = Array.from(document.querySelectorAll<HTMLElement>('main section[id]')).filter(el => el.dataset.rail !== 'off' && el.offsetHeight > 160)
      setItems(prev => {
        const next = els.map(el => ({ id: el.id, label: el.dataset.rail || pretty(el.id) }))
        return prev.length === next.length && prev.every((p, i) => p.id === next[i].id && p.label === next[i].label) ? prev : next
      })
    }
    let t = 0
    const later = () => { window.clearTimeout(t); t = window.setTimeout(scan, 200) }
    scan()
    const main = document.querySelector('main')
    const mo = main ? new MutationObserver(later) : null
    if (main && mo) mo.observe(main, { childList: true, subtree: true })
    window.addEventListener('resize', later)
    return () => { window.clearTimeout(t); mo?.disconnect(); window.removeEventListener('resize', later) }
  }, [])

  useEffect(() => {
    if (!items.length) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const line = window.innerHeight * 0.4
        let cur = ''
        for (const it of items) {
          const el = document.getElementById(it.id)
          if (el && el.getBoundingClientRect().top <= line) cur = it.id
        }
        setActive(cur)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll) }
  }, [items])

  if (items.length < 2) return null
  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 70, behavior: reduce ? 'auto' : 'smooth' })
  }
  return (
    <nav className="case-rail" aria-label="On this page">
      <ol>
        {items.map(it => (
          <li key={it.id}>
            <a href={`#${it.id}`} aria-current={active === it.id ? 'true' : undefined} onClick={e => go(e, it.id)}>
              <span className="case-rail__bar" aria-hidden="true" />
              <span className="case-rail__label">{it.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
