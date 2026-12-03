import { ChevronDown } from 'lucide-react'
import { sampleContext, type Sample } from '@/lib/axf/samples'
import { cn } from '@/lib/utils'

export function SampleDeliverable({ sample, toneText }: { sample: Sample; toneText: string }) {
  return (
    <details className="group/sample border-t">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-6 py-3 text-sm font-semibold text-primary hover:bg-muted/50">
        <span className="flex flex-wrap items-baseline gap-x-2">
          Sample deliverable
          <span className="text-xs font-normal text-muted-foreground">{sampleContext.customer}</span>
        </span>
        <ChevronDown className="size-4 transition-transform group-open/sample:rotate-180" aria-hidden="true" />
      </summary>
      <div className="flex flex-col gap-5 px-6 pb-6 pt-2 md:pl-[5.5rem]">
        <div className="flex flex-col gap-1 rounded-[var(--radius-2)] bg-muted/60 px-4 py-3">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">Problem statement</span>
          <p className="text-pretty text-sm leading-relaxed">{sampleContext.problem}</p>
        </div>
        <h4 className="font-semibold leading-6">{sample.title}</h4>
        {sample.blocks.map((block) => (
          <section key={block.heading} className="flex flex-col gap-2">
            <h5 className={cn('font-mono text-xs font-semibold uppercase tracking-[0.14em]', toneText)}>
              {block.heading}
            </h5>
            {block.kind === 'list' && (
              <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm leading-relaxed marker:text-muted-foreground">
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {block.kind === 'quote' && (
              <p className="border-l-2 pl-4 text-sm leading-relaxed text-muted-foreground">{block.text}</p>
            )}
            {block.kind === 'table' && (
              <div className="overflow-x-auto rounded-[var(--radius-2)] border">
                <table className="w-full min-w-[28rem] text-left text-sm">
                  <thead className="bg-muted/60">
                    <tr>
                      {block.columns.map((c) => (
                        <th key={c} scope="col" className="px-3 py-2 font-semibold">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, i) => (
                      <tr key={i} className="border-t">
                        {row.map((cell, j) => (
                          <td key={j} className="px-3 py-2 align-top leading-relaxed">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}
      </div>
    </details>
  )
}
