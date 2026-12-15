import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import raw from '../../assets/logo-loader.svg?raw'
import { tokenMs, tokenStr, transitionState, type TransitionKind } from '../../lib/transitions'

const sec = (name: string, fb: number) => tokenMs(name, fb) / 1000
const prefersReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Page wrapper. The kind arrives from AnimatePresence `custom`, so the leaving and the arriving page agree on which transition plays. */
const variants: Variants = {
  initial: (kind: TransitionKind) => {
    if (kind === 'bend') return { opacity: 0, y: tokenStr('--bend-shift', '40vh'), rotateX: tokenStr('--bend-tilt', '7deg'), transformPerspective: parseFloat(tokenStr('--bend-persp', '1800px')) }
    if (kind === 'cover' || kind === 'sweep') return { opacity: 0 }
    return { opacity: 0, y: 20 }
  },
  animate: (kind: TransitionKind) => {
    const ease = [0.16, 1, 0.3, 1] as const
    if (kind === 'bend') {
      const d = sec('--dur-bend', 950)
      return { opacity: 1, y: 0, rotateX: 0, transition: { duration: d, ease, opacity: { duration: d * 0.35, ease: 'linear' } } }
    }
    // The cover hides the swap, so the page is simply there when the cover lifts.
    if (kind === 'cover') return { opacity: 1, transition: { duration: 0 } }
    if (kind === 'sweep') return { opacity: 1, transition: { duration: sec('--dur-sweep-in', 520), ease: 'easeOut' } }
    return { opacity: 1, y: 0, transition: { duration: 0.45, ease } }
  },
  exit: (kind: TransitionKind) => {
    if (kind === 'bend') return { opacity: 0, scale: 0.97, y: '-3vh', transition: { duration: sec('--dur-bend-out', 320), ease: [0.4, 0, 1, 1] as const } }
    // Stay visible until the cover fully covers the screen, then vanish at once.
    if (kind === 'cover') return { opacity: 0, transition: { duration: 0, delay: sec('--dur-cover-rise', 640) } }
    if (kind === 'sweep') return { opacity: 0, transition: { duration: sec('--dur-sweep-out', 260), ease: 'easeIn' } }
    return { opacity: 0, y: -10, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] as const } }
  },
}

const reducedVariants: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.12 } },
  exit: { opacity: 0, transition: { duration: 0.1 } },
}

/** Images and text of the arriving page come in one after another. Uses WAAPI on `transform` (images) and the individual
 *  `translate` property (text), so it never fights the wrapper's own motion. Reverts to the page's own styles when done. */
function choreograph(root: HTMLElement, leadMs: number) {
  const vh = window.innerHeight
  const media = Array.from(root.querySelectorAll<HTMLElement>('img, video, canvas, picture, [data-pt-media]'))
  const text = Array.from(root.querySelectorAll<HTMLElement>('h1, h2, h3, p, [data-pt-text]'))
  const inView = (el: HTMLElement) => {
    const r = el.getBoundingClientRect()
    return r.bottom > 0 && r.top < vh * 1.05 && r.width > 0 && r.height > 0
  }
  const m = media.filter(inView).slice(0, 10)
  const t = text.filter(inView).slice(0, 14)
  if (m.length + t.length < 2) return false
  const ease = tokenStr('--ease-out', 'cubic-bezier(0.16, 1, 0.3, 1)')
  const dur = tokenMs('--dur-bend', 950)
  const stepImg = tokenMs('--bend-step-img', 70)
  const stepText = tokenMs('--bend-step-text', 55)
  const rise = tokenStr('--rise-y', '1.25rem')
  const persp = tokenStr('--bend-persp', '1800px')
  m.forEach((el, i) => {
    el.animate(
      [
        { opacity: 0, transform: `perspective(${persp}) rotateX(12deg) translateY(6vh) scale(1.1)`, transformOrigin: '50% 100%' },
        { opacity: 1, transform: 'perspective(0) rotateX(0deg) translateY(0) scale(1)', transformOrigin: '50% 100%' },
      ],
      { duration: dur * 0.9, delay: leadMs + i * stepImg, easing: ease, fill: 'backwards' },
    )
  })
  t.forEach((el, i) => {
    el.animate(
      [{ opacity: 0, translate: `0 ${rise}` }, { opacity: 1, translate: '0 0' }],
      { duration: dur * 0.7, delay: leadMs + 120 + i * stepText, easing: ease, fill: 'backwards' },
    )
  })
  return true
}

export function PageTransition({ kind, children }: { kind: TransitionKind; children: ReactNode }) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduced || (kind !== 'bend' && kind !== 'cover')) return
    const root = ref.current
    if (!root) return
    // Cover: start once the cover begins to lift. Bend: right away.
    const lead = kind === 'cover'
      ? tokenMs('--dur-cover-rise', 640) + tokenMs('--dur-cover-hold', 300) - 120
      : tokenMs('--bend-lead', 120)
    let tries = 0
    let timer = 0
    const run = () => {
      if (choreograph(root, kind === 'cover' ? 0 : lead)) return
      if (++tries < 12) timer = window.setTimeout(run, 90)
    }
    // For cover, the page content is already mounted under the cover; wait for the lift.
    const startAt = kind === 'cover' ? Math.max(0, lead - tokenMs('--dur-cover-rise', 640)) : 0
    timer = window.setTimeout(run, startAt)
    return () => window.clearTimeout(timer)
  }, [kind, reduced])

  return (
    <motion.div
      ref={ref}
      custom={kind}
      variants={reduced ? reducedVariants : variants}
      initial="initial"
      animate="animate"
      exit="exit"
      style={kind === 'bend' && !reduced ? { transformOrigin: '50% 0%' } : undefined}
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
      const rise = tokenMs('--dur-cover-rise', 640)
      const hold = tokenMs('--dur-cover-hold', 300)
      const lift = tokenMs('--dur-cover-lift', 780)
      const total = rise + hold + lift
      const a = coverRef.current.animate(
        [
          { translate: '0 100%', offset: 0, easing: ease },
          { translate: '0 0', offset: rise / total },
          { translate: '0 0', offset: (rise + hold) / total, easing: ease },
          { translate: '0 -100%', offset: 1 },
        ],
        { duration: total, fill: 'both' },
      )
      markRef.current?.animate(
        [
          { opacity: 0, scale: 0.8, offset: 0 },
          { opacity: 0, scale: 0.8, offset: (rise * 0.55) / total },
          { opacity: 1, scale: 1, offset: (rise + hold * 0.4) / total, easing: tokenStr('--ease-out', 'ease-out') },
          { opacity: 1, scale: 1, offset: (rise + hold) / total },
          { opacity: 0, scale: 1.04, offset: (rise + hold + lift * 0.35) / total },
          { opacity: 0, scale: 1.04, offset: 1 },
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
