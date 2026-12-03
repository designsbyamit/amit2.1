import { ChevronDown } from 'lucide-react'
import { phaseTone, stepAnchor, type SectionId, type Step } from '@/lib/axf'
import { samples } from '@/lib/axf/samples'
import { PromptBlock } from './copy-button'
import { SampleDeliverable } from './sample-deliverable'
import { cn } from '@/lib/utils'

export function StepCard({ step, section }: { step: Step; section: SectionId }) {
  const tone = phaseTone[section]

  return (
    <article id={stepAnchor(step.id)} className="scroll-mt-20 rounded-[var(--radius-3)] border bg-card">
      <div className="flex gap-5 p-6 md:gap-8">
        <span className={cn('w-8 shrink-0 font-mono text-sm font-semibold leading-7', tone.text)}>{step.id}</span>
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <h3 className="text-lg font-semibold leading-7 tracking-tight">{step.name}</h3>
          <p className="text-pretty leading-relaxed text-muted-foreground">{step.what}</p>
          <dl className="flex flex-col gap-2 text-sm sm:flex-row sm:gap-8">
            <div className="flex gap-2">
              <dt className={cn('font-mono text-xs font-semibold leading-5', tone.text)}>IN</dt>
              <dd className="leading-5">{step.input}</dd>
            </div>
            <div className="flex gap-2">
              <dt className={cn('font-mono text-xs font-semibold leading-5', tone.text)}>OUT</dt>
              <dd className="leading-5">{step.output}</dd>
            </div>
          </dl>
        </div>
      </div>

      {(step.how.length > 0 || step.prompt) && (
        <details className="group border-t">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-6 py-3 text-sm font-semibold text-primary hover:bg-muted/50">
            How to do it
            <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="flex flex-col gap-6 px-6 pb-6 pt-2 md:pl-[5.5rem]">
            {step.how.length > 0 && (
              <ol className="flex flex-col gap-2.5">
                {step.how.map((h, i) => (
                  <li key={i} className="flex gap-3 leading-relaxed">
                    <span
                      className={cn(
                        'mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold',
                        tone.soft,
                        tone.text,
                      )}
                    >
                      {i + 1}
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ol>
            )}
            {step.tools.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">Tools</span>
                {step.tools.map((t) => (
                  <span key={t} className="rounded-md border bg-muted/60 px-2 py-0.5 text-xs font-semibold">
                    {t}
                  </span>
                ))}
              </div>
            )}
            {step.prompt && <PromptBlock prompt={step.prompt} />}
          </div>
        </details>
      )}

      {samples[step.id] && <SampleDeliverable sample={samples[step.id]} toneText={tone.text} />}
    </article>
  )
}
