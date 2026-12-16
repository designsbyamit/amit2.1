import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import raw from '../../assets/logo-loader.svg?raw'
import { tokenMs, tokenStr, transitionState, type TransitionKind } from '../../lib/transitions'

const sec = (name: string, fb: number) => tokenMs(name, fb) / 1000
const prefersReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Page wrapper. The kind arrives from AnimatePresence `custom`, so the leaving and the arriving page agree on which transition plays. */
const variants: Variants = {
  initial: (kind: TransitionKind) => {
    // Menu to menu: the whole page arrives as one piece, a little below its resting place.
    if (kind === 'bend') return { opacity: 0, y: tokenStr('--bend-shift', '1.75rem') }
    if (kind === 'cover' || kind === 'sweep') return { opacity: 0 }
    return { opacity: 0, y: 20 }
  },
  animate: (kind: TransitionKind) => {
    const ease = [0.22, 1, 0.36, 1] as const
    if (kind === 'bend') {
      const d = sec('--dur-bend', 1100)
      return { opacity: 1, y: 0, transition: { duration: d, ease, opacity: { duration: d * 0.7, ease: 'easeOut' } } }
    }
    // The veil hides the swap, so the page is simply there when the veil lifts.
    if (kind === 'cover') return { opacity: 1, transition: { duration: 0 } }
    if (kind === 'sweep') return { opacity: 1, transition: { duration: sec('--dur-sweep-in', 520), ease: 'easeOut' } }
    return { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const } }
  },
  exit: (kind: TransitionKind) => {
    if (kind === 'bend') return { opacity: 0, y: '-0.75rem', transition: { duration: sec('--dur-bend-out', 520), ease: [0.4, 0, 0.6, 1] as const } }
    // Stay visible until the veil fully covers the screen, then vanish at once.
    if (kind === 'cover') return { opacity: 0, transition: { duration: 0, delay: sec('--dur-cover-rise', 520) } }
    if (kind === 'sweep') return { opacity: 0, transition: { duration: sec('--dur-sweep-out', 260), ease: 'easeIn' } }
    return { opacity: 0, y: -10, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] as const } }
  },
}

const reducedVariants: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.12 } },
  exit: { opacity: 0, transition: { duration: 0.1 } },
}

export function PageTransition({ kind, children }: { kind: TransitionKind; children: ReactNode }) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      custom={kind}
      variants={reduced ? reducedVariants : variants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </motion.div>
  )
}

/** The two overlays: the About cover with the mark, and the soft dark sweep. Rendered once, driven by route changes. */
export function TransitionOverlay({ kind, stamp }: { kind: TransitionKind; stamp: string }) {
  const coverRef = useRef<HTMLDivElement>(null)
  const markRef = useRef<HTMLDivElement>(null)
  const sweepRef = useRef<HTMLDivElement>(null)
  const first = useRef(true)

  useLayoutEffect(() => {
    if (first.current) { first.current = false; return }
    if (prefersReduced()) return
    const ease = tokenStr('--ease-cover', 'cubic-bezier(0.76, 0, 0.24, 1)')
    if (kind === 'cover' && coverRef.current) {
      const rise = tokenMs('--dur-cover-rise', 520)
      const hold = tokenMs('--dur-cover-hold', 700)
      const lift = tokenMs('--dur-cover-lift', 900)
      const total = rise + hold + lift
      const calm = tokenStr('--ease-calm', 'ease-out')
      const a = coverRef.current.animate(
        [
          { opacity: 0, offset: 0, easing: ease },
          { opacity: 1, offset: rise / total },
          { opacity: 1, offset: (rise + hold) / total, easing: ease },
          { opacity: 0, offset: 1 },
        ],
        { duration: total, fill: 'both' },
      )
      markRef.current?.animate(
        [
          { opacity: 0, scale: 0.92, offset: 0 },
          { opacity: 0, scale: 0.92, offset: (rise * 0.6) / total },
          { opacity: 1, scale: 1, offset: (rise + hold * 0.45) / total, easing: calm },
          { opacity: 1, scale: 1, offset: (rise + hold) / total },
          { opacity: 0, scale: 1.02, offset: (rise + hold + lift * 0.4) / total },
          { opacity: 0, scale: 1.02, offset: 1 },
        ],
        { duration: total, fill: 'both' },
      )
      a.onfinish = () => { a.cancel() }
    }
    if (kind === 'sweep' && sweepRef.current) {
      const a = sweepRef.current.animate(
        [{ translate: '-100% 0' }, { translate: '100vw 0' }],
        { duration: tokenMs('--dur-sweep', 1000), easing: ease, fill: 'both' },
      )
      a.onfinish = () => { a.cancel() }
    }
  }, [stamp, kind])

  return (
    <>
      <div ref={coverRef} className="pt-cover" aria-hidden="true">
        <div
          ref={markRef}
          key={stamp}
          className="pt-cover-mark text-ink"
          dangerouslySetInnerHTML={{ __html: raw.replace(/<title>.*?<\/title>/, '').replace(/ width="96" height="96"/, ' width="100%" height="100%"') }}
        />
      </div>
      <div ref={sweepRef} className="pt-sweep" aria-hidden="true" />
    </>
  )
}

export { transitionState }
