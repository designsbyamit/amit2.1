import { Link } from 'react-router-dom'
import { colleagueTestimonials, clientTestimonials } from '../../data/testimonials'

/** What leads and clients say: Stepan first, large; then one more lead and one client, and the way to the rest. */
export default function HomeTestimonial() {
  const lead = colleagueTestimonials.find(x => x.name.startsWith('Stepan')) ?? colleagueTestimonials[0]
  const lead2 = colleagueTestimonials.find(x => x.name.startsWith('Manjusha'))
  const client = clientTestimonials[0]
  const more = [lead2, client].filter((x): x is NonNullable<typeof x> => !!x)
  return (
    <section className="section-y hairline-top" aria-labelledby="home-voices-h">
      <div className="container-site grid-site gap-y-8">
        <h2 id="home-voices-h" className="col-span-4 md:col-span-3 text-overline text-ink-3">What clients and leads say</h2>
        <div className="col-span-4 md:col-span-9 flex flex-col gap-10">
          <figure>
            <blockquote className="text-voice-quote text-ink">&ldquo;{lead.quote}&rdquo;</blockquote>
            <figcaption className="mt-8">
              <p className="text-body-sm text-ink">{lead.name}</p>
              <p className="text-caption text-ink-3">{lead.role}</p>
            </figcaption>
          </figure>
          <div className="grid md:grid-cols-2 gap-6">
            {more.map(t => (
              <figure key={t.name} className="card">
                <blockquote className="text-body text-ink-2">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-5">
                  <p className="text-body-sm text-ink">{t.name}</p>
                  <p className="text-caption text-ink-3">{t.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <div><Link to="/about#testimonials" className="btn btn-ghost">More on the About page</Link></div>
        </div>
      </div>
    </section>
  )
}
