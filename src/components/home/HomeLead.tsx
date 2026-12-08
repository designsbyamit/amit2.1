import { Link } from 'react-router-dom'
import Button from '../ds/Button'
import { stories, storySlug } from '../../data/leadership'

/** Leadership in one statement, one story from it, and the way to the rest. */
export default function HomeLead() {
  const story = stories.find(s => s.id === 'story-sap-community')
  return (
    <section className="section-y hairline-top" aria-labelledby="home-lead-h">
      <div className="container-site grid-site gap-y-8">
        <p className="col-span-4 md:col-span-3 text-overline text-ink-3">Leadership</p>
        <div className="col-span-4 md:col-span-9 flex flex-col gap-10 items-start">
          <h2 id="home-lead-h" className="text-voice-statement text-ink">Craft grows through practice. Leading means choosing what to keep practising.</h2>
          {story && (
            <Link to={`/leadership/stories/${storySlug(story)}`} className="card group grid md:grid-cols-2 gap-6 !p-0 overflow-hidden w-full transition-colors hover:bg-surface-1">
              <img src={`${import.meta.env.BASE_URL}images/design-hub/film-poster.webp`} alt="Impulse India, the Design Hub India event" className="w-full h-full object-cover aspect-video md:aspect-auto" loading="lazy" />
              <div className="p-6 md:p-8 flex flex-col gap-4 justify-center">
                <p className="text-overline text-ink-3">A leadership story</p>
                <h3 className="text-title text-ink">{story.title}</h3>
                <p className="text-body text-ink-2">{story.narrative[0]}</p>
                <span className="text-label text-ink">Read the story <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span></span>
              </div>
            </Link>
          )}
          <Button to="/leadership" arrow>Explore my leadership</Button>
        </div>
      </div>
    </section>
  )
}
