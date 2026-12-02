import { Link } from 'react-router-dom'
import { caseStudies } from '../../data/work'
import { playbackById } from '../../data/playbacks'
import ProjectCard from '../playback/ProjectCard'

/** The three open case studies, in this order. */
export const openCaseIds = ['sap-agentic', 'sap-compositional', 'engaze']

/** Selected work: three projects, one frame each, stacked. No sideways scrolling. */
/** The practice work each case ties back to. */
const practice: Record<string, { to: string; label: string; external?: boolean }> = {
  'sap-agentic': { to: '/axf/', label: 'Agentic Experience Handbook', external: true },
  engaze: { to: '/resources/conversation-experience', label: 'Conversation Experience playbook' },
}

export default function HomeWork() {
  const items = openCaseIds
    .map(id => ({ cs: caseStudies.find(c => c.id === id), pb: playbackById(id) }))
    .filter((x): x is { cs: NonNullable<typeof x.cs>; pb: NonNullable<typeof x.pb> } => !!x.cs && !!x.pb)
  return (
    <section className="section-y hairline-top" id="selected-work" aria-labelledby="home-work-h">
      <div className="container-site">
        <div className="flex items-end justify-between gap-6 mb-4 md:mb-6">
          <h2 id="home-work-h" className="text-voice-h2 text-ink">Selected work</h2>
          <Link to="/craft" className="btn btn-ghost">See all work</Link>
        </div>
        <ul>
          {items.map(({ cs, pb }, i) => (
            <li key={cs.id} className={`list-none ${i > 0 ? 'hairline-top' : ''}`}>
              <ProjectCard cs={cs} pb={pb} variant="row" showNumber={false} />
              {practice[cs.id] && (
                <p className="pb-8 md:pb-10 -mt-2 flex flex-wrap items-baseline gap-x-3">
                  <span className="text-label text-ink-3">Practice behind it</span>
                  {practice[cs.id].external
                    ? <a href={practice[cs.id].to} className="text-label text-ink hover:underline whitespace-nowrap">{practice[cs.id].label} &rarr;</a>
                    : <Link to={practice[cs.id].to} className="text-label text-ink hover:underline whitespace-nowrap">{practice[cs.id].label} &rarr;</Link>}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
