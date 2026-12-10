import './v3.css'

const B = import.meta.env.BASE_URL
const src = (n: string) => `${B}images/case-studies/sap-agentic-proto/${n}.webp`

/** Three screens of the prototype in layers, static: the reading, the differences and the overview. */
export default function HeroStage() {
  return (
    <div className="hs" role="img" aria-label="Three screens of the supplier order assistant: what the agent read beside the supplier’s document, the differences it found, and the overview of one order">
      <img className="hs-card hs-back ui-shot" src={src('ops-read')} alt="" width={2880} height={1798} fetchPriority="high" decoding="async" />
      <img className="hs-card hs-main ui-shot" src={src('buyer-review')} alt="" width={2880} height={1798} fetchPriority="high" decoding="async" />
      <img className="hs-card hs-small ui-shot" src={src('buyer-overview')} alt="" width={2880} height={1798} loading="eager" decoding="async" />
    </div>
  )
}
