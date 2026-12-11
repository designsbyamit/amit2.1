import { motion, useReducedMotion } from 'framer-motion'
import './v3.css'

export interface WeekStep { t: string; d: string }

/** The slow path, in order, week by week. It shows the sequence and where it starts, and makes no claim about how long any step took. */
export default function WeekOrder({ steps, start, end }: { steps: WeekStep[]; start: string; end: string }) {
  const reduce = useReducedMotion()
  const ease = [0.16, 1, 0.3, 1] as const
  const last = steps.length - 1
  return (
    <div className="wk" role="group" aria-label="The six steps from a supplier's reply to the supplier being told what to fix, laid out from week zero onwards">
      <div className="wk-axis" aria-hidden>
        <span />
        <div className="wk-track">
          <div className="wk-ticks">{Array.from({ length: 14 }, (_, i) => <i key={i} />)}</div>
          <span className="wk-start text-label text-ink">{start}</span>
          <span className="wk-end text-label text-ink">{end}</span>
        </div>
      </div>
      {steps.map((s, i) => (
        <div className="wk-row" key={s.t} data-last={i === last}>
          <div className="wk-meta">
            <p className="text-label text-ink-3">{String(i + 1).padStart(2, '0')}</p>
            <p className="v2-item text-white">{s.t}</p>
            <p className="text-body-sm text-ink-3">{s.d}</p>
          </div>
          <div className="wk-track">
            <div className="wk-ticks" aria-hidden>{Array.from({ length: 14 }, (_, k) => <i key={k} />)}</div>
            <motion.div
              className="wk-bar"
              style={{ gridColumn: `${1 + i * 2} / span 4`, gridRow: 1 }}
              initial={reduce ? false : { scaleX: 0, opacity: 0 }}
              whileInView={{ scaleX: 1, opacity: 1 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.9, delay: i * 0.22, ease }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
