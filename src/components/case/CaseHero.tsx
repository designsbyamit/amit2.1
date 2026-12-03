import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Breadcrumb from '../ds/Breadcrumb'
import VideoModal from '../ui/VideoModal'
import { films } from '../../data/films'
import './case-template.css'

const B = import.meta.env.BASE_URL

/** The hero every case study shares: a full-bleed cover behind a giant, punchy title, a way into the film where one exists, and the facts.
 *  Same size, same layout on every case, so the pages read as one series. */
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
  const src = `${B}images/covers/${id}`
  return (
    <header className="case-hero2">
      <img className="case-hero2__bg ui-shot" src={`${src}-1600.webp`} srcSet={`${src}-640.webp 640w, ${src}-1600.webp 1600w`} sizes="100vw" alt="" width={1800} height={1000} fetchPriority="high" decoding="async" />
      <div className="case-hero2__scrim" aria-hidden="true" />
      <div className="container-site relative pt-28 md:pt-14 pb-14 md:pb-20">
        <Breadcrumb items={[{ label: 'Works', to: '/craft' }, { label: crumb }]} />
        <p className="text-overline text-ink-3 mt-16 md:mt-28">{kicker}</p>
        <h1 className="text-display-xl mt-5 max-w-5xl" style={{ color: 'rgb(var(--white-rgb))', textWrap: 'balance' }}>{title}</h1>
        {strap && <p className="text-body-lg text-ink-2 mt-6 max-w-measure-xl">{strap}</p>}
        <div className="case-hero2__cta">
          {film && <button type="button" className="btn btn-primary" onClick={() => setWatching(true)}>Watch the film</button>}
          <a href="#story" className="btn btn-secondary" onClick={e => { e.preventDefault(); document.getElementById('story')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }}>Read the story</a>
          {film && <Link to={film.to} className="sr-only">Open the film page</Link>}
        </div>
        {children}
        {facts && facts.length > 0 && (
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-8 hairline-top max-w-5xl">
            {facts.filter(([, v]) => !!v).map(([k, v]) => <div key={k}><dt className="text-overline text-ink-3">{k}</dt><dd className="text-title mt-2" style={{ color: 'rgb(var(--white-rgb))' }}>{v}</dd></div>)}
          </dl>
        )}
      </div>
      <span id="story" aria-hidden="true" className="block h-0" />
      {watching && film && <VideoModal src={film.to} title={film.title} onClose={() => setWatching(false)} />}
    </header>
  )
}
