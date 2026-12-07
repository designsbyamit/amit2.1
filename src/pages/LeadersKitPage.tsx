import PageHeader from '../components/ui/PageHeader'
import { allResources, ResourceCard, type Resource } from '../components/sections/Resources'

/** Leaders Kit: the guides for people who lead design teams. Leading Design, the Hiring Guide and the Reading List. */
const hiring: Resource = {
  id: 'hiring-guide', group: 'Leaders Kit', motif: 'checklist', tone: 'teal', kind: 'Guide', topics: ['hiring', 'leadership'],
  title: 'Hiring is an experience problem',
  type: ['Guide', 'Worksheets'],
  description: 'Hiring as an experience to design: the patterns that hold design hiring back, an on-site assignment case study, and worksheets for your team.',
  outcomes: ['Hiring patterns that hold teams back', 'An on-site assignment case study', 'Worksheets for your team'], tags: ['Hiring', 'Leadership'], filterTags: [],
  imageId: '', imageAlt: '', internalUrl: '/resources/hiring-experience', previewLabel: 'Read the hiring guide',
}

const hireRef: Resource = {
  id: 'how-i-hire', group: 'Leaders Kit', motif: 'checklist', tone: 'graphite', kind: 'Reference', topics: ['hiring', 'process'],
  title: 'How I hire: a hiring playbook for design teams',
  type: ['Playbook', 'Worksheets'],
  description: 'A hiring system for design teams, built from scratch with HR: role definition, employer story, candidate and interviewer journeys, evaluation, candidate care and onboarding, with downloadable worksheets.',
  outcomes: ['A hiring system built with HR', 'Downloadable worksheets'], tags: ['Hiring', 'Leadership'], filterTags: [],
  imageId: '', imageAlt: '', internalUrl: '/resources/hiring', previewLabel: 'Open the playbook',
}

export default function LeadersKitPage() {
  const items = [allResources.find(r => r.id === 'leading-design'), hiring, hireRef, allResources.find(r => r.id === 'reading-list')].filter((r): r is Resource => !!r)
  return (
    <>
      <PageHeader mark="lead" label="Leadership" title="The Leaders Kit." subtitle="Guides, a hiring playbook and a reading list for people who lead design teams." />
      <section className="relative pb-24 md:pb-32">
        <div className="container-site">
          {items.map((r, i) => <div key={r.id} id={r.id}><ResourceCard resource={r} index={i} /></div>)}
        </div>
      </section>
    </>
  )
}
