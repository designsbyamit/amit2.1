'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check } from 'lucide-react'
import { guardrailGroups } from '@/lib/axf/kit'
import { stepHref } from '@/lib/axf'
import { cn } from '@/lib/utils'

export function GuardrailChecklist() {
  const [done, setDone] = useState<Set<number>>(new Set())
  const total = guardrailGroups.reduce((n, g) => n + g.items.length, 0)

  function toggle(n: number) {
    setDone((s) => {
      const next = new Set(s)
      next.has(n) ? next.delete(n) : next.add(n)
      return next
    })
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="sticky top-[var(--header-h)] z-10 -mx-1 flex items-center gap-4 rounded-[var(--radius-3)] border bg-card/95 px-4 py-3 backdrop-blur">
        <span className="text-sm font-semibold" aria-live="polite">
          {done.size} of {total} checked
        </span>
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted" aria-hidden="true">
          <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${(done.size / total) * 100}%` }} />
        </div>
        {done.size > 0 && (
          <button type="button" onClick={() => setDone(new Set())} className="text-xs font-semibold text-primary hover:underline">
            Reset
          </button>
        )}
      </div>

      {guardrailGroups.map((g) => (
        <section key={g.name} className="flex flex-col gap-4">
          <div className="flex items-baseline gap-3">
            <h2 className="text-xl font-semibold tracking-tight">{g.name}</h2>
            <p className="text-muted-foreground">{g.tagline}</p>
          </div>
          <ul className="grid gap-3 md:grid-cols-3">
            {g.items.map((item) => {
              const on = done.has(item.n)
              return (
                <li key={item.n} className={cn('flex flex-col gap-3 rounded-[var(--radius-3)] border bg-card p-5 transition-colors', on && 'border-primary bg-primary-soft')}>
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono text-xs font-semibold text-muted-foreground">{String(item.n).padStart(2, '0')}</span>
                    <Link href={stepHref(item.step)} className="font-mono text-xs text-primary hover:underline">
                      Step {item.step}
                    </Link>
                  </div>
                  <p className="font-semibold leading-snug">{item.title}</p>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                  <label className="mt-auto flex cursor-pointer gap-3 border-t pt-3 text-sm leading-relaxed">
                    <input type="checkbox" className="peer sr-only" checked={on} onChange={() => toggle(item.n)} />
                    <span
                      className={cn(
                        'mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-md border peer-focus-visible:ring-2 peer-focus-visible:ring-ring',
                        on ? 'border-primary bg-primary text-primary-foreground' : 'bg-card',
                      )}
                    >
                      {on && <Check className="size-3.5" aria-hidden="true" />}
                    </span>
                    <span className="font-semibold">{item.check}</span>
                  </label>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </div>
  )
}
