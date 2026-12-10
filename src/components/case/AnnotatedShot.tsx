import './case-template.css'

export type Pin = { x: number; y: number; title: string; body: string }

/** A screen with numbered pins and the same numbers listed beside it, so the solution is explained where it is drawn.
 *  x and y are percentages of the picture. Annotations are written from the case's own notes, never invented. */
export default function AnnotatedShot({ src, alt, pins, caption, tall = false }: { src: string; alt: string; pins: Pin[]; caption?: string; tall?: boolean }) {
  return (
    <figure className={tall ? 'annot annot--tall' : 'annot'}>
      <div className="annot__shot">
        <img className="ui-shot" src={src} alt={alt} loading="lazy" decoding="async" />
        {pins.map((p, i) => <span key={p.title} className="annot__pin" style={{ left: `${p.x}%`, top: `${p.y}%` }} aria-hidden="true">{i + 1}</span>)}
      </div>
      <div>
        <ol className="annot__list">
          {pins.map((p, i) => (
            <li key={p.title}><span className="annot__n" aria-hidden="true">{i + 1}</span><div><p className="text-title text-ink">{p.title}</p><p className="text-body text-ink-2 mt-1">{p.body}</p></div></li>
          ))}
        </ol>
        {caption && <figcaption className="text-body-sm text-ink-3 mt-6">{caption}</figcaption>}
      </div>
    </figure>
  )
}
