import { motion, useReducedMotion } from 'framer-motion'

/** Three layers of a conversational experience, stacked like plates, with each one named on the drawing itself.
 *  Experience is the foundation, content sits on it, and the interface is what the employee touches. */
const W = 250, H = 104, CX = 330
const PLATES = [
  { id: 'ui', y: 120, n: 3, name: 'Interface', strat: 'UI strategy', line: 'Anatomy, patterns, components and the design system.' },
  { id: 'content', y: 250, n: 2, name: 'Content', strat: 'Content strategy', line: 'Tone of voice, brevity and turn-taking.' },
  { id: 'exp', y: 380, n: 1, name: 'Experience', strat: 'Experience strategy', line: 'Identity, personality and the kinds of interaction.' },
]
const m = (y: number) => `matrix(${W / 100},${H / 100},${-W / 100},${H / 100},${CX},${y - H})`

function Inner({ id }: { id: string }) {
  if (id === 'ui') return (
    <g>
      <rect x="10" y="8" width="80" height="84" rx="4" fill="var(--surface-0)" stroke="var(--line-2)" strokeWidth="0.6" />
      <rect x="10" y="8" width="80" height="12" rx="4" fill="rgb(var(--signal-rgb) / 0.55)" />
      <rect x="16" y="26" width="30" height="22" rx="3" fill="rgb(var(--ink-rgb) / 0.12)" />
      <rect x="52" y="26" width="30" height="22" rx="3" fill="rgb(var(--ink-rgb) / 0.12)" />
      <rect x="16" y="54" width="56" height="10" rx="3" fill="rgb(var(--ink-rgb) / 0.18)" />
      <rect x="16" y="78" width="68" height="8" rx="4" fill="none" stroke="rgb(var(--ink-rgb) / 0.4)" strokeWidth="0.8" />
    </g>
  )
  if (id === 'content') return (
    <g>
      <rect x="12" y="14" width="52" height="14" rx="5" fill="rgb(var(--ink-rgb) / 0.16)" />
      <rect x="40" y="36" width="48" height="12" rx="5" fill="rgb(var(--signal-rgb) / 0.55)" />
      <rect x="12" y="56" width="62" height="18" rx="5" fill="rgb(var(--ink-rgb) / 0.16)" />
      <rect x="18" y="61" width="44" height="2.5" rx="1" fill="rgb(var(--ink-rgb) / 0.4)" />
      <rect x="18" y="67" width="30" height="2.5" rx="1" fill="rgb(var(--ink-rgb) / 0.4)" />
      <rect x="54" y="80" width="34" height="9" rx="4.5" fill="none" stroke="rgb(var(--ink-rgb) / 0.4)" strokeWidth="0.8" />
    </g>
  )
  return (
    <g>
      <circle cx="50" cy="50" r="20" fill="rgb(var(--signal-rgb) / 0.5)" />
      <circle cx="50" cy="50" r="32" fill="none" stroke="rgb(var(--ink-rgb) / 0.3)" strokeWidth="0.8" strokeDasharray="3 3" />
      <circle cx="50" cy="50" r="44" fill="none" stroke="rgb(var(--ink-rgb) / 0.18)" strokeWidth="0.8" />
      {[0, 72, 144, 216, 288].map(a => <circle key={a} cx={50 + 32 * Math.cos((a * Math.PI) / 180)} cy={50 + 32 * Math.sin((a * Math.PI) / 180)} r="4" fill="rgb(var(--ink-rgb) / 0.45)" />)}
    </g>
  )
}

export default function EngazeLayers() {
  const reduce = useReducedMotion()
  return (
    <figure className="m-0" aria-label="Three layers of a conversational experience: experience at the base, content on it, the interface on top">
      <svg viewBox="0 0 1100 520" className="block w-full h-auto" role="img" aria-hidden="true">
        {[...PLATES].reverse().map((p, i) => (
          <motion.g key={p.id} initial={reduce ? false : { opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-15% 0px' }} transition={{ duration: 0.7, delay: i * 0.25, ease: [0.2, 0.7, 0.2, 1] }}>
            <path d={`M${CX - W} ${p.y} L${CX} ${p.y + H} L${CX + W} ${p.y} L${CX + W} ${p.y + 14} L${CX} ${p.y + H + 14} L${CX - W} ${p.y + 14}Z`} fill="rgb(var(--ink-rgb) / 0.08)" />
            <path d={`M${CX} ${p.y - H} L${CX + W} ${p.y} L${CX} ${p.y + H} L${CX - W} ${p.y}Z`} fill="var(--surface-2)" stroke={p.id === 'ui' ? 'rgb(var(--signal-ink-rgb))' : 'var(--line-2)'} strokeWidth="1.5" />
            <g transform={m(p.y)}><Inner id={p.id} /></g>
            <line x1={CX + W + 14} y1={p.y} x2="640" y2={p.y} stroke="var(--line-2)" strokeWidth="1.2" />
            <circle cx={CX + W + 14} cy={p.y} r="4" fill="var(--signal)" />
            <g className="hidden md:inline"><text x="660" y={p.y - 26} fill="rgb(var(--signal-ink-rgb))" style={{ font: '500 15px var(--font-sans)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{`Layer ${p.n} · ${p.strat}`}</text>
            <text x="660" y={p.y + 6} fill="rgb(var(--ink-rgb))" style={{ font: '400 30px var(--font-sans)' }}>{p.name}</text>
            <text x="660" y={p.y + 34} fill="rgb(var(--ink-2-rgb))" style={{ font: '400 16px var(--font-sans)' }}>{p.line}</text></g>
            <text x="660" y={p.y + 12} className="md:hidden" fill="rgb(var(--ink-rgb))" style={{ font: '400 44px var(--font-sans)' }}>{p.name}</text>
          </motion.g>
        ))}
      </svg>
      <ol className="md:hidden list-none p-0 m-0 mt-6 flex flex-col gap-4">
        {PLATES.map(p => <li key={p.id} className="hairline-top pt-3"><p className="text-label text-signal-ink">{`Layer ${p.n} · ${p.strat}`}</p><p className="text-body text-ink-2 mt-1">{p.line}</p></li>)}
      </ol>
    </figure>
  )
}
