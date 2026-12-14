import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import Button from '../ds/Button'
import Axioms from './Axioms'
import Magnetic from './Magnetic'
import AnatomyBackdrop from '../illustrations/anatomy/AnatomyBackdrop'
import { anatomyOn } from '../../lib/anatomyGate'

const ease = [0.16, 1, 0.3, 1] as const
const FEATHER = 'linear-gradient(270deg, var(--bg) 0%, rgb(var(--bg-rgb) / 0.97) 14%, rgb(var(--bg-rgb) / 0.92) 28%, rgb(var(--bg-rgb) / 0.8) 40%, rgb(var(--bg-rgb) / 0.58) 52%, rgb(var(--bg-rgb) / 0.34) 64%, rgb(var(--bg-rgb) / 0.14) 78%, rgb(var(--bg-rgb) / 0.04) 90%, rgb(var(--bg-rgb) / 0) 100%)'
const portrait = `${import.meta.env.BASE_URL}images/about/amit-hero-bw.webp`

/** The opening: the axiom headline, two lines of context, and the portrait as part of the page, fading into the background. */
export default function HomeHero() {
  const reduced = useReducedMotion()
  const { scrollY } = useScroll()
  const nudgeOpacity = useTransform(scrollY, [0, 160], [1, 0])
  const [note, setNote] = useState(false)

  // Cursor position across the hero, -1 to 1, eased by a spring. Drives the depth shift and the feather.
  const mx = useSpring(useMotionValue(0), { stiffness: 70, damping: 18 })
  const my = useSpring(useMotionValue(0), { stiffness: 70, damping: 18 })
  useEffect(() => {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return
    const move = (e: PointerEvent) => { mx.set((e.clientX / window.innerWidth) * 2 - 1); my.set((e.clientY / window.innerHeight) * 2 - 1) }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [reduced, mx, my])
  const photoX = useTransform(mx, v => -v * 10)
  const photoY = useTransform(my, v => -v * 10)
  const textX = useTransform(mx, v => v * 5)
  const textY = useTransform(my, v => v * 5)
  const feather = useTransform(mx, [-1, 1], [0, 0.5])

  return (
    <section className="relative overflow-hidden flex flex-col justify-end md:justify-center" style={{ minHeight: '100dvh', paddingTop: 'var(--header-h)' }}>
      <div className="absolute inset-x-0 top-0 h-[62dvh] md:inset-y-0 md:right-auto md:h-auto md:w-[64%] overflow-hidden" aria-hidden="true">
        <motion.div className="h-full w-full" style={{ x: photoX, y: photoY, scale: reduced ? 1 : 1.04 }}>
          <motion.div className="h-full w-full" initial={{ opacity: 0, scale: reduced ? 1 : 1.04 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.6, ease }}>
            <img className="home-portrait" src={portrait} alt="" fetchPriority="high" decoding="async" />
          </motion.div>
          <div className="film-grain" />
        </motion.div>
        {/* Eased, many-stop fades so the text side settles into a dark, even ground with no visible band. */}
        <div className="absolute inset-0 hidden md:block" style={{ background: FEATHER }} />
        {/* The same fade again, a little stronger as the cursor moves toward the text, so the edge of the portrait breathes. */}
        <motion.div className="absolute inset-0 hidden md:block" style={{ opacity: reduced ? 0 : feather, background: FEATHER }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(0deg, var(--bg) 0%, rgb(var(--bg-rgb) / 0.85) 14%, rgb(var(--bg-rgb) / 0.5) 28%, rgb(var(--bg-rgb) / 0.18) 44%, rgb(var(--bg-rgb) / 0) 60%)' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgb(var(--bg-rgb) / 0.5) 0%, rgb(var(--bg-rgb) / 0.2) 14%, rgb(var(--bg-rgb) / 0) 30%)' }} />
      </div>

      {anatomyOn() && <div className="hidden md:block"><AnatomyBackdrop /></div>}

      {/* A quiet nod to the microphone in the photograph. */}
      <div className="mic-bars hidden md:flex absolute z-10" style={{ left: 'var(--space-30)', bottom: 'var(--space-30)' }} aria-hidden="true">
        <span /><span /><span />
      </div>

      <motion.div className="relative container-site grid-site pb-28 md:pb-0" style={{ x: reduced ? 0 : textX, y: reduced ? 0 : textY }}>
        <div className="col-span-4 md:col-start-6 md:col-span-7 flex flex-col gap-7 md:gap-9">
          <Axioms />
          <motion.div className="max-w-measure-xl" initial={{ opacity: 0, y: reduced ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.8, ease }}>
            <p className="text-body text-ink">Shaping products, systems, and teams with conviction for the ideas that deserve to exist. Currently, I’m driving Forward Deployed Design initiatives in SAP’s central design team, advancing accelerated AI innovation with customers.</p>
          </motion.div>
          <motion.div className="relative flex flex-wrap items-center gap-3" initial={{ opacity: 0, y: reduced ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 0.8, ease }}>
            <Magnetic><Button to="/craft" arrow>Explore Works</Button></Magnetic>
            <span onPointerEnter={() => setNote(true)} onPointerLeave={() => setNote(false)} onFocus={() => setNote(true)} onBlur={() => setNote(false)}>
              <Button to="/about" variant="secondary">About Me</Button>
            </span>
            <motion.p className="absolute left-0 top-full mt-3 text-overline text-ink-3 pointer-events-none" aria-hidden="true" initial={false} animate={{ opacity: note ? 1 : 0, y: note ? 0 : 4 }} transition={{ duration: 0.4, ease }}>
              16+ yrs · Systems, Teams &amp; Unlearning
            </motion.p>
          </motion.div>
        </div>
      </motion.div>

      <motion.button
        type="button"
        className="scroll-nudge absolute bottom-6 left-1/2 -translate-x-1/2 text-overline"
        style={{ opacity: nudgeOpacity }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 0.8 }}
        onClick={() => window.scrollTo({ top: window.innerHeight - 40, behavior: reduced ? 'auto' : 'smooth' })}
        aria-label="Scroll to the next section"
      >
        Scroll
        <span className="scroll-nudge-line" aria-hidden="true" />
      </motion.button>
    </section>
  )
}
