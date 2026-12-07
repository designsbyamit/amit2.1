import { useEffect } from 'react'
import Player from './Player'
import { Frame, Open, Brief, Tim, Research, Decision, Space, Activate, Bandwidth, Tested, Impact, Sign, IMAGES, DURATION, at } from './scenesDnm'
import type { Chapter } from './engine'
import { storyTitles } from '../data/storyTitles'

const chapters: Chapter[] = [
  { at: 0, label: 'Cold open' }, { at: at(4), label: 'The brief' }, { at: at(10), label: 'The person' }, { at: at(16), label: 'Research' },
  { at: at(22), label: 'The decision' }, { at: at(28), label: 'The design' }, { at: at(32), label: 'Service activation' }, { at: at(40), label: 'Bandwidth upgrade' },
  { at: at(48), label: 'Tested with users' }, { at: at(53), label: 'The impact' },
]

export default function DNetworxFilmPage() {
  useEffect(() => { IMAGES.forEach(src => { const im = new Image(); im.src = src }) }, [])
  return (
    <Player
      audioSrc="/audio/dnetworx-film-score.mp3"
      title={storyTitles.dnetworx.name}
      subtitle="A short documentary: a self-serve network tool customers could not find, the person we designed for, the decision that shaped adoption, the redesigned activation and bandwidth flows, the usability test and the result."
      chapters={chapters}
      backTo="/craft/dnetworx/details"
      backLabel="← Back to the case study"
      duration={DURATION}
      render={t => <><Open t={t} /><Brief t={t} /><Tim t={t} /><Research t={t} /><Decision t={t} /><Space t={t} /><Activate t={t} /><Bandwidth t={t} /><Tested t={t} /><Impact t={t} /><Sign t={t} /><Frame t={t} /></>}
    />
  )
}
