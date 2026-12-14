import { useEffect, useMemo, useRef, useState } from 'react'
import { GLYPHS, SPACE, UPM } from './glyphs'

/**
 * "Form follows conviction." as type anatomy: the real Butler outlines are drawn as hairlines,
 * square anchors land on every point, the Bezier handles show, then the letters fill in and the
 * construction settles back to a quiet trace. Guides mark the baseline, x-height, cap height and descender.
 * Plays on arrival and again whenever it scrolls back into view. Reduced motion shows the finished line.
 */
const TEXT = 'Form follows conviction.'
const CAP = 704, XH = 420, DESC = 220, PAD = 60
const TOP = -(CAP + 90), BOT = DESC + 40

type Placed = { ch: string; x: number; i: number }

export function layoutLine(text: string) {
  let x = 0, i = 0
  const out: Placed[] = []
  for (const ch of text) {
    if (ch === ' ') { x += SPACE; continue }
    const g = GLYPHS[ch]
    if (!g) continue
    out.push({ ch, x, i: i++ })
    x += g.a
  }
  return { placed: out, width: x }
}

export default function AnatomyLine({ reduced }: { reduced: boolean }) {
  const { placed, width } = useMemo(() => layoutLine(TEXT), [])
  const ref = useRef<SVGSVGElement>(null)
  const [run, setRun] = useState(0)
  const seen = useRef(false)

  useEffect(() => {
    if (reduced || !ref.current) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { if (!seen.current) { seen.current = true; setRun(r => r + 1) } }
      else if (seen.current) seen.current = false
    }, { threshold: 0.6 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [reduced])

  const vbW = width + PAD * 2
  const vbH = BOT - TOP
  const guides = [[-CAP, 'cap'], [-XH, 'xh'], [0, 'base'], [DESC * 0.8, 'desc']] as const
  const sq = 46

  return (
    <svg
      ref={ref}
      key={run}
      className={`anat-line${reduced ? ' is-static' : ''}`}
      viewBox={`${-PAD} ${TOP} ${vbW} ${vbH}`}
      style={{ width: `min(100%, ${(vbW / UPM).toFixed(3)}em)` }}
      onClick={() => !reduced && setRun(r => r + 1)}
      aria-hidden="true"
      focusable="false"
    >
      <g className="anat-guides">
        {guides.map(([y, k]) => <line key={k} x1={-PAD} x2={width + PAD} y1={y} y2={y} />)}
        {placed.map(p => <line key={p.i} x1={p.x} x2={p.x} y1={TOP} y2={BOT} />)}
        <line x1={width} x2={width} y1={TOP} y2={BOT} />
      </g>
      {placed.map(p => {
        const g = GLYPHS[p.ch]
        const style = { ['--i' as string]: p.i } as React.CSSProperties
        return (
          <g key={p.i} transform={`translate(${p.x} 0)`} style={style}>
            <path className="anat-fill" d={g.d} />
            <path className="anat-stroke" d={g.d} pathLength={1} />
            <g className="anat-handles">{g.h.map((h, k) => <line key={k} x1={h[0]} y1={h[1]} x2={h[2]} y2={h[3]} />)}</g>
            <g className="anat-anchors">{g.p.map((q, k) => <rect key={k} x={q[0] - sq / 2} y={q[1] - sq / 2} width={sq} height={sq} style={{ ['--k' as string]: k } as React.CSSProperties} />)}</g>
          </g>
        )
      })}
    </svg>
  )
}
