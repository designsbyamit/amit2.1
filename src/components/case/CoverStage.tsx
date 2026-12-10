import './case-template.css'

const B = import.meta.env.BASE_URL

/** A cover composition for the split hero. Its edges melt into the page ground with a soft gradient, so the picture reads as light on the page and not as a pasted rectangle. */
export default function CoverStage({ id, alt }: { id: string; alt: string }) {
  const c = `${B}images/covers/${id}`
  return (
    <div className="cvs">
      <img className="cvs-img ui-shot" src={`${c}-1600.webp`} srcSet={`${c}-640.webp 640w, ${c}-1600.webp 1600w`} sizes="(min-width: 1024px) 50vw, 100vw" alt={alt} width={1600} height={1000} fetchPriority="high" decoding="async" />
    </div>
  )
}

/** Three phone screens of one app, in layers: the centre one in front, the two beside it tilted away. */
export function PhoneStage({ shots, alt }: { shots: [string, string, string]; alt: string }) {
  return (
    <div className="phs" role="img" aria-label={alt}>
      <img className="phs-card phs-l ui-shot" src={shots[0]} alt="" width={237} height={440} fetchPriority="high" decoding="async" />
      <img className="phs-card phs-r ui-shot" src={shots[2]} alt="" width={240} height={513} fetchPriority="high" decoding="async" />
      <img className="phs-card phs-c ui-shot" src={shots[1]} alt="" width={238} height={514} fetchPriority="high" decoding="async" />
    </div>
  )
}
