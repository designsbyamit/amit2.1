import { useEffect, useRef } from 'react'
import { beyondFigures } from './figures'
import './beyond.css'

const reduced = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/** One figure of the essay: its drawing (with a phone version where the desktop one would be too small), caption and source.
 *  Lines draw in once the figure is in view; under reduced motion it shows finished. */
export default function ArticleFigure({ id }: { id: string }) {
  const f = beyondFigures[id]
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || reduced()) return
    el.querySelectorAll<SVGGeometryElement>('.bi-draw').forEach(p => {
      if (p.classList.contains('bi-dash')) { p.classList.remove('bi-draw'); p.classList.add('bi-fade'); return }
      try { p.style.setProperty('--len', String(Math.ceil(p.getTotalLength()) + 1)) } catch { /* not measurable: CSS fallback length */ }
    })
    el.classList.add('bi-anim')
    if (!('IntersectionObserver' in window)) { el.classList.add('bi-in'); return }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { el.classList.add('bi-in'); io.disconnect() } }), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  if (!f) return null
  return (
    <figure className="bi-fig my-s40">
      <div ref={ref} className={f.mobile ? '' : 'bi-scroll'} dangerouslySetInnerHTML={{ __html: f.svg }} />
      <figcaption className="text-body-sm text-ink-3 mt-5 max-w-measure-xl">
        <span className="text-ink">{f.num}</span> {f.text}
        {f.src && <span className="block mt-1 text-caption">{f.src}</span>}
      </figcaption>
    </figure>
  )
}
