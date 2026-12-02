import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'

const LINE = 'I’m curious where design is heading, and how to help shape it.'
const SUB = 'I work where human behaviour, business systems and AI converge.'

function Word({ word, i, n, p }: { word: string; i: number; n: number; p: MotionValue<number> }) {
  const a = 0.05 + (i / n) * 0.7
  const opacity = useTransform(p, [a, a + 0.12], [0.22, 1])
  return <motion.span style={{ opacity }} className="inline-block mr-[0.24em]">{word}</motion.span>
}

/** One statement. The words light up as you scroll; the second line follows. Static when motion is reduced. */
export default function HomeStatement() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const subOpacity = useTransform(scrollYProgress, [0.82, 0.95], [0, 1])
  const subY = useTransform(scrollYProgress, [0.82, 0.95], [16, 0])
  const words = LINE.split(' ')

  if (reduced) {
    return (
      <section className="section-y hairline-top" aria-labelledby="home-statement">
        <div className="container-site max-w-6xl">
          <h2 id="home-statement" className="text-voice-statement text-ink">{LINE}</h2>
          <p className="text-body-lg text-ink-2 mt-10">{SUB}</p>
        </div>
      </section>
    )
  }
  return (
    <section ref={ref} className="relative hairline-top" style={{ height: 'var(--h-statement)' }} aria-labelledby="home-statement">
      <div className="sticky top-0 h-dvh flex flex-col justify-center">
        <div className="container-site max-w-6xl">
          <h2 id="home-statement" className="text-voice-statement text-ink">
            <span className="sr-only">{LINE}</span>
            <span aria-hidden="true">{words.map((w, i) => <Word key={i} word={w} i={i} n={words.length} p={scrollYProgress} />)}</span>
          </h2>
          <motion.p className="text-body-lg text-ink-2 mt-10 md:mt-14" style={{ opacity: subOpacity, y: subY }}>{SUB}</motion.p>
        </div>
      </div>
    </section>
  )
}
