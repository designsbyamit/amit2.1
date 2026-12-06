import { motion, useReducedMotion } from 'framer-motion'

type Kind = 'music' | 'fitness' | 'art' | 'spirit'

const TILES: { kind: Kind; title: string; text: string }[] = [
  { kind: 'music', title: 'Music', text: 'Indian classical music: a fascination with rhythm, improvisation and the beauty of structure.' },
  { kind: 'fitness', title: 'Fitness', text: 'Morning runs, my favourite way to clear the head and occasionally outrun a few thoughts.' },
  { kind: 'art', title: 'Art', text: 'Looking closely, and making things for the pleasure of making them.' },
  { kind: 'spirit', title: 'The art and science of spirituality', text: 'Curious about consciousness, philosophy and the questions that do not always have straightforward answers.' },
]

/** Fine-line pictograms in the site's ink and signal tokens, so they read in both themes. Each one draws itself once, when it comes into view. */
function Pictogram({ kind }: { kind: Kind }) {
  const reduce = useReducedMotion()
  const base = { fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, strokeWidth: 1.5 }
  const ink = { ...base, stroke: 'rgb(var(--ink-rgb) / 0.7)' }
  const dim = { ...base, stroke: 'rgb(var(--ink-rgb) / 0.3)' }
  const sig = { ...base, stroke: 'rgb(var(--signal-ink-rgb))' }
  const draw = (i: number) => reduce ? {} : { initial: { pathLength: 0, opacity: 0 }, whileInView: { pathLength: 1, opacity: 1 }, viewport: { once: true, margin: '-10%' }, transition: { duration: 1.1, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } }
  return (
    <svg viewBox="0 0 240 150" className="w-3/5 h-auto" aria-hidden="true">
      {kind === 'music' && <>
        {[18, 34, 52, 30, 64, 42, 24, 56, 36, 20, 46, 28].map((h, i) => (
          <motion.path key={i} d={`M${34 + i * 15} ${75 - h / 2}v${h}`} {...(i === 4 ? sig : ink)} {...draw(i)} />
        ))}
        <path d="M30 128h180" {...dim} strokeDasharray="1 9" />
      </>}
      {kind === 'fitness' && <>
        <motion.path d="M24 112C54 112 62 76 92 76s40 34 70 18 28-48 54-48" {...ink} {...draw(0)} />
        <path d="M24 126h192" {...dim} strokeDasharray="1 9" />
        <circle cx="24" cy="112" r="5" {...dim} />
        <circle cx="216" cy="46" r="6" {...sig} />
        <path d="M92 76v-10M162 94v-10" {...dim} />
      </>}
      {kind === 'art' && <>
        <motion.circle cx="96" cy="72" r="38" {...ink} {...draw(0)} />
        <motion.circle cx="132" cy="72" r="38" {...dim} {...draw(1)} />
        <motion.circle cx="114" cy="48" r="38" {...sig} {...draw(2)} />
        <path d="M30 128c30-12 54 10 84-2s54-16 96-4" {...dim} />
      </>}
      {kind === 'spirit' && <>
        <motion.ellipse cx="120" cy="75" rx="62" ry="22" {...ink} {...draw(0)} />
        <motion.ellipse cx="120" cy="75" rx="62" ry="22" transform="rotate(60 120 75)" {...dim} {...draw(1)} />
        <motion.ellipse cx="120" cy="75" rx="62" ry="22" transform="rotate(-60 120 75)" {...dim} {...draw(2)} />
        <circle cx="120" cy="75" r="7" {...sig} />
        <circle cx="120" cy="75" r="2" fill="rgb(var(--signal-ink-rgb))" stroke="none" />
      </>}
    </svg>
  )
}

export default function HumanSide() {
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 list-none p-0 m-0">
      {TILES.map(t => (
        <li key={t.kind} className="card !p-0 overflow-hidden flex flex-col">
          <div className="bg-surface-1 aspect-[16/10] grid place-items-center border-b" style={{ borderColor: 'var(--line-1)' }}><Pictogram kind={t.kind} /></div>
          <div className="p-6 flex flex-col gap-3 flex-1">
            <h3 className="text-title text-ink">{t.title}</h3>
            <p className="text-body-sm text-ink-2">{t.text}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
