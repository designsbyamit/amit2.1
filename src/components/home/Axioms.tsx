import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import SketchLine from './SketchLine'
import AnatomyLine from '../illustrations/anatomy/AnatomyLine'
import { anatomyOn } from '../../lib/anatomyGate'

const ease = [0.16, 1, 0.3, 1] as const

const AXIOM = ['Function is now a commodity.', 'Form follows conviction.']

/** The headline: the first line rises, then "Form follows conviction." is sketched in graphite,
 *  shaded with scribbles and finished with a sheen on a graph-paper artboard (SketchLine). */
export default function Axioms() {
  const reduced = !!useReducedMotion()
  const anatomy = anatomyOn()
  const lineRef = useRef<HTMLSpanElement>(null)
  const lineIn = (k: number) => ({ initial: { y: reduced ? 0 : '105%' }, animate: { y: 0 }, transition: { duration: 1, delay: 0.15 + k * 0.14, ease } })
  const replay = () => (lineRef.current?.querySelector('.sketch-line') as HTMLElement | null)?.click()

  return (
    <>
      <h1 className="text-voice-hero text-ink axiom-h1">
        <span className="sr-only">{AXIOM[0]} {AXIOM[1]}</span>
        <span aria-hidden="true" className="block">
          <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
            <motion.span className="block ax-l1 text-ink-2" {...lineIn(0)}>{AXIOM[0]}</motion.span>
          </span>
          <span ref={lineRef} className="block">
            {anatomy ? <AnatomyLine reduced={reduced} /> : <SketchLine reduced={reduced} />}
          </span>
        </span>
      </h1>
      {!reduced && !anatomy && <button type="button" className="sr-only" onClick={replay}>Replay the headline sketch</button>}
    </>
  )
}
