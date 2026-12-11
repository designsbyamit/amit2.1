import { useReducedMotion } from 'framer-motion'
import './v3.css'

const W = 720, H = 440, CX = 360, CY = 220
const N = 8
const NODES = Array.from({ length: N }, (_, i) => {
  const a = ((i + 0.5) / N) * Math.PI * 2 - Math.PI / 2
  return { x: Math.round(CX + Math.cos(a) * 290), y: Math.round(CY + Math.sin(a) * 168) }
})
const DUR = 7

/** One customer in the middle, many suppliers around it. A request goes out to each; each answers with a PDF. */
export default function SupplierNetwork() {
  const reduce = useReducedMotion()
  return (
    <figure className="sn">
      <svg className="sn-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="One customer in the centre and eight suppliers around it. A request goes out to each supplier, and each replies with a PDF.">
        {NODES.map((n, i) => <path key={`l${i}`} className="sn-line" d={`M${CX} ${CY} L${n.x} ${n.y}`} />)}
        {NODES.map((n, i) => (
          <g key={`n${i}`}>
            <circle className="sn-node" cx={n.x} cy={n.y} r={24} />
            <path className="sn-glyph" d={`M${n.x - 6} ${n.y - 8} h8 l4 4 v12 h-12 z M${n.x + 2} ${n.y - 8} v4 h4`} />
          </g>
        ))}
        <rect className="sn-hub" x={CX - 74} y={CY - 46} width={148} height={92} rx={16} />
        <text className="sn-hub-t" x={CX} y={CY + 2} textAnchor="middle">Customer</text>
        <text className="sn-hub-s" x={CX} y={CY + 24} textAnchor="middle">PROCUREMENT</text>
        {reduce
          ? NODES.map((n, i) => (
              <g key={`s${i}`}>
                <g className="sn-out"><rect x={(CX + n.x) / 2 - 6 - (n.x - CX) * 0.18} y={(CY + n.y) / 2 - 4.5 - (n.y - CY) * 0.18} width={12} height={9} rx={2} /></g>
                <g className="sn-back"><rect x={(CX + n.x) / 2 - 5 + (n.x - CX) * 0.18} y={(CY + n.y) / 2 - 6.5 + (n.y - CY) * 0.18} width={10} height={13} rx={2} /></g>
              </g>
            ))
          : NODES.map((n, i) => {
              const b = `${(i * 0.42).toFixed(2)}s`
              return (
                <g key={`p${i}`}>
                  <g className="sn-out" opacity="0">
                    <rect x={-6} y={-4.5} width={12} height={9} rx={2} />
                    <animateMotion dur={`${DUR}s`} begin={b} repeatCount="indefinite" path={`M${CX} ${CY} L${n.x} ${n.y}`} keyPoints="0;1;1" keyTimes="0;0.34;1" calcMode="linear" />
                    <animate attributeName="opacity" dur={`${DUR}s`} begin={b} repeatCount="indefinite" values="0;1;1;0;0" keyTimes="0;0.04;0.3;0.36;1" />
                  </g>
                  <g className="sn-back" opacity="0">
                    <rect x={-5} y={-6.5} width={10} height={13} rx={2} />
                    <path d="M-2.5 -2 h5 M-2.5 1 h5 M-2.5 4 h3" />
                    <animateMotion dur={`${DUR}s`} begin={b} repeatCount="indefinite" path={`M${n.x} ${n.y} L${CX} ${CY}`} keyPoints="0;0;1;1" keyTimes="0;0.46;0.84;1" calcMode="linear" />
                    <animate attributeName="opacity" dur={`${DUR}s`} begin={b} repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;0.46;0.5;0.8;0.86;1" />
                  </g>
                </g>
              )
            })}
      </svg>
      <figcaption className="sn-legend text-body-sm text-ink-2">
        <span><i className="sn-key" aria-hidden /> A request for quotation goes out</span>
        <span><i className="sn-key sn-key--doc" aria-hidden /> Each reply comes back as a PDF, in the supplier’s own layout</span>
      </figcaption>
    </figure>
  )
}
