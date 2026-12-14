import { GLYPHS } from './glyphs'

/**
 * The typographic grid behind the headline: a graph-paper field and one letter drawn at construction scale,
 * with its anchors, handles and coordinates. It melts into the portrait with a gradient on its left edge.
 */
const PICK = 'n'
export default function AnatomyBackdrop() {
  const g = GLYPHS[PICK]
  const vb = `-120 -520 ${g.a + 240} 760`
  return (
    <div className="anat-backdrop" aria-hidden="true">
      <div className="anat-grid" />
      <svg className="anat-big" viewBox={vb} preserveAspectRatio="xMidYMid meet" focusable="false">
        <path className="anat-big-line" d={g.d} pathLength={1} />
        <g className="anat-big-handles">{g.h.map((h, k) => <line key={k} x1={h[0]} y1={h[1]} x2={h[2]} y2={h[3]} />)}</g>
        <g className="anat-big-anchors">
          {g.p.map((q, k) => (
            <g key={k} style={{ ['--k' as string]: k } as React.CSSProperties}>
              <rect x={q[0] - 9} y={q[1] - 9} width={18} height={18} />
              {k % 2 === 0 && <text x={q[0] + 16} y={q[1] + 30}>{q[0]}.0</text>}
              {k % 2 === 1 && <text x={q[0] + 16} y={q[1] - 14}>{-q[1]}.0</text>}
            </g>
          ))}
        </g>
      </svg>
    </div>
  )
}
