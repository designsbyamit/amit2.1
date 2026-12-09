import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1] as const

/** Three two-line axioms. The first is the opening line; the others are in Amit's voice, for his review. */
export const AXIOMS: [string, string][] = [
  ['Function is a commodity.', 'Form follows conviction.'],
  ['Screens expire.', 'Thinking compounds.'],
  ['Influence isn’t persuasion.', 'It is making the right decisions visible.'],
]

/** On first load only: "Form follows function." is struck through and "conviction." takes its place. */
function ConvictionSlot({ phase }: { phase: 0 | 1 | 2 }) {
  return (
    <span className="axiom-slot">
      <motion.span className="relative inline-block" initial={false} animate={phase === 2 ? { opacity: 0, y: '-40%' } : { opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
        <span className="text-ink-2">function.</span>
        <motion.span
          className="absolute left-0 right-0 bg-current"
          style={{ top: '58%', height: 'var(--space-1)', transformOrigin: 'left center' }}
          initial={false} animate={{ scaleX: phase >= 1 ? 1 : 0 }} transition={{ duration: 0.5, ease }}
        />
      </motion.span>
      <motion.span className="inline-block" initial={false} animate={phase === 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: '55%' }} transition={{ duration: 0.9, ease }}>conviction.</motion.span>
    </span>
  )
}

/** The headline: a strike-through opening, a hover focus pull, and a three-axiom cycler that pauses while it is looked at. */
export default function Axioms() {
  const reduced = !!useReducedMotion()
  const [i, setI] = useState(0)
  const [phase, setPhase] = useState<0 | 1 | 2>(reduced ? 2 : 0)
  const [first, setFirst] = useState(true)

  useEffect(() => {
    if (reduced) return
    const a = window.setTimeout(() => setPhase(1), 1500)
    const b = window.setTimeout(() => setPhase(2), 2100)
    return () => { window.clearTimeout(a); window.clearTimeout(b) }
  }, [reduced])

  const go = (n: number) => { setPhase(2); setFirst(false); setI((n + AXIOMS.length) % AXIOMS.length) }
  const [l1, l2] = AXIOMS[i]
  const lineIn = (k: number) => ({ initial: { y: reduced ? 0 : '105%' }, animate: { y: 0 }, exit: { y: reduced ? 0 : '-105%' }, transition: { duration: first ? 1 : 0.8, delay: (first ? 0.15 : 0) + k * (first ? 0.14 : 0.08), ease } })

  return (
    <div className="axiom-wrap flex flex-col gap-5">
      <div className="flex items-center gap-4">
        <button type="button" className="axiom-count text-overline text-ink-3 hover:text-ink tabular-nums" onClick={() => go(i + 1)} aria-label={`Show another line of thought. Now showing ${i + 1} of ${AXIOMS.length}.`}>
          {String(i + 1).padStart(2, '0')} / {String(AXIOMS.length).padStart(2, '0')}
        </button>
        {!reduced && phase === 2 && <span key={i} className="axiom-bar" onAnimationEnd={() => go(i + 1)} aria-hidden="true" />}
      </div>
      <h1 className="text-voice-hero text-ink axiom-h1">
        <span className="sr-only">{l1} {l2}</span>
        <span aria-hidden="true" className="relative block">
          {/* The tallest axiom sets the height, so changing lines never moves the page. */}
          <span className="axiom-stack invisible">
            {AXIOMS.map(a => <span key={a[0]}>{a.map(l => <span key={l} className="block">{l}</span>)}</span>)}
          </span>
          <AnimatePresence initial>
            <span key={i} className="absolute inset-x-0 bottom-0 md:bottom-auto md:top-0 block">
              <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                <motion.span className="block ax-l1 text-ink-2" {...lineIn(0)}>{l1}</motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                <motion.span className="block ax-l2 text-ink" {...lineIn(1)}>
                  {i === 0 ? <>Form follows <ConvictionSlot phase={phase} /></> : l2}
                </motion.span>
              </span>
            </span>
          </AnimatePresence>
        </span>
      </h1>
    </div>
  )
}
