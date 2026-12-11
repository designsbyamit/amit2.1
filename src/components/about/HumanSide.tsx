type Kind = 'music' | 'fitness' | 'art' | 'spirit'

/** `pos` is where the face sits in the photo, so the crop never cuts the head at any card width. */
const TILES: { kind: Kind; title: string; text: string; alt: string; pos: string }[] = [
  { kind: 'music', title: 'Music', text: 'Indian classical music: a fascination with rhythm, improvisation and the beauty of structure.', alt: 'Amit playing the tabla', pos: '50% 28%' },
  { kind: 'fitness', title: 'Fitness', text: 'Morning runs, my favourite way to clear the head and occasionally outrun a few thoughts.', alt: 'Amit out on a morning run', pos: '45% 28%' },
  { kind: 'art', title: 'Art & Photography', text: 'Looking closely, and making things for the pleasure of making them.', alt: 'Amit painting at an easel in his studio', pos: '70% 30%' },
  { kind: 'spirit', title: 'The art and science of spirituality', text: 'Curious about consciousness, philosophy and the questions that do not always have straightforward answers.', alt: 'Amit reading his book Vedic Secrets for Designers', pos: '65% 25%' },
]

export default function HumanSide() {
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 list-none p-0 m-0">
      {TILES.map(t => (
        <li key={t.kind} className="card !p-0 overflow-hidden flex flex-col">
          <div className="bg-surface-1 aspect-[4/5] overflow-hidden border-b" style={{ borderColor: 'var(--line-1)' }}>
            <img src={`/images/about/grounded-${t.kind}.webp`} alt={t.alt} loading="lazy" decoding="async" className="w-full h-full object-cover" style={{ objectPosition: t.pos }} />
          </div>
          <div className="p-6 flex flex-col gap-3 flex-1">
            <h3 className="text-title text-ink">{t.title}</h3>
            <p className="text-body-sm text-ink-2">{t.text}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
