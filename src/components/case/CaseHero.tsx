import { useState, type ReactNode } from 'react'
import Breadcrumb from '../ds/Breadcrumb'
import VideoModal from '../ui/VideoModal'
import { films } from '../../data/films'
import { prototypeUrl } from '../../data/prototypes'
import { heroShots } from '../../data/heroShots'
import './case-template.css'

const B = import.meta.env.BASE_URL

/** The hero every case study shares. The words sit on solid ground and the picture sits below them, whole and unmarked
 *  by any text, so neither competes with the other. Where a case has an annotated screen, numbered pins explain it. */
export default function CaseHero({ id, crumb, kicker, title, strap, facts, children }: {
  id: string
  crumb: string
  kicker: string
  title: string
  strap?: string
  facts?: [string, string | undefined][]
  /** Extra rows under the strap, such as tags. */
  children?: ReactNode
}) {
  const [watching, setWatching] = useState(false)
  const film = films[id]
  const proto = prototypeUrl(id)
  const shot = heroShots[id]
  const cover = `${B}images/covers/${id}`
  return (
    <header className="case-hero3">
      <div className="container-site">
        <Breadcrumb items={[{ label: 'Works', to: '/craft' }, { label: crumb }]} />
        <p className="text-overline text-ink-3 case-hero3__kicker">{kicker}</p>
        <h1 className="text-display-xl case-hero3__title" style={{ textWrap: 'balance' }}>{title}</h1>
        <div className="case-hero3__row">
          {strap && <p className="text-body-lg text-ink-2 case-hero3__strap">{strap}</p>}
          <div className="case-hero3__cta">
            {film && <button type="button" className="btn btn-primary" onClick={() => setWatching(true)}>Watch the film</button>}
            {proto && <a href={proto} target="_blank" rel="noopener" className="btn btn-secondary">Try the prototype</a>}
            {!film && !proto && <a href="#story" className="btn btn-secondary" onClick={e => { e.preventDefault(); document.getElementById('story')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }}>Read the story</a>}
          </div>
        </div>
        {children}

        {shot ? (
          <figure className="annot case-hero3__fig">
            <div className="annot__shot">
              <img className="ui-shot" src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} fetchPriority="high" decoding="async" />
              {shot.pins.map((p, i) => <span key={p.title} className="annot__pin" style={{ left: `${p.x}%`, top: `${p.y}%` }} aria-hidden="true">{i + 1}</span>)}
            </div>
            <ol className="annot__list">
              {shot.pins.map((p, i) => (
                <li key={p.title}><span className="annot__n" aria-hidden="true">{i + 1}</span><div><p className="annot-t text-ink">{p.title}</p><p className="text-body-sm text-ink-3 mt-1">{p.body}</p></div></li>
              ))}
            </ol>
          </figure>
        ) : (
          <figure className="case-hero3__fig case-hero3__cover">
            <img className="ui-shot" src={`${cover}-1600.webp`} srcSet={`${cover}-640.webp 640w, ${cover}-1600.webp 1600w`} sizes="(min-width: 1280px) 1200px, 100vw" alt="" width={1800} height={1000} fetchPriority="high" decoding="async" />
          </figure>
        )}

        {facts && facts.some(([, v]) => !!v) && (
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-8 hairline-top max-w-5xl">
            {facts.filter(([, v]) => !!v).map(([k, v]) => <div key={k}><dt className="text-overline text-ink-3">{k}</dt><dd className="text-title mt-2 text-ink">{v}</dd></div>)}
          </dl>
        )}
      </div>
      <span id="story" aria-hidden="true" className="block h-0" />
      {watching && film && <VideoModal src={film.to} title={film.title} onClose={() => setWatching(false)} />}
    </header>
  )
}
