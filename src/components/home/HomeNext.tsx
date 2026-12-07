import { Link } from 'react-router-dom'

/** The close of the home page: two ways onward, chosen by what the reader wants to know (Amit, 7 Dec 2026). */
const paths = [
  { to: '/craft', title: 'How I work', body: 'The case studies, from the business problem to the shipped experience.' },
  { to: '/leadership', title: 'How I lead', body: 'The journey, the teams, the community and how I hire.' },
]

export default function HomeNext() {
  return (
    <section className="section-y hairline-top" aria-labelledby="home-next-h">
      <div className="container-site">
        <h2 id="home-next-h" className="text-overline text-ink-3 mb-8 md:mb-10">Where next</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {paths.map(p => (
            <Link key={p.to} to={p.to} className="card group flex flex-col gap-4 transition-colors hover:bg-surface-1">
              <span className="text-display-l text-ink">{p.title} <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span></span>
              <span className="text-body text-ink-2 max-w-measure-xl">{p.body}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
