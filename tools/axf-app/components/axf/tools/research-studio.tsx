'use client'

import { useState } from 'react'
import { ShieldAlert } from 'lucide-react'
import { researchModes } from '@/lib/axf'
import { PromptBlock } from '../copy-button'
import { cn } from '@/lib/utils'

export function ResearchStudio() {
  const [active, setActive] = useState(researchModes[0].id)
  const mode = researchModes.find((m) => m.id === active)!

  return (
    <div className="grid gap-6 lg:grid-cols-[18rem_1fr]">
      <div role="tablist" aria-label="Research modes" className="flex flex-col gap-2">
        {researchModes.map((m, i) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            id={`tab-${m.id}`}
            aria-selected={active === m.id}
            aria-controls="research-panel"
            onClick={() => setActive(m.id)}
            className={cn(
              'flex flex-col gap-1 rounded-[var(--radius-3)] border p-4 text-left transition-colors',
              active === m.id ? 'border-primary bg-primary-soft' : 'bg-card hover:bg-muted',
            )}
          >
            <span className="font-mono text-xs text-muted-foreground">Mode {i + 1}</span>
            <span className="font-semibold">{m.name}</span>
            <span className="text-xs text-muted-foreground">{m.conf}</span>
          </button>
        ))}
      </div>

      <div id="research-panel" role="tabpanel" aria-labelledby={`tab-${mode.id}`} className="flex flex-col gap-5 rounded-[var(--radius-3)] border bg-card p-6">
        <div className="flex flex-col gap-2">
          <span className="w-fit rounded-full bg-agent-soft px-2.5 py-0.5 text-xs font-semibold text-agent">{mode.conf}</span>
          <h3 className="text-xl font-semibold tracking-tight">{mode.name}</h3>
          <p className="leading-relaxed text-muted-foreground">{mode.what}</p>
        </div>
        <ol className="flex flex-col gap-2.5">
          {mode.how.map((h, i) => (
            <li key={i} className="flex gap-3 leading-relaxed">
              <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-muted font-mono text-xs font-semibold">
                {i + 1}
              </span>
              {h}
            </li>
          ))}
        </ol>
        <p className="flex gap-3 rounded-[var(--radius-3)] border border-critical/30 bg-critical/5 p-4 text-sm leading-relaxed">
          <ShieldAlert className="mt-0.5 size-4 shrink-0 text-critical" aria-hidden="true" />
          {mode.guard}
        </p>
        <PromptBlock prompt={mode.prompt} />
      </div>
    </div>
  )
}
