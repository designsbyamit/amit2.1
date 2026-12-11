import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { metrics } from '../../data/impact'
import CareerAtlasPreview from './CareerAtlasPreview'

function CountUp({ target, suffix = '' }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-5%' })
  useEffect(() => {
    if (!inView) return
    const duration = 1600
    const start = performance.now()
    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      setCount(Math.round((1 - Math.pow(1 - progress, 3)) * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, target])
  // The final figure is always in the markup for screen readers, crawlers and AI tools; the count-up is visual only.
  return <span ref={ref}><span className="sr-only">{target}{suffix}</span><span aria-hidden="true">{count}{suffix}</span></span>
}

function Value({ value, count }: { value: string; count?: boolean }) {
  const m = value.match(/^(\d+)(.*)$/)
  return count && m ? <CountUp target={parseInt(m[1])} suffix={m[2]} /> : <>{value}</>
}

/** Scale & Reach: square tiles on a hairline grid. Seven figures: four across, then three, the last tile twice as wide. */
export default function ImpactSnapshot({ atlas = true }: { atlas?: boolean }) {
  const last = metrics.length - 1
  return (
    <section className="section-y hairline-top" id="impact" aria-labelledby="impact-h">
      <div className="container-site">
        <h2 id="impact-h" className="text-display-l text-ink mb-10 md:mb-14">Scale &amp; Reach</h2>
        <dl className="grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden rounded-3 border" style={{ background: 'var(--line-1)', borderColor: 'var(--line-1)' }}>
          {metrics.map((m, i) => (
            <div
              key={m.label}
              className={`group min-h-tile md:min-h-0 md:aspect-[5/4] transition-colors hover:bg-surface-1 ${i === last ? 'col-span-2 md:col-span-2 md:aspect-auto' : ''}`}
              style={{ background: 'var(--bg)' }}
            >
              <motion.div
                className="h-full flex flex-col justify-between gap-6 p-6 md:p-8"
                initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-5%' }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <dd className="font-serif text-ink" style={{ fontSize: 'var(--fs-impact)', fontWeight: 400, letterSpacing: 'var(--track-title)', lineHeight: 1 }}>
                  <Value value={m.value} count={m.count} />
                </dd>
                <dt className="text-body-sm text-ink-2 max-w-[22ch]">{m.label}</dt>
              </motion.div>
            </div>
          ))}
        </dl>
        {atlas && <CareerAtlasPreview />}
      </div>
    </section>
  )
}
