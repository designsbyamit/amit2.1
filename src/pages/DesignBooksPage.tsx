import PageHeader from '../components/ui/PageHeader'
import { hubById } from '../data/resourceHub'
import { books } from '../data/designBooks'

/** Resources · Design Books: thirteen books, one list. */
export default function DesignBooksPage() {
  const s = hubById['design-books']
  return (
    <>
      <PageHeader label={`Resources · ${s.name}`} title={s.title} subtitle={s.subtitle} image={s.image} imagePosition={s.imagePosition} mono imageAlt={s.imageAlt} />
      <section className="section-y hairline-top">
        <div className="container-site">
          <ol>
            {books.map((b, i) => (
              <li key={b.title} className="hairline-top py-7 grid grid-cols-[2.5rem_1fr] md:grid-cols-[4rem_1fr_1.4fr] gap-x-6 gap-y-2 items-baseline">
                <span className="text-label text-ink-3">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h2 className="text-title text-ink">{b.title}</h2>
                  <p className="text-body-sm text-ink-3 mt-1">{b.by}</p>
                </div>
                <p className="text-body text-ink-2 col-start-2 md:col-start-auto max-w-measure-xl">{b.about}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
