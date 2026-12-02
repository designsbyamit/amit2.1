import { Link } from 'react-router-dom'
import { caseStudies } from '../../data/work'
import { playbackById } from '../../data/playbacks'
import ProjectCard from '../playback/ProjectCard'

/** The three open case studies, in this order. */
export const openCaseIds = ['sap-agentic', 'engaze', 'airline-app']

/** Selected work: three projects, one frame each, stacked. No sideways scrolling. */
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
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
