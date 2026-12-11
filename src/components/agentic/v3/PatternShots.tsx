import { useState } from 'react'
import './v3.css'

const B = import.meta.env.BASE_URL
const src = (n: string) => `${B}images/case-studies/sap-agentic-proto/${n}.webp`
export interface ShotFrame { img: string; label: string }

/** The screens of one pattern, still, on a lit stage. A row of pills switches between them. */
export default function PatternShots({ frames, name }: { frames: ShotFrame[]; name: string }) {
  const [i, setI] = useState(0)
  return (
    <figure className="m-0">
      <div className="ps-stage">
        <div className="ps-win" role="img" aria-label={`${name}: ${frames[i].label}`}>
          {frames.map((f, k) => <img key={f.img} className="ps-img ui-shot" data-on={k === i} src={src(f.img)} alt="" width={2880} height={1798} loading="lazy" decoding="async" />)}
        </div>
      </div>
      {frames.length > 1 && (
        <div className="ps-tabs" role="group" aria-label={`${name}, screens`}>
          {frames.map((f, k) => <button key={f.img} type="button" className="ps-tab" aria-pressed={k === i} onClick={() => setI(k)}>{f.label}</button>)}
        </div>
      )}
      {frames.length === 1 && <figcaption className="text-label text-ink-3 mt-s20">{frames[0].label}</figcaption>}
    </figure>
  )
}
