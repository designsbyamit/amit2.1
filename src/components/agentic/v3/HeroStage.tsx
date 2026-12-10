import './v3.css'

const B = import.meta.env.BASE_URL
const src = (n: string) => `${B}images/case-studies/sap-agentic-proto/${n}.webp`

/** Three screens of the prototype in layers, static: the reading, the differences and the overview. */
export default function HeroStage({ shots, label = 'Three screens of the supplier order assistant: what the agent read beside the supplier’s document, the differences it found, and the overview of one order', w = 2880, h = 1798 }: { shots?: [string, string, string]; label?: string; w?: number; h?: number }) {
  const [back, main, small] = shots ?? [src('ops-read'), src('buyer-review'), src('buyer-overview')]
  return (
    <div className="hs" role="img" aria-label={label}>
      <img className="hs-card hs-back ui-shot" src={back} alt="" width={w} height={h} fetchPriority="high" decoding="async" />
      <img className="hs-card hs-main ui-shot" src={main} alt="" width={w} height={h} fetchPriority="high" decoding="async" />
      <img className="hs-card hs-small ui-shot" src={small} alt="" width={w} height={h} loading="eager" decoding="async" />
    </div>
  )
}
