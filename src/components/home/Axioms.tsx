import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1] as const

const AXIOM = ['Function is a commodity, today.', 'Form follows conviction.']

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

/** The headline: one line of thought, opened with a strike-through, with a hover focus pull.
 *  Then a drafting rule draws under "Form follows conviction." and each word settles to full ink as the
 *  rule passes it. The line stays locked; a faint light travels along the rule now and then, and on hover. */
export default function Axioms() {
  const reduced = !!useReducedMotion()
  const [phase, setPhase] = useState<0 | 1 | 2>(reduced ? 2 : 0)
  const [drafted, setDrafted] = useState(reduced)
  const [paused, setPaused] = useState(false)
  const lineRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (reduced) return
    const a = window.setTimeout(() => setPhase(1), 1500)
    const b = window.setTimeout(() => setPhase(2), 2100)
    const c = window.setTimeout(() => setDrafted(true), 2700)
    return () => { window.clearTimeout(a); window.clearTimeout(b); window.clearTimeout(c) }
  }, [reduced])

  // The travelling light rests while the headline is off screen.
  useEffect(() => {
    if (reduced || !lineRef.current) return
    const io = new IntersectionObserver(([e]) => setPaused(!e.isIntersecting))
    io.observe(lineRef.current)
    return () => io.disconnect()
  }, [reduced])

  const lineIn = (k: number) => ({ initial: { y: reduced ? 0 : '105%' }, animate: { y: 0 }, transition: { duration: 1, delay: 0.15 + k * 0.14, ease } })
  // Where each word sits along the rule (0 to 1), so it brightens as the rule passes under it.
  const at = (x: number) => ({ '--at': x } as CSSProperties)

  return (
    <h1 className="text-voice-hero text-ink axiom-h1">
      <span className="sr-only">{AXIOM[0]} {AXIOM[1]}</span>
      <span aria-hidden="true" className="block">
        <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
          <motion.span className="block ax-l1 text-ink-2" {...lineIn(0)}>{AXIOM[0]}</motion.span>
        </span>
        {/* The rule sits below the baseline, so the mask comes off once the line has risen. */}
        <span className={`block pb-[0.12em] -mb-[0.12em] ${drafted ? 'overflow-visible' : 'overflow-hidden'}`}>
          <motion.span ref={lineRef} className={`draft-line ax-l2 text-ink${drafted ? ' is-drafted' : ''}${paused ? ' is-paused' : ''}`} {...lineIn(1)}>
            <span className="draft-word" style={at(0)}>Form</span>{' '}
            <span className="draft-word" style={at(0.37)}>follows</span>{' '}
            <span className="draft-word" style={at(0.53)}><ConvictionSlot phase={phase} /></span>
            <span className="draft-rule">
              <span className="draft-rule-line"><span className="draft-glint" /><span className="draft-glint draft-glint-hover" /></span>
              <span className="draft-tick draft-tick-start" />
              <span className="draft-tick draft-tick-mid" />
              <span className="draft-tick draft-tick-end" />
            </span>
          </motion.span>
        </span>
      </span>
    </h1>
  )
}
