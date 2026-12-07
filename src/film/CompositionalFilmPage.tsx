import Player from './Player'
import { KHook, KProblem, KApproach, KWork, KOutcome } from './scenesCompositional'
import type { Chapter } from './engine'

const chapters: Chapter[] = [{ at: 0, label: 'The hook' }, { at: 5, label: 'The problem' }, { at: 14, label: 'The approach' }, { at: 28, label: 'The path' }, { at: 46, label: 'The toolkit' }]

import { storyTitles } from '../data/storyTitles'

export default function CompositionalFilmPage() {
  return (
    <Player
      audioSrc="/audio/compositional-film-score.mp3"
      duration={54}
      length="54 s"
      title={storyTitles['sap-compositional'].name}
      subtitle={storyTitles['sap-compositional'].headline}
      chapters={chapters}
      backTo="/craft/sap-compositional/details"
      backLabel="← Back to the case study"
      render={t => <><KHook t={t} /><KProblem t={t} /><KApproach t={t} /><KWork t={t} /><KOutcome t={t} /></>}
    />
  )
}
