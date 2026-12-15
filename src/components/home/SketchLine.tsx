import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'

/**
 * "Form follows conviction." drawn in three stages on a graph-paper artboard:
 * 1. a graphite outline, letter by letter from left to right,
 * 2. hand-scribbled hatching, cross-hatching and burnishing clipped to the letters, settling into a clean fill,
 * 3. a diagonal sheen across the line and a held highlight on "conviction.", then a quiet loop.
 * The grid and the cap, x-height, baseline and descender guides are measured from the rendered Butler glyphs.
 * The HTML text underneath keeps the layout; the visible line is the SVG.
 */

const TEXT = 'Form follows conviction.'
const CONVICTION_FROM = TEXT.indexOf('conviction')

// Timeline in seconds (one cycle).
const T = {
  lead: 0.4, // wait for the first line to rise before drawing
  outline: [0.15, 3.4] as const,
  charDur: 0.75,
  hatch: [3.4, 5.0] as const,
  cross: [3.8, 5.6] as const,
  burnish: [4.4, 6.2] as const,
  fill: [5.2, 6.8] as const,
  sheen: [6.8, 8.2] as const,
  highlight: [7.8, 8.6] as const,
  out: [9.9, 10.5] as const,
  cycle: 10.5,
  still: 9.0, // the frame shown under reduced motion
}

type Char = { ch: string; x: number; y: number; w: number }
type Geo = {
  w: number; colW: number; size: number; family: string; weight: string; track: string
  base: number; cap: number; xh: number; desc: number; chars: Char[]; textEnd: number
  scribbles: string[]
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const span = (t: number, [a, b]: readonly [number, number]) => clamp01((t - a) / (b - a))
const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2)

/** Small seeded random, so the scribbles look the same on every visit. */
function rng(seed: number) {
  let s = seed >>> 0
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 }
}

/** A long zigzag across the line: tilted hatching when slant is non-zero, tight burnishing when step is small. */
function zigzag(x0: number, x1: number, top: number, bot: number, step: number, slant: number, jitter: number, seed: number) {
  const r = rng(seed)
  const j = () => (r() - 0.5) * 2 * jitter
  let d = `M${(x0 + j()).toFixed(1)} ${(bot + j()).toFixed(1)}`
  for (let x = x0; x < x1; x += step) {
    d += ` L${(x + slant + j()).toFixed(1)} ${(top + j()).toFixed(1)} L${(x + step / 2 + j()).toFixed(1)} ${(bot + j()).toFixed(1)}`
  }
  return d
}

export default function SketchLine({ reduced }: { reduced: boolean }) {
  const holder = useRef<HTMLSpanElement>(null)
  const marker = useRef<HTMLElement>(null)
  const charRefs = useRef<(HTMLSpanElement | null)[]>([])
  const [geo, setGeo] = useState<Geo | null>(null)

  const outlineRefs = useRef<(SVGTextElement | null)[]>([])
  const scribRefs = useRef<(SVGPathElement | null)[]>([])
  const outlineG = useRef<SVGGElement>(null)
  const scribG = useRef<SVGGElement>(null)
  const fillRef = useRef<SVGRectElement>(null)
  const sheenRef = useRef<SVGRectElement>(null)
  const hiRef = useRef<SVGRectElement>(null)
  const drawRef = useRef<SVGGElement>(null)
  const clock = useRef({ start: 0, held: 0, raf: 0, running: false, visible: true })

  /* ---------- measure the live glyphs ---------- */
  const measure = useCallback(() => {
    const h = holder.current, m = marker.current
    if (!h || !m) return
    const box = h.getBoundingClientRect()
    const cs = getComputedStyle(h)
    const size = parseFloat(cs.fontSize)
    const ctx = document.createElement('canvas').getContext('2d')
    if (!ctx) return
    ctx.font = `${cs.fontWeight} ${size}px ${cs.fontFamily}`
    const cap = ctx.measureText('H').actualBoundingBoxAscent
    const xh = ctx.measureText('x').actualBoundingBoxAscent
    const desc = ctx.measureText('p').actualBoundingBoxDescent
    const base = m.getBoundingClientRect().top - box.top
    const firstTop = charRefs.current[0]?.getBoundingClientRect().top ?? box.top
    const chars: Char[] = TEXT.split('').map((ch, i) => {
      const r = charRefs.current[i]?.getBoundingClientRect()
      return { ch, x: r ? r.left - box.left : 0, y: r ? base + (r.top - firstTop) : base, w: r ? r.width : 0 }
    })
    const last = chars[chars.length - 1]
    const textEnd = last.x + last.w
    const colW = h.parentElement?.getBoundingClientRect().width ?? box.width
    const top = base - cap - size * 0.03, bot = base + size * 0.02
    const x0 = -size * 0.05, x1 = textEnd + size * 0.05
    const scribbles = [
      zigzag(x0, x1, top, bot, size * 0.14, (bot - top) * 0.45, size * 0.018, 11),
      zigzag(x0, x1, top, bot, size * 0.12, -(bot - top) * 0.45, size * 0.018, 23),
      zigzag(x0, x1, top, bot, size * 0.045, (bot - top) * 0.08, size * 0.012, 37),
    ]
    setGeo({ w: box.width, colW, size, family: cs.fontFamily, weight: cs.fontWeight, track: cs.letterSpacing, base, cap, xh, desc, chars, textEnd, scribbles })
  }, [])

  useLayoutEffect(() => {
    let alive = true
    document.fonts.ready.then(() => { if (alive) measure() })
    const ro = new ResizeObserver(() => measure())
    if (holder.current?.parentElement) ro.observe(holder.current.parentElement)
    return () => { alive = false; ro.disconnect() }
  }, [measure])

  /* ---------- paint one moment of the cycle ---------- */
  const paint = useCallback((t: number) => {
    if (!geo) return
    const L = geo.size * 7
    const span0 = Math.max(1, geo.textEnd)
    geo.chars.forEach((c, i) => {
      const el = outlineRefs.current[i]
      if (!el) return
      const s = T.outline[0] + (T.outline[1] - T.outline[0] - T.charDur) * (c.x / span0)
      const p = ease(clamp01((t - s) / T.charDur))
      el.setAttribute('stroke-dashoffset', (L * (1 - p)).toFixed(1))
    })
    outlineG.current?.setAttribute('opacity', (1 - span(t, [6.0, 6.8])).toFixed(3))
    const passes = [T.hatch, T.cross, T.burnish]
    scribRefs.current.forEach((el, i) => el?.setAttribute('stroke-dashoffset', (1 - ease(span(t, passes[i]))).toFixed(4)))
    scribG.current?.setAttribute('opacity', (1 - span(t, [6.4, 6.9])).toFixed(3))
    const W = geo.textEnd + geo.size
    fillRef.current?.setAttribute('transform', `translate(${(-W + ease(span(t, T.fill)) * W).toFixed(1)} 0)`)
    const sh = ease(span(t, T.sheen))
    sheenRef.current?.setAttribute('transform', `translate(${(-geo.size * 2 + sh * (geo.textEnd + geo.size * 3)).toFixed(1)} 0) skewX(-22)`)
    sheenRef.current?.setAttribute('opacity', (sh > 0 && sh < 1 ? 1 : 0).toString())
    hiRef.current?.setAttribute('opacity', ease(span(t, T.highlight)).toFixed(3))
    drawRef.current?.setAttribute('opacity', (1 - span(t, T.out)).toFixed(3))
  }, [geo])

  const tick = useCallback((now: number) => {
    const c = clock.current
    const t = Math.max(0, (now - c.start) / 1000)
    paint(t % T.cycle)
    if (c.visible && !document.hidden) c.raf = requestAnimationFrame(tick)
    else { c.running = false; c.held = t % T.cycle }
  }, [paint])

  const run = useCallback(() => {
    const c = clock.current
    if (c.running || reduced) return
    c.running = true
    c.start = performance.now() - c.held * 1000
    c.raf = requestAnimationFrame(tick)
  }, [reduced, tick])

  const replay = useCallback(() => {
    if (reduced) return
    const c = clock.current
    cancelAnimationFrame(c.raf)
    c.running = false
    c.held = 0
    run()
  }, [reduced, run])

  useEffect(() => {
    if (!geo) return
    if (reduced) { paint(T.still); return }
    const c = clock.current
    if (!c.start) c.held = -T.lead
    run()
    const io = new IntersectionObserver(([e]) => { c.visible = e.isIntersecting; if (e.isIntersecting) run() })
    if (holder.current) io.observe(holder.current)
    const vis = () => { if (!document.hidden) run() }
    document.addEventListener('visibilitychange', vis)
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', vis); cancelAnimationFrame(c.raf); c.running = false }
  }, [geo, reduced, paint, run])

  /* ---------- drawing ---------- */
  const g = geo
  const textProps = g ? { fontFamily: g.family, fontWeight: g.weight, fontSize: g.size, letterSpacing: g.track } : {}
  const glyphs = (from = 0, to = TEXT.length) =>
    g?.chars.slice(from, to).map((c, i) => c.ch === ' ' ? null : <text key={from + i} x={c.x} y={c.y} {...textProps}>{c.ch}</text>)

  let art = null
  if (g) {
    const pad = g.size * 0.16
    const top = g.base - g.cap - pad, bot = g.base + g.desc + pad
    const x0 = 0, x1 = g.colW
    const u = g.xh // one square per x-height, so every guide and note has a full block to sit in
    // The grid runs past the artboard on every side; a soft spotlight decides where it shows.
    const gx0 = x0 - u * 2, gx1 = x1 + u * 2, gy0 = top - u * 3, gy1 = bot + u * 3
    const rows: number[] = []
    for (let y = g.base; y >= gy0; y -= u) rows.push(y)
    for (let y = g.base + u; y <= gy1; y += u) rows.push(y)
    const cols: number[] = []
    for (let x = x0; x >= gx0; x -= u) cols.push(x)
    for (let x = x0 + u; x <= gx1; x += u) cols.push(x)
    // Each guide is labelled by its height above the baseline, in x-heights: 0, x, 1.4x, -0.4x.
    const unit = (h: number) => { const r = Math.round((h / g.xh) * 10) / 10; return r === 0 ? '0' : r === 1 ? 'x' : `${r}x` }
    const guides: [string, number][] = [[unit(g.cap), g.base - g.cap], ['x', g.base - g.xh], ['0', g.base], [unit(-g.desc), g.base + g.desc]]
    const labels = x1 - g.textEnd > g.size * 0.6
    const tk = g.size * 0.14
    const conv = g.chars.slice(CONVICTION_FROM)
    const cx0 = conv[0].x, cx1 = conv[conv.length - 1].x + conv[conv.length - 1].w
    const W = g.textEnd + g.size
    art = (
      <svg className="sketch-svg" width={g.w} height={1} overflow="visible" aria-hidden="true" focusable="false">
        <defs>
          <filter id="sk-graphite" x="-5%" y="-30%" width="110%" height="160%">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale={g.size * 0.012} xChannelSelector="R" yChannelSelector="G" result="d" />
            <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.2 0 0 0 0.1" result="tooth" />
            <feComposite in="d" in2="tooth" operator="in" />
          </filter>
          <radialGradient id="sk-grid-fade" cx="0.42" cy="0.55" r="0.55" gradientTransform="translate(0.42 0.55) scale(0.9 1) translate(-0.42 -0.55)">
            <stop offset="0" stopColor="white" stopOpacity="1" />
            <stop offset="0.35" stopColor="white" stopOpacity="0.85" />
            <stop offset="0.7" stopColor="white" stopOpacity="0.28" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="sk-grid-mask" maskUnits="userSpaceOnUse" x={gx0} y={gy0} width={gx1 - gx0} height={gy1 - gy0}>
            <rect x={gx0} y={gy0} width={gx1 - gx0} height={gy1 - gy0} fill="url(#sk-grid-fade)" />
          </mask>
          <clipPath id="sk-clip-all">{glyphs()}</clipPath>
          <clipPath id="sk-clip-conv">{glyphs(CONVICTION_FROM)}</clipPath>
          <linearGradient id="sk-fill-edge" x1="0" x2="1" y1="0" y2="0">
            <stop offset={(g.textEnd / W).toFixed(3)} stopColor="var(--color-ink)" stopOpacity="1" />
            <stop offset="1" stopColor="var(--color-ink)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="sk-sheen" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="rgb(var(--shine-rgb))" stopOpacity="0" />
            <stop offset="0.5" stopColor="rgb(var(--shine-rgb))" stopOpacity="0.85" />
            <stop offset="1" stopColor="rgb(var(--shine-rgb))" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="sk-hi" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0.2" stopColor="rgb(var(--shine-rgb))" stopOpacity="0" />
            <stop offset="0.55" stopColor="rgb(var(--shine-rgb))" stopOpacity="0.55" />
            <stop offset="0.9" stopColor="rgb(var(--shine-rgb))" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Graph-paper artboard: rows step from the baseline by one x-height. */}
        <g className="sketch-grid" mask="url(#sk-grid-mask)">
          {rows.map(y => <line key={`r${y}`} x1={gx0} x2={gx1} y1={y} y2={y} />)}
          {cols.map(x => <line key={`c${x}`} x1={x} x2={x} y1={gy0} y2={gy1} />)}
        </g>
        <g className="sketch-guides">
          {guides.map(([, y], i) => <line key={i} x1={x0} x2={x1} y1={y} y2={y} />)}
        </g>
        {labels && (
          <g className="sketch-labels">
            {guides.map(([k, y], i) => <text key={i} x={x1 - tk * 1.6} y={y - g.size * 0.035} textAnchor="end">{k}</text>)}
          </g>
        )}
        <g className="sketch-ticks">
          <path d={`M${x0} ${top + tk}V${top}H${x0 + tk}M${x1 - tk} ${top}H${x1}V${top + tk}M${x1} ${bot - tk}V${bot}H${x1 - tk}M${x0 + tk} ${bot}H${x0}V${bot - tk}`} />
        </g>

        <g ref={drawRef}>
          {/* Stage 1: graphite outline */}
          <g ref={outlineG} className="sketch-outline" filter="url(#sk-graphite)" strokeWidth={Math.max(0.8, g.size * 0.012)} strokeDasharray={g.size * 7}>
            {g.chars.map((c, i) => c.ch === ' ' ? null : (
              <text key={i} ref={el => { outlineRefs.current[i] = el }} x={c.x} y={c.y} strokeDashoffset={g.size * 7} {...textProps}>{c.ch}</text>
            ))}
          </g>
          {/* Stage 2: scribbled shading, clipped to the letters, then a clean fill */}
          <g clipPath="url(#sk-clip-all)">
            <g ref={scribG} className="sketch-scribble" filter="url(#sk-graphite)">
              {g.scribbles.map((d, i) => (
                <path key={i} ref={el => { scribRefs.current[i] = el }} d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1}
                  strokeWidth={g.size * [0.028, 0.026, 0.05][i]} opacity={[0.75, 0.6, 0.35][i]} />
              ))}
            </g>
            <rect ref={fillRef} x={-g.size * 0.1} y={top} width={W} height={bot - top} fill="url(#sk-fill-edge)" transform={`translate(${-W} 0)`} />
            {/* Stage 3: a sheen across the line */}
            <rect ref={sheenRef} x={0} y={top - g.size} width={g.size * 1.2} height={bot - top + g.size * 2} fill="url(#sk-sheen)" opacity={0} />
          </g>
          {/* and a held highlight on "conviction." */}
          <g clipPath="url(#sk-clip-conv)">
            <rect ref={hiRef} x={cx0} y={g.base - g.cap} width={cx1 - cx0} height={g.cap + g.desc} fill="url(#sk-hi)" opacity={0} />
          </g>
        </g>
      </svg>
    )
  }

  return (
    <span ref={holder} className="sketch-line" onClick={replay}>
      <span className="sketch-src">
        {TEXT.split('').map((ch, i) => <span key={i} ref={el => { charRefs.current[i] = el }}>{ch}</span>)}
        <i ref={marker} className="sketch-base" />
      </span>
      {art}
    </span>
  )
}
