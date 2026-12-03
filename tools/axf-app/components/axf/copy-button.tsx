'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { cn } from '@/lib/utils'

export function CopyButton({ text, label = 'Copy', className }: { text: string; label?: string; className?: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        'inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[var(--radius-2)] border bg-card px-3 text-xs font-semibold transition-colors hover:bg-muted',
        className,
      )}
    >
      {copied ? <Check className="size-3.5 text-positive" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
      <span aria-live="polite">{copied ? 'Copied' : label}</span>
    </button>
  )
}

export function PromptBlock({ prompt, title = 'Prompt' }: { prompt: string; title?: string }) {
  return (
    <div className="overflow-hidden rounded-[var(--radius-3)] border bg-muted/50">
      <div className="flex items-center justify-between gap-3 border-b px-4 py-2">
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">{title}</span>
        <CopyButton text={prompt} />
      </div>
      <pre className="whitespace-pre-wrap px-4 py-3 font-mono text-[13px] leading-relaxed">{prompt}</pre>
    </div>
  )
}
