import { Link } from 'react-router-dom'
import { menuWorks, pillars, previousWorkIds } from '../../data/ia'
import { playbackById } from '../../data/playbacks'
import ProjectCard from '../playback/ProjectCard'
import CaseTags from '../ds/CaseTags'

const Lock = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.5" /><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" /></svg>
)

function Group({ title, ids, first }: { title: string; ids: string[]; first?: boolean }) {
  const items = ids.map(id => menuWorks.find(c => c.id === id)).filter((c): c is NonNullable<typeof c> => !!c)
  return (
    <div className={first ? '' : 'mt-16 md:mt-24'}>
      <h2 className="text-overline text-ink-3 mb-6">{title}</h2>
      <ul>
        {items.map(cs => {
          const pb = playbackById(cs.id)
          if (!pb) return null
          return <li key={cs.id} className="hairline-top list-none"><ProjectCard cs={cs} pb={pb} variant="row" headingLevel="h3" showNumber={false} /></li>
        })}
      </ul>
      <div className="hairline-top" />
    </div>
  )
}

/** The rest of the work: a quiet list. Each opens the access-code page. */
function ByAccessCode({ ids }: { ids: string[] }) {
  const items = ids.map(id => ({ cs: menuWorks.find(c => c.id === id), pb: playbackById(id) })).filter((x): x is { cs: NonNullable<typeof x.cs>; pb: NonNullable<typeof x.pb> } => !!x.cs && !!x.pb)
  return (
    <div className="mt-16 md:mt-24">
      <h2 className="text-overline text-ink-3">More work, by access code</h2>
      <p className="text-body text-ink-2 mt-3 mb-6 max-w-2xl">These case studies are shared with an access code. Open one to enter yours, or ask for it.</p>
      <ul>
        {items.map(({ cs, pb }) => (
          <li key={cs.id} className="hairline-top list-none">
            <Link to={`/craft/${cs.id}`} className="group grid-site gap-y-2 py-6 md:py-7 items-baseline" data-cursor="project">
              <h3 className="col-span-4 md:col-span-6 text-title text-ink group-hover:underline decoration-1 underline-offset-[0.18em]">{pb.headline}</h3>
              <p className="col-span-4 md:col-span-4 text-label text-ink-3"><CaseTags category={cs.category} /></p>
              <p className="col-span-4 md:col-span-2 text-label text-ink-2 inline-flex items-center gap-2 md:justify-end"><Lock />Access code</p>
            </Link>
          </li>
        ))}
      </ul>
      <div className="hairline-top" />
    </div>
  )
}

/** Works: the three open case studies, then the rest by access code. */
export default function WorksBento() {
  return (
    <section className="relative pb-16 md:pb-24" id="work">
      <div className="container-site">
        {pillars.map((p, i) => <Group key={p.name} title={p.name} ids={p.ids} first={i === 0} />)}
        <ByAccessCode ids={previousWorkIds} />
      </div>
    </section>
  )
}
