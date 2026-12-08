import { brands } from '../../data/brands'
import { brandMarks } from '../../data/brandMarks'

const key = (n: string) => n.toLowerCase()

/** Where the work has been done: one-colour marks where a mark is available, plain names otherwise. */
export default function HomeBrands() {
  return (
    <section className="section-y hairline-top" aria-labelledby="home-brands-h">
      <div className="container-site grid-site gap-y-8">
        <h2 id="home-brands-h" className="col-span-4 md:col-span-3 text-overline text-ink-3">Brands I have designed for</h2>
        <ul className="col-span-4 md:col-span-9 flex flex-wrap items-center gap-x-10 gap-y-8 text-ink-2">
          {brands.map(b => {
            const m = brandMarks[key(b)]
            return (
              <li key={b} className="list-none flex items-center h-8">
                {m
                  ? <svg role="img" aria-label={b} viewBox={m.viewBox} className={`${key(b) === 'hpe' ? 'w-12' : key(b) === 'intel' ? 'w-12' : 'w-7'} h-8 fill-current`}><path d={m.d} /></svg>
                  : <span className="text-body text-ink-2">{b}</span>}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
