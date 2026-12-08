import { useState } from 'react'
import { Link } from 'react-router-dom'
import { colleagueTestimonials, clientTestimonials, type Testimonial } from '../../data/testimonials'

/** The opening words of a quote, cut at a word, for the closed card. */
const WORDS = 26
const opening = (q: string) => {
  const w = q.split(/\s+/)
  return w.length <= WORDS ? q : w.slice(0, WORDS).join(' ').replace(/[,.;:‘’'"-]+$/, '') + '…'
}

function Card({ t }: { t: Testimonial }) {
  const [open, setOpen] = useState(false)
  const long = t.quote.split(/\s+/).length > WORDS
  return (
    <figure className="card flex flex-col gap-5">
      <blockquote className="text-body text-ink-2">&ldquo;{open || !long ? t.quote : opening(t.quote)}&rdquo;</blockquote>
      <figcaption>
        <p className="text-body-sm text-ink">{t.name}</p>
        <p className="text-caption text-ink-3">{t.role}</p>
      </figcaption>
      {long && (
        <button type="button" onClick={() => setOpen(v => !v)} aria-expanded={open} className="text-label text-ink self-start underline underline-offset-4 decoration-[var(--line-control)] hover:decoration-current">
          {open ? 'Show less' : 'Read the full note'}
        </button>
      )}
    </figure>
  )
}

/** What leads and clients say: three short cards, each opens to the full note. */
export default function HomeTestimonial() {
  const items = [
    colleagueTestimonials.find(x => x.name.startsWith('Stepan')),
    colleagueTestimonials.find(x => x.name.startsWith('Manjusha')),
    clientTestimonials[0],
  ].filter((x): x is Testimonial => !!x)
  return (
    <section className="section-y hairline-top" aria-labelledby="home-voices-h">
      <div className="container-site">
        <div className="flex items-end justify-between gap-6 mb-8 md:mb-10">
          <h2 id="home-voices-h" className="text-overline text-ink-3">What clients and leads say</h2>
          <Link to="/about#testimonials" className="btn btn-ghost">More on the About page</Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6 items-start">
          {items.map(t => <Card key={t.name} t={t} />)}
        </div>
      </div>
    </section>
  )
}
