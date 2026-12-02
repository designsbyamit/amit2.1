import { Link } from 'react-router-dom'
import { colleagueTestimonials } from '../../data/testimonials'

/** One colleague's voice on the home page, and a way to the rest. */
export default function HomeTestimonial() {
  const t = colleagueTestimonials.find(x => x.name.startsWith('Stepan')) ?? colleagueTestimonials[0]
  return (
    <section className="section-y hairline-top" aria-labelledby="home-voices-h">
      <div className="container-site grid-site gap-y-8">
        <h2 id="home-voices-h" className="col-span-4 md:col-span-3 text-overline text-ink-3">What colleagues say</h2>
        <figure className="col-span-4 md:col-span-9">
          <blockquote className="text-voice-quote text-ink">&ldquo;{t.quote}&rdquo;</blockquote>
          <figcaption className="mt-8">
            <p className="text-body-sm text-ink">{t.name}</p>
            <p className="text-caption text-ink-3">{t.role}</p>
          </figcaption>
          <div className="mt-8"><Link to="/about#testimonials" className="btn btn-ghost">More from colleagues</Link></div>
        </figure>
      </div>
    </section>
  )
}
