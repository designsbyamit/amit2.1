import { useEffect } from 'react'
import Player from './Player'
import { Frame, Hook, Setup, People, Problem, Beyond, Concept, Solution, Impact, Next, IMAGES, at } from './scenesAgentic'
import type { Chapter } from './engine'

const chapters: Chapter[] = [
  { at: 0, label: 'Cold open' }, { at: at(4), label: 'The request' }, { at: at(8), label: 'The people' }, { at: at(12), label: 'The problem' }, { at: at(20), label: 'Not only Tervana' },
  { at: at(24), label: 'The idea' }, { at: at(32), label: 'The solution' }, { at: at(45), label: 'The impact' }, { at: at(52), label: 'What’s next' },
]

export default function AgenticFilmPage() {
  useEffect(() => { IMAGES.forEach(src => { const im = new Image(); im.src = src }) }, [])
  return (
    <Player
      audioSrc="/audio/agentic-film-unfolding-path.mp3"
      title="Agentic Order Confirmation"
      subtitle="A short documentary on autonomous order confirmations: Tervana’s story, and why it matters to every company that buys from suppliers."
      chapters={chapters}
      backTo="/craft/sap-agentic/details"
      backLabel="← Back to the case study"
      duration={116}
      render={t => <><Hook t={t} /><Setup t={t} /><People t={t} /><Problem t={t} /><Beyond t={t} /><Concept t={t} /><Solution t={t} /><Impact t={t} /><Next t={t} /><Frame t={t} /></>}
    />
  )
}
