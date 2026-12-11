import type { Slide } from '@/lib/deck'
import { cn } from '@/lib/utils'

function Kicker({ text, dark }: { text?: string; dark?: boolean }) {
  if (!text) return null
  return (
    <p className={cn('text-[0.9em] font-semibold uppercase tracking-wider', dark ? 'text-ink-muted' : 'text-primary')}>
      {text}
    </p>
  )
}

function Title({ text, size = 'md' }: { text: string; size?: 'md' | 'lg' | 'xl' }) {
  return (
    <h2
      className={cn(
        'text-balance font-bold leading-[1.1] tracking-tight',
        size === 'xl' && 'text-[4em]',
        size === 'lg' && 'text-[3.2em]',
        size === 'md' && 'text-[2.4em]',
      )}
    >
      {text}
    </h2>
  )
}

export function SlideView({ slide }: { slide: Slide }) {
  const dark = slide.kind === 'title' || slide.kind === 'section' || (slide.kind === 'statement' && slide.tone === 'ink')

  return (
    <div
      className={cn(
        'flex h-full w-full flex-col',
        dark ? 'bg-ink text-ink-foreground' : 'bg-card text-card-foreground',
      )}
      style={{ padding: '5.5% 6.5%' }}
    >
      <Body slide={slide} />
    </div>
  )
}

function Body({ slide }: { slide: Slide }) {
  switch (slide.kind) {
    case 'title':
      return (
        <div className="flex h-full flex-col justify-between">
          <p className="text-[1.3em] font-bold">
            Agent Experience Design <span className="font-normal text-ink-muted">Handbook</span>
          </p>
          <div className="flex max-w-[80%] flex-col gap-[1.2em]">
            <Title text={slide.title} size="xl" />
            <p className="text-[1.5em] leading-relaxed text-ink-muted">{slide.subtitle}</p>
          </div>
          <p className="text-[0.9em] text-ink-muted">Frame · Shape · Build</p>
        </div>
      )
    case 'section':
      return (
        <div className="flex h-full flex-col justify-end gap-[1em]">
          <p className="font-serif text-[8em] font-extralight leading-none tabular-nums text-primary">{slide.number}</p>
          <Title text={slide.title} size="xl" />
          <p className="text-[1.6em] text-ink-muted">{slide.question}</p>
        </div>
      )
    case 'statement': {
      const dark = slide.tone === 'ink'
      return (
        <div className="flex h-full max-w-[85%] flex-col justify-center gap-[1.2em]">
          <Kicker text={slide.kicker} dark={dark} />
          <Title text={slide.title} size="lg" />
          {slide.body && (
            <p className={cn('text-[1.4em] leading-relaxed', dark ? 'text-ink-muted' : 'text-muted-foreground')}>
              {slide.body}
            </p>
          )}
        </div>
      )
    }
    case 'flow':
      return (
        <div className="flex h-full flex-col gap-[2.5em]">
          <div className="flex flex-col gap-[0.6em]">
            <Kicker text={slide.kicker} />
            <Title text={slide.title} />
          </div>
          <ol className="flex flex-1 items-center gap-[0.8em]">
            {slide.steps.map((s, i) => {
              const dim = slide.dim?.includes(i)
              return (
                <li
                  key={s.label}
                  className={cn(
                    'flex flex-col justify-between gap-[1.5em] rounded-[0.8em] border p-[1.2em]',
                    dim ? 'flex-[0.6] bg-muted' : 'flex-1 bg-card',
                  )}
                  style={{ minHeight: '42%' }}
                >
                  <span
                    className={cn(
                      'flex size-[2em] items-center justify-center rounded-full text-[0.9em] font-bold',
                      dim ? 'bg-border text-muted-foreground' : 'bg-ink text-ink-foreground',
                    )}
                  >
                    {i + 1}
                  </span>
                  <div className="flex flex-col gap-[0.3em]">
                    <p className={cn('text-[1.35em] font-bold leading-tight', dim && 'text-muted-foreground')}>{s.label}</p>
                    {s.note && <p className="text-[0.95em] leading-snug text-muted-foreground">{s.note}</p>}
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      )
    case 'grid': {
      const cols = slide.columns ?? 3
      return (
        <div className="flex h-full flex-col gap-[2em]">
          <div className="flex flex-col gap-[0.6em]">
            <Kicker text={slide.kicker} />
            <Title text={slide.title} />
          </div>
          <div
            className={cn(
              'grid flex-1 content-center gap-[0.8em]',
              cols === 2 && 'grid-cols-2',
              cols === 3 && 'grid-cols-3',
              cols === 4 && 'grid-cols-4',
            )}
          >
            {slide.items.map((it) => (
              <div key={it.title} className="flex flex-col gap-[0.5em] rounded-[0.8em] border bg-background p-[1.1em]">
                <div className="flex items-center justify-between gap-[0.5em]">
                  <p className="text-[1.2em] font-bold leading-tight">{it.title}</p>
                  {it.meta && (
                    <span className="rounded-full bg-primary-soft px-[0.7em] py-[0.15em] text-[0.75em] font-semibold text-accent-foreground">
                      {it.meta}
                    </span>
                  )}
                </div>
                <p className="text-[0.95em] leading-snug text-muted-foreground">{it.text}</p>
              </div>
            ))}
          </div>
        </div>
      )
    }
    case 'table':
      return (
        <div className="flex h-full flex-col gap-[2em]">
          <div className="flex flex-col gap-[0.6em]">
            <Kicker text={slide.kicker} />
            <Title text={slide.title} />
          </div>
          <div className="flex flex-1 flex-col justify-center">
            <table className="w-full border-collapse text-left text-[1.05em]">
              <thead>
                <tr className="border-b-2 border-foreground">
                  {slide.columns.map((c) => (
                    <th key={c} scope="col" className="py-[0.6em] pr-[1em] font-bold">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {slide.rows.map((r) => (
                  <tr key={r[0]} className="border-b">
                    {r.map((cell, i) => (
                      <td
                        key={i}
                        className={cn('py-[0.65em] pr-[1em] leading-snug', i === 0 ? 'font-semibold' : 'text-muted-foreground')}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )
    case 'list':
      return (
        <div className="grid h-full grid-cols-[1fr_1.3fr] gap-[3em]">
          <div className="flex flex-col justify-center gap-[0.8em]">
            <Kicker text={slide.kicker} />
            <Title text={slide.title} />
          </div>
          <ol className="flex flex-col justify-center divide-y">
            {slide.items.map((it, i) => (
              <li key={it} className="flex items-baseline gap-[1em] py-[0.9em]">
                <span className="text-[1em] font-bold tabular-nums text-primary">{i + 1}</span>
                <span className="text-[1.3em] leading-snug">{it}</span>
              </li>
            ))}
          </ol>
        </div>
      )
    case 'compare':
      return (
        <div className="flex h-full flex-col gap-[2em]">
          <div className="flex flex-col gap-[0.6em]">
            <Kicker text={slide.kicker} />
            <Title text={slide.title} />
          </div>
          <ul className="flex flex-1 flex-col justify-center gap-[0.7em]">
            {slide.items.map((it) => (
              <li
                key={it.label}
                className={cn(
                  'flex items-baseline gap-[1.5em] rounded-[0.8em] border p-[1em]',
                  it.tone === 'weak' ? 'bg-muted' : 'bg-background',
                )}
              >
                <span
                  className={cn(
                    'w-[6em] shrink-0 text-[0.85em] font-semibold uppercase tracking-wider',
                    it.tone === 'weak' ? 'text-destructive' : 'text-positive',
                  )}
                >
                  {it.label}
                </span>
                <span className={cn('text-[1.25em] leading-snug', it.tone === 'weak' && 'text-muted-foreground line-through')}>
                  {it.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )
  }
}
