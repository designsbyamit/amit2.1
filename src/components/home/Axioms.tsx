import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1] as const

const AXIOM = ['Function is a commodity.', 'Form follows conviction.']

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

const CYCLE = 10000 // ms per complete bleed loop
const SPREAD = 1.2 // spread intensity multiplier
const SURGE = 0.45 // extra intensity added by a click
const SURGE_MS = 1800

const smooth = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c) }
/** Ease in, hold at the peak, ease out, rest crisp: 0 to 1 across one cycle. */
const envelope = (t: number) => (t < 0.3 ? smooth(t / 0.3) : t < 0.55 ? 1 : t < 0.95 ? 1 - smooth((t - 0.55) / 0.4) : 0)

/** The headline: one line of thought, opened with a strike-through, with a hover focus pull.
 *  "Form follows conviction." slowly bleeds like wet ink and answers a click with a fresh drop. */
export default function Axioms() {
  const reduced = !!useReducedMotion()
  const [phase, setPhase] = useState<0 | 1 | 2>(reduced ? 2 : 0)
  const [revealed, setRevealed] = useState(reduced)

  const blurRef = useRef<SVGFEGaussianBlurElement>(null)
  const noiseRef = useRef<SVGFETurbulenceElement>(null)
  const dispRef = useRef<SVGFEDisplacementMapElement>(null)
  const wordRef = useRef<HTMLSpanElement>(null)
  const state = useRef({ start: 0, surgeAt: -1e9, seed: 7, visible: true, running: false, raf: 0 })

  useEffect(() => {
    if (reduced) return
    const a = window.setTimeout(() => setPhase(1), 1500)
    const b = window.setTimeout(() => setPhase(2), 2100)
    const c = window.setTimeout(() => setRevealed(true), 2300)
    return () => { window.clearTimeout(a); window.clearTimeout(b); window.clearTimeout(c) }
  }, [reduced])

  const apply = useCallback((intensity: number, t: number) => {
    blurRef.current?.setAttribute('stdDeviation', (5.3 * intensity).toFixed(3))
    dispRef.current?.setAttribute('scale', (32 * intensity).toFixed(3))
    noiseRef.current?.setAttribute('baseFrequency', `${(0.022 + Math.sin(t / 3100) * 0.002).toFixed(5)} ${(0.028 + Math.cos(t / 2700) * 0.002).toFixed(5)}`)
  }, [])

  const frame = useCallback((now: number) => {
    const st = state.current
    const since = now - st.surgeAt
    const surgeK = reduced ? 0.15 : SURGE
    const surge = since < SURGE_MS ? surgeK * Math.pow(1 - since / SURGE_MS, 2) : 0
    const looping = !reduced && st.start > 0 && now >= st.start
    const p = looping ? envelope(((now - st.start) % CYCLE) / CYCLE) : 0
    apply(p * SPREAD + surge, now)
    const more = (looping && st.visible && !document.hidden) || since < SURGE_MS
    if (more) st.raf = requestAnimationFrame(frame); else st.running = false
  }, [apply, reduced])

  const run = useCallback(() => {
    const st = state.current
    if (st.running) return
    st.running = true
    st.raf = requestAnimationFrame(frame)
  }, [frame])

  // The loop starts once the opening strike-through has finished, and rests while off screen or in a hidden tab.
  useEffect(() => {
    const st = state.current
    let kick = 0
    if (!reduced) { kick = window.setTimeout(() => {
      const r = wordRef.current?.getBoundingClientRect()
      st.visible = !r || (r.bottom > 0 && r.top < window.innerHeight)
      st.start = performance.now(); run()
    }, 2600) }
    const io = new IntersectionObserver(([e]) => { st.visible = e.isIntersecting; if (e.isIntersecting) run() })
    if (wordRef.current) io.observe(wordRef.current)
    const vis = () => { if (!document.hidden) run() }
    document.addEventListener('visibilitychange', vis)
    return () => { window.clearTimeout(kick); io.disconnect(); document.removeEventListener('visibilitychange', vis); cancelAnimationFrame(st.raf); st.running = false }
  }, [reduced, run])

  const dropInk = useCallback(() => {
    const st = state.current
    st.seed += 1
    noiseRef.current?.setAttribute('seed', String(st.seed))
    st.surgeAt = performance.now()
    run()
  }, [run])

  const lineIn = (k: number) => ({ initial: { y: reduced ? 0 : '105%' }, animate: { y: 0 }, transition: { duration: 1, delay: 0.15 + k * 0.14, ease } })

  return (
    <>
      {/* Wet-ink filter for "Form follows conviction.": blur, fibrous noise displacement, re-sharpened edges, crisp letters on top. */}
      <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}>
        <filter id="ink-bleed-filter" x="-45%" y="-55%" width="190%" height="210%" colorInterpolationFilters="sRGB">
          <feGaussianBlur ref={blurRef} in="SourceGraphic" stdDeviation="0" result="blur" />
          <feTurbulence ref={noiseRef} type="fractalNoise" baseFrequency="0.022 0.028" numOctaves="5" seed="7" result="noise" />
          <feDisplacementMap ref={dispRef} in="blur" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G" result="displaced" />
          <feColorMatrix in="displaced" type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 14 -2.2" result="thresholded" />
          <feComposite in="SourceGraphic" in2="thresholded" operator="over" />
        </filter>
      </svg>
      <h1 className="text-voice-hero text-ink axiom-h1">
        <span className="sr-only">{AXIOM[0]} {AXIOM[1]}</span>
        <span aria-hidden="true" className="block">
          <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
            <motion.span className="block ax-l1 text-ink-2" {...lineIn(0)}>{AXIOM[0]}</motion.span>
          </span>
          {/* Ink needs room to spread, so the reveal mask comes off once the line has risen. */}
          <span className={`block pb-[0.12em] -mb-[0.12em] ${revealed ? 'overflow-visible' : 'overflow-hidden'}`}>
            <motion.span ref={wordRef} className="inline-block ax-l2 ink-word text-ink" onClick={dropInk} {...lineIn(1)}>Form follows <ConvictionSlot phase={phase} /></motion.span>
          </span>
        </span>
      </h1>
      {/* The same drop of ink for keyboard users. */}
      <button type="button" className="sr-only" onClick={dropInk}>Drop ink on the headline</button>
    </>
  )
}
