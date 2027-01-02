import ResourceCover from '../ds/ResourceCover'
import { hubById } from '../../data/resourceHub'
import { SectionLabel, SectionMore } from './HomeLabel'

/** One featured resource: the Agentic Experience Playbook. */
export default function HomeResources() {
  const item = hubById.playbooks.groups.flatMap(g => g.items).find(i => i.title === 'Agentic Experience Playbook')
  if (!item) return null
  return (
    <section className="section-y hairline-top" aria-labelledby="home-res-h">
      <div className="container-site">
        <SectionLabel id="home-res-h">Resources &middot; Building Now</SectionLabel>
        <a href={item.href} target="_blank" rel="noopener noreferrer" className="card group grid md:grid-cols-3 gap-6 !p-0 overflow-hidden w-full transition-colors hover:bg-surface-1">
          <div className="p-6 md:p-8 md:pr-0 md:col-span-1"><ResourceCover title={item.title} kind={item.kind} motif={item.motif} tone={item.tone} index={1} /></div>
          <div className="p-6 md:p-12 md:col-span-2 flex flex-col gap-6 justify-center">
            <p className="text-overline text-ink-3">{item.kind}</p>
            <h3 className="text-title text-ink">{item.title}</h3>
            <p className="text-body text-ink-2">{item.text}</p>
            <span className="text-label text-ink">Open the playbook <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span><span className="sr-only"> (opens in a new tab)</span></span>
          </div>
        </a>
        <SectionMore to="/resources">View all resources</SectionMore>
      </div>
    </section>
  )
}
