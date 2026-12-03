'use client'

import { useState } from 'react'
import { ChevronDown, Download } from 'lucide-react'
import data from '@/lib/axf/data/skills.json'
import { DataTable, SectionTitle } from '@/components/axf/ui'
import { PromptBlock } from '@/components/axf/copy-button'

type PlatformId = (typeof data.platforms)[number]['id']

export function SkillsPicker() {
  const [platformId, setPlatformId] = useState<PlatformId>('codex')
  const platform = data.platforms.find((p) => p.id === platformId) ?? data.platforms[0]
  const list = platform.id === 'figjam' ? data.figjam : data.core

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-4 rounded-2xl border bg-card p-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <label htmlFor="skills-platform" className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Skills for
          </label>
          <div className="relative w-full sm:w-64">
            <select
              id="skills-platform"
              value={platformId}
              onChange={(e) => setPlatformId(e.target.value as PlatformId)}
              className="h-11 w-full appearance-none rounded-lg border bg-background pl-3 pr-10 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {data.platforms.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          </div>
        </div>
        <a
          href="/downloads/axf-skills-pack.zip"
          download
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
        >
          <Download className="size-4" aria-hidden="true" />
          Download the skills pack
        </a>
      </div>

      <section aria-live="polite" className="flex flex-col gap-5">
        <p className="max-w-3xl text-pretty leading-relaxed text-muted-foreground">{platform.lead}</p>
        <DataTable
          caption={`${platform.label} skills`}
          columns={['Chapter', 'Skill', 'Builds', 'Reads']}
          rows={list.map((s) => [
            s.chapter,
            <code key={s.name} className="font-mono text-sm text-foreground">
              {s.name}
            </code>,
            s.builds,
            s.reads,
          ])}
        />
      </section>

      <section>
        <SectionTitle
          title="Install"
          lead="The pack holds every skill for Codex, Claude Code and FigJam. Copy the folders for your tool into its skills directory, then call a skill by name."
        />
        <PromptBlock prompt={platform.install} title={`${platform.label} · Terminal`} />
      </section>
    </div>
  )
}
