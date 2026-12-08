/** The companies and brands the work has been done for, from Amit's logo sheet. Greyscale images in public/images/brands (a dark and a light version of each).
 *  ratio is width over height; sizes are set so every mark carries about the same visual weight. */
const logos = [
  { id: 'infosys', name: 'Infosys', ratio: 2.542 },
  { id: 'photon', name: 'Photon Interactive', ratio: 4.000 },
  { id: 'intel', name: 'Intel', ratio: 2.583 },
  { id: 'accenture', name: 'Accenture', ratio: 3.802 },
  { id: 'apple', name: 'Apple', ratio: 0.812 },
  { id: 'goldman-sachs', name: 'Goldman Sachs', ratio: 2.615 },
  { id: 'verizon', name: 'Verizon', ratio: 4.458 },
  { id: 'hpe', name: 'Hewlett Packard Enterprise', ratio: 3.500 },
  { id: 'bnsf', name: 'BNSF Railway', ratio: 5.271 },
  { id: 'swiss-re', name: 'Swiss Re', ratio: 4.250 },
  { id: 'scholastic', name: 'Scholastic', ratio: 8.333 },
  { id: 'nestle', name: 'Nestle', ratio: 3.542 },
  { id: 'network18', name: 'Network18', ratio: 4.365 },
  { id: 'generali', name: 'Generali', ratio: 7.177 },
  { id: 'allstate', name: 'Allstate', ratio: 4.490 },
  { id: 'diageo', name: 'Diageo', ratio: 4.646 },
  { id: 'basf', name: 'BASF', ratio: 5.271 },
  { id: 'sap', name: 'SAP', ratio: 2.021 },
]

const AREA = 3800
const size = (ratio: number) => {
  const h = Math.min(40, Math.sqrt(AREA / ratio))
  return { height: h, width: h * ratio }
}

export default function HomeBrands() {
  const base = import.meta.env.BASE_URL
  return (
    <section className="section-y hairline-top" aria-labelledby="home-brands-h">
      <div className="container-site grid-site gap-y-8">
        <h2 id="home-brands-h" className="col-span-4 md:col-span-3 text-overline text-ink-3">Brands I have designed for</h2>
        <ul className="col-span-4 md:col-span-9 flex flex-wrap items-center gap-x-10 gap-y-9">
          {logos.map(l => {
            const s = size(l.ratio)
            return (
              <li key={l.id} className="list-none flex items-center" style={{ height: 40 }}>
                <img src={`${base}images/brands/${l.id}-dark.png`} alt={l.name} width={Math.round(s.width)} height={Math.round(s.height)} className="brand-dark" loading="lazy" />
                <img src={`${base}images/brands/${l.id}-light.png`} alt="" aria-hidden="true" width={Math.round(s.width)} height={Math.round(s.height)} className="brand-light" loading="lazy" />
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
