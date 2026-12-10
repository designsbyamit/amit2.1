import { useState, type ReactNode } from 'react'
import VideoModal from '../ui/VideoModal'
import { films } from '../../data/films'
import { prototypeUrl } from '../../data/prototypes'
import { heroShots } from '../../data/heroShots'
import { storyTitles } from '../../data/storyTitles'
import './case-template.css'

const B = import.meta.env.BASE_URL

/** The hero every case study shares. The words sit on solid ground and the picture sits below them, whole and unmarked
 *  by any text, so neither competes with the other. The first thing a reader sees is the work itself, with no annotations. */
export default function CaseHero({ id, kicker, title, strap, facts, children, figure, filmLabel = 'Watch the film', showPrototype = true, tags }: {
  id: string
  crumb?: string
  kicker: string
  title: string
  strap?: string
  facts?: [string, string | undefined][]
  /** Extra rows under the strap, such as tags. */
  children?: ReactNode
  /** A picture that sits beside the words on wide screens. Without it the cover sits below them. */
  figure?: ReactNode
  filmLabel?: string
  showPrototype?: boolean
  /** Category chips shown above the title in place of the plain kicker line. */
  tags?: string[]
}) {
  const [watching, setWatching] = useState(false)
  const film = films[id]
  const proto = prototypeUrl(id)
  const shot = heroShots[id]
  const cover = `${B}images/covers/${id}`
  // The words come from one table, so every case opens with the same name, headline and subtext as the rest of the site.
  const st = storyTitles[id]
  if (st) { title = st.headline; strap = st.subtext }
  return (
    <header className={`case-hero3${figure ? ' case-hero3--split' : ''}`}>
      <div className="container-site">
        <div className={figure ? 'case-hero3__grid' : undefined}>
          <div>
            {tags?.length
              ? <ul className="case-hero3__chips case-hero3__kicker" aria-label="Categories">{tags.map(t => <li key={t} className="case-chip">{t}</li>)}</ul>
              : <p className="text-overline text-ink-3 case-hero3__kicker">{kicker}</p>}
            <h1 className={`${figure ? 'text-display-l' : 'text-display-xl'} case-hero3__title`} style={{ textWrap: 'balance' }}>{title}</h1>
            <div className="case-hero3__row">
              {strap && <p className="text-body-lg text-ink-2 case-hero3__strap">{strap}</p>}
              <div className="case-hero3__cta">
                {film && <button type="button" className="btn btn-primary" onClick={() => setWatching(true)}>{filmLabel}</button>}
                {proto && showPrototype && <a href={proto} target="_blank" rel="noopener" className="btn btn-secondary">Try the prototype</a>}
                {!film && !(proto && showPrototype) && <a href="#story" className="btn btn-secondary" onClick={e => { e.preventDefault(); document.getElementById('story')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }}>Read the story</a>}
              </div>
            </div>
            {children}
          </div>
          {figure ? <div className="case-hero3__stage">{figure}</div> : (
            <figure className="case-hero3__fig case-hero3__cover">
              {shot
                ? <img className="ui-shot" src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} fetchPriority="high" decoding="async" />
                : <img className="ui-shot" src={`${cover}-1600.webp`} srcSet={`${cover}-640.webp 640w, ${cover}-1600.webp 1600w`} sizes="(min-width: 1280px) 1200px, 100vw" alt="" width={1800} height={1000} fetchPriority="high" decoding="async" />}
            </figure>
          )}
        </div>

        {facts && facts.some(([, v]) => !!v) && (
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-8 hairline-top max-w-5xl">
            {facts.filter(([, v]) => !!v).map(([k, v]) => <div key={k}><dt className="text-overline text-ink-3">{k}</dt><dd className="text-body mt-2 text-ink">{v}</dd></div>)}
          </dl>
        )}
      </div>
      <span id="story" aria-hidden="true" className="block h-0" />
      {watching && film && <VideoModal src={film.to} title={film.title} onClose={() => setWatching(false)} />}
    </header>
  )
}
