import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Button from '../ds/Button'

const lines = ['Function is a commodity.', 'Form follows conviction.']
const ease = [0.16, 1, 0.3, 1] as const
const portrait = `${import.meta.env.BASE_URL}images/about/amit-hero-bw.webp`

/** The opening: three lines, the title, and the portrait as part of the page, fading into the background. */
export default function HomeHero() {
  const reduced = useReducedMotion()
  const { scrollY } = useScroll()
  const nudgeOpacity = useTransform(scrollY, [0, 160], [1, 0])
  const rise = (i: number) => ({ initial: { y: reduced ? 0 : '105%' }, animate: { y: 0 }, transition: { duration: 1, delay: 0.15 + i * 0.14, ease } })
  return (
    <section className="relative overflow-hidden flex flex-col justify-end md:justify-center" style={{ minHeight: '100dvh', paddingTop: 'var(--header-h)' }}>
      <div className="absolute inset-x-0 top-0 h-[62dvh] md:inset-y-0 md:right-auto md:h-auto md:w-[64%]" aria-hidden="true">
        <motion.div className="h-full w-full" initial={{ opacity: 0, scale: reduced ? 1 : 1.04 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.6, ease }}>
          <img className="home-portrait" src={portrait} alt="" fetchPriority="high" decoding="async" />
        </motion.div>
        {/* Eased, many-stop fades so the text side settles into a dark, even ground with no visible band. */}
        <div className="absolute inset-0 hidden md:block" style={{ background: 'linear-gradient(270deg, var(--bg) 0%, rgb(var(--bg-rgb) / 0.97) 14%, rgb(var(--bg-rgb) / 0.92) 28%, rgb(var(--bg-rgb) / 0.8) 40%, rgb(var(--bg-rgb) / 0.58) 52%, rgb(var(--bg-rgb) / 0.34) 64%, rgb(var(--bg-rgb) / 0.14) 78%, rgb(var(--bg-rgb) / 0.04) 90%, rgb(var(--bg-rgb) / 0) 100%)' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(0deg, var(--bg) 0%, rgb(var(--bg-rgb) / 0.85) 14%, rgb(var(--bg-rgb) / 0.5) 28%, rgb(var(--bg-rgb) / 0.18) 44%, rgb(var(--bg-rgb) / 0) 60%)' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgb(var(--bg-rgb) / 0.5) 0%, rgb(var(--bg-rgb) / 0.2) 14%, rgb(var(--bg-rgb) / 0) 30%)' }} />
      </div>

      <div className="relative container-site grid-site pb-28 md:pb-0">
        <div className="col-span-4 md:col-start-6 md:col-span-7 flex flex-col gap-7 md:gap-9">
          <h1 className="text-voice-hero text-ink">
            {lines.map((l, i) => (
              <span key={l} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                <motion.span className="block" {...rise(i)}>{l}</motion.span>
              </span>
            ))}
          </h1>
          <motion.div className="flex flex-col gap-4 max-w-measure-xl" initial={{ opacity: 0, y: reduced ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.8, ease }}>
            <p className="text-body-lg text-ink">Shaping products, systems, and teams with conviction for the ideas that deserve to exist.</p>
            <p className="text-body-lg text-ink">Driving Forward Deployed Design initiatives in SAP’s central design team, advancing accelerated AI innovation with customers.</p>
          </motion.div>
          <motion.div className="flex flex-wrap items-center gap-3" initial={{ opacity: 0, y: reduced ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 0.8, ease }}>
            <Button to="/craft" arrow>Explore Works</Button>
            <Button to="/about" variant="secondary">About Me</Button>
          </motion.div>
        </div>
      </div>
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
