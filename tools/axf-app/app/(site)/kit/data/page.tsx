import type { Metadata } from 'next'
import { Database } from 'lucide-react'
import { datasets } from '@/lib/axf/kit'
import { PageIntro, SectionTitle, UsedIn } from '@/components/axf/ui'
import { cn } from '@/lib/utils'

export const metadata: Metadata = { title: 'Data' }

export default function DataPage() {
  return (
    <>
      <PageIntro
        eyebrow="Experience Kit · Data (sample)"
        title="Sample data, real and synthetic."
        lead="Public datasets ground the research in real numbers. Synthetic sets fill the gaps so the prototype runs on believable data, and are always labelled as such."
      >
        <UsedIn
          items={[
            { label: '2 Research the space', href: '/practice/frame/research' },
            { label: '7 Build the prototype', href: '/practice/build/prototype' },
          ]}
        />
      </PageIntro>

      {datasets.map((g) => (
        <section key={g.group}>
          <SectionTitle title={g.group} />
          <ul className="flex flex-col overflow-hidden rounded-[var(--radius-3)] border bg-card">
            {g.items.map((d) => (
              <li key={d.name} className="flex items-start gap-4 border-b p-5 last:border-b-0">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-[var(--radius-2)] bg-muted">
                  <Database className="size-4 text-muted-foreground" aria-hidden="true" />
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <p className="font-semibold leading-snug">{d.name}</p>
                  <p className="text-sm text-muted-foreground">{d.meta}</p>
                </div>
                <span
                  className={cn(
                    'shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold',
                    d.kind === 'Public' ? 'bg-build-soft text-build' : 'bg-agent-soft text-agent',
                  )}
                >
                  {d.kind}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
