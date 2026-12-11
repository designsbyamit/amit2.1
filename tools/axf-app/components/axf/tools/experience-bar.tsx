'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import { lenses } from '@/lib/axf'
import { cn } from '@/lib/utils'

export function ExperienceBar() {
  const [checked, setChecked] = useState<Set<string>>(new Set())
  const total = lenses.reduce((n, l) => n + l.c.length, 0)
  const scores = lenses.map((l) => ({ id: l.id, name: l.name, score: l.c.filter((_, i) => checked.has(`${l.id}-${i}`)).length, max: l.c.length }))
  const weakest = [...scores].sort((a, b) => a.score / a.max - b.score / b.max)[0]

  const verdict =
    checked.size === total
      ? 'Clears the bar on all four lenses. Ready to put in front of people.'
      : checked.size === 0
        ? 'Rate the prototype against each check.'
        : `Not yet. Work on ${weakest.name.toLowerCase()} first: ${weakest.score} of ${weakest.max} checks met.`

  function toggle(key: string) {
    setChecked((s) => {
      const n = new Set(s)
      n.has(key) ? n.delete(key) : n.add(key)
      return n
    })
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-4 md:grid-cols-2">
        {lenses.map((l) => {
          const s = scores.find((x) => x.id === l.id)!
          return (
            <fieldset key={l.id} className="flex flex-col gap-3 rounded-[var(--radius-3)] border bg-card p-5">
              <legend className="sr-only">{l.name}</legend>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">{l.name}</p>
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">{l.ask}</p>
                </div>
                <span className="font-mono text-sm font-semibold">
                  {s.score}/{s.max}
                </span>
              </div>
              <div className="flex h-1.5 gap-1" aria-hidden="true">
                {l.c.map((_, i) => (
                  <span key={i} className={cn('flex-1 rounded-full', checked.has(`${l.id}-${i}`) ? 'bg-primary' : 'bg-muted')} />
                ))}
              </div>
              <ul className="flex flex-col gap-1">
                {l.c.map((c, i) => {
                  const key = `${l.id}-${i}`
                  const on = checked.has(key)
                  return (
                    <li key={key}>
                      <label className="flex cursor-pointer gap-3 rounded-[var(--radius-2)] p-2 text-sm leading-relaxed hover:bg-muted">
                        <input type="checkbox" className="peer sr-only" checked={on} onChange={() => toggle(key)} />
                        <span
                          className={cn(
                            'mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-md border peer-focus-visible:ring-2 peer-focus-visible:ring-ring',
                            on ? 'border-primary bg-primary text-primary-foreground' : 'bg-card',
                          )}
                        >
                          {on && <Check className="size-3.5" aria-hidden="true" />}
                        </span>
                        {c}
                      </label>
                    </li>
                  )
                })}
              </ul>
            </fieldset>
          )
        })}
      </div>
      <p className="rounded-[var(--radius-3)] bg-ink p-5 text-ink-foreground" aria-live="polite">
        <span className="mr-2 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
          {checked.size} of {total}
        </span>
        {verdict}
      </p>
    </div>
  )
}
