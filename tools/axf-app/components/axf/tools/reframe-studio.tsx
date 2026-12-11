'use client'

import { useMemo, useState } from 'react'
import { RotateCcw, Sparkles } from 'lucide-react'
import { briefs, tags, type TagId } from '@/lib/axf'
import { CopyButton } from '../copy-button'
import { cn } from '@/lib/utils'

const tagStyle: Record<TagId, string> = {
  s: 'bg-frame text-primary-foreground border-frame',
  o: 'bg-build text-primary-foreground border-build',
  g: 'bg-foreground text-background border-foreground',
  i: 'bg-shape text-agent-foreground border-shape',
  a: 'bg-critical text-primary-foreground border-critical',
}

type Line = { text: string; suggested?: TagId }

export function ReframeStudio() {
  const [briefId, setBriefId] = useState<string>(briefs[0].id)
  const [own, setOwn] = useState('')
  const [sorted, setSorted] = useState<Record<string, TagId>>({})

  const lines: Line[] = useMemo(() => {
    if (briefId === 'own') {
      return own
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean)
        .map((text) => ({ text }))
    }
    const b = briefs.find((x) => x.id === briefId)!
    return b.lines.map((l) => ({ text: l.text, suggested: l.tag }))
  }, [briefId, own])

  const done = lines.filter((l) => sorted[l.text]).length
  const grouped = tags.map((t) => ({ ...t, lines: lines.filter((l) => sorted[l.text] === t.id).map((l) => l.text) }))
  const struggles = grouped.find((g) => g.id === 's')!.lines
  const goals = grouped.find((g) => g.id === 'o')!.lines

  const statement =
    struggles.length && goals.length
      ? `People today struggle because ${struggles[0].charAt(0).toLowerCase()}${struggles[0].slice(1)}. The business wants: ${goals[0].charAt(0).toLowerCase()}${goals[0].slice(1)}.`
      : 'Sort at least one struggle and one goal to draft the problem worth solving.'

  const markdown = [
    '# Reframed problem',
    '',
    statement,
    '',
    ...grouped.flatMap((g) => (g.lines.length ? [`## ${g.bucket}`, ...g.lines.map((l) => `- ${l}`), ''] : [])),
  ].join('\n')

  function selectBrief(id: string) {
    setBriefId(id)
    setSorted({})
  }

  function applySuggested() {
    const next: Record<string, TagId> = {}
    lines.forEach((l) => l.suggested && (next[l.text] = l.suggested))
    setSorted(next)
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr]">
      <div className="flex flex-col gap-4 rounded-[var(--radius-3)] border bg-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div role="radiogroup" aria-label="Brief" className="flex flex-wrap gap-1 rounded-[var(--radius-2)] bg-muted p-1">
            {[...briefs.map((b) => ({ id: b.id, name: b.name })), { id: 'own', name: 'Your own' }].map((b) => (
              <button
                key={b.id}
                type="button"
                role="radio"
                aria-checked={briefId === b.id}
                onClick={() => selectBrief(b.id)}
                className={cn(
                  'h-8 rounded-md px-3 text-sm font-semibold transition-colors',
                  briefId === b.id ? 'bg-card shadow-sm' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {b.name}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            {briefId !== 'own' && (
              <button
                type="button"
                onClick={applySuggested}
                className="inline-flex h-8 items-center gap-1.5 rounded-[var(--radius-2)] border px-3 text-xs font-semibold hover:bg-muted"
              >
                <Sparkles className="size-3.5" aria-hidden="true" /> Suggested sort
              </button>
            )}
            <button
              type="button"
              onClick={() => setSorted({})}
              className="inline-flex h-8 items-center gap-1.5 rounded-[var(--radius-2)] border px-3 text-xs font-semibold hover:bg-muted"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" /> Reset
            </button>
          </div>
        </div>

        {briefId === 'own' && (
          <label className="flex flex-col gap-2 text-sm font-semibold">
            Paste your challenge, one line per statement
            <textarea
              value={own}
              onChange={(e) => setOwn(e.target.value)}
              rows={5}
              className="rounded-[var(--radius-2)] border bg-background p-3 text-sm font-normal leading-relaxed"
              placeholder="Invoices are approved only after a site visit"
            />
          </label>
        )}

        <p className="text-sm text-muted-foreground" aria-live="polite">
          {done} of {lines.length} lines sorted
        </p>

        <ul className="flex flex-col divide-y">
          {lines.map((l) => (
            <li key={l.text} className="flex flex-col gap-2 py-3">
              <p className="text-sm leading-relaxed">{l.text}</p>
              <div role="radiogroup" aria-label={`Sort: ${l.text}`} className="flex flex-wrap gap-1.5">
                {tags.map((t) => {
                  const on = sorted[l.text] === t.id
                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      title={t.hint}
                      onClick={() => setSorted((s) => ({ ...s, [l.text]: t.id }))}
                      className={cn(
                        'h-7 rounded-full border px-2.5 text-xs font-semibold transition-colors',
                        on ? tagStyle[t.id] : 'bg-card text-muted-foreground hover:text-foreground',
                      )}
                    >
                      {t.name}
                    </button>
                  )
                })}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-4 xl:sticky xl:top-20 xl:self-start">
        <div className="rounded-[var(--radius-3)] bg-ink p-6 text-ink-foreground">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">The problem worth solving</p>
          <p className="mt-3 text-pretty text-lg leading-relaxed">{statement}</p>
          <CopyButton text={markdown} label="Copy as Markdown" className="mt-5 border-ink-muted/30 bg-transparent text-ink-foreground hover:bg-ink-foreground/10" />
        </div>
        {grouped.map((g) => (
          <div key={g.id} className="rounded-[var(--radius-3)] border bg-card p-5">
            <p className="flex items-center justify-between text-sm font-semibold">
              {g.bucket}
              <span className="font-mono text-xs text-muted-foreground">{g.lines.length}</span>
            </p>
            {g.lines.length > 0 && (
              <ul className="mt-2 flex flex-col gap-1.5 text-sm leading-relaxed text-muted-foreground">
                {g.lines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
