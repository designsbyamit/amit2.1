import { useState } from 'react'
import { SectionLabel, SectionMore } from '../home/HomeLabel'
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
    clientTestimonials[0],
    colleagueTestimonials.find(x => x.name.startsWith('Manjusha')),
  ].filter((x): x is Testimonial => !!x)
  return (
    <section className="section-y hairline-top" aria-labelledby="home-voices-h">
      <div className="container-site">
        <SectionLabel id="home-voices-h">A little perspective from others</SectionLabel>
        <div className="grid md:grid-cols-3 gap-6 items-start">
          {items.map(t => <Card key={t.name} t={t} />)}
        </div>
        <SectionMore to="/about#testimonials">View all quotes</SectionMore>
      </div>
    </section>
  )
}
