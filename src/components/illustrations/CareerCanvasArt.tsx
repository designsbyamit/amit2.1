/* The three signals of the Career Canvas, drawn in code. Raw colours are allowed in this folder. */
const L = '#C8F55A'
const I = '#ECEDEF'
const grid = { backgroundImage: 'linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)', backgroundSize: '20px 20px' }
const fields = { strengths: '#1f3a38', passion: '#2f2238', demand: '#232427' } as const

function Frame({ tone, label, children }: { tone: keyof typeof fields; label: string; children: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-3" style={{ background: fields[tone], aspectRatio: '16 / 10' }} aria-hidden="true">
      <div className="absolute inset-0" style={grid} />
      <span className="absolute left-5 top-4 font-mono text-t-tiny tracking-overline uppercase" style={{ color: L }}>{label}</span>
      <svg viewBox="0 0 160 100" className="absolute inset-0 w-full h-full p-8">{children}</svg>
    </div>
  )
}

export function StrengthsArt() {
  return (
    <Frame tone="strengths" label="Evidence">
      {[[18, 1], [38, 0.62], [58, 0.32]].map(([y, w], i) => (
        <g key={y}>
          <rect x="30" y={y} width="100" height="16" rx="8" fill="none" stroke={i === 0 ? L : I} strokeWidth="1.6" />
          <circle cx="40" cy={y + 8} r="4" fill={i === 0 ? L : 'none'} stroke={i === 0 ? L : I} strokeWidth="1.4" />
          <path d={`M52 ${y + 8} H${52 + 62 * w}`} stroke={i === 0 ? L : I} strokeWidth="1.4" strokeLinecap="round" />
        </g>
      ))}
    </Frame>
  )
}

export function PassionArt() {
  return (
    <Frame tone="passion" label="Energy">
      <circle cx="80" cy="50" r="40" fill="none" stroke={I} strokeWidth="1.6" />
      <circle cx="80" cy="50" r="28" fill="none" stroke={I} strokeWidth="1.6" />
      <circle cx="80" cy="50" r="17" fill="none" stroke={I} strokeWidth="1.6" />
      <circle cx="80" cy="50" r="9" fill={L} />
    </Frame>
  )
}

export function DemandArt() {
  return (
    <Frame tone="demand" label="Demand">
      {[[40, 18, 22], [64, 18, 34], [88, 18, 46]].map(([x, w, h]) => <rect key={x} x={x} y={80 - h} width={w} height={h} rx="2" fill="none" stroke={I} strokeWidth="1.6" />)}
      <rect x="112" y="18" width="18" height="62" rx="2" fill={L} />
      <path d="M30 80 H138" stroke={I} strokeWidth="1.2" strokeOpacity=".6" />
    </Frame>
  )
}
