import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Pictogram, kitPictogram, type PictogramKind } from './pictogram'

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn('font-mono text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground', className)}>{children}</p>
  )
}

export function PageIntro({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: React.ReactNode
  title: string
  lead?: string
  children?: React.ReactNode
}) {
  return (
    <header className="flex flex-col gap-5 pb-10">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="max-w-4xl text-balance text-4xl font-light leading-tight tracking-tight md:text-5xl">{title}</h1>
      {lead && <p className="max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">{lead}</p>}
      {children}
    </header>
  )
}

export function SectionTitle({ title, lead, id }: { title: string; lead?: string; id?: string }) {
  return (
    <div className="flex flex-col gap-2 pb-5" id={id}>
      <h2 className="text-balance text-2xl font-semibold tracking-tight">{title}</h2>
      {lead && <p className="max-w-3xl text-pretty leading-relaxed text-muted-foreground">{lead}</p>}
    </div>
  )
}

export function Panel({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('rounded-[var(--radius-3)] border bg-card p-6 shadow-[var(--shadow-1)]', className)}>{children}</div>
}

export function DataTable({
  columns,
  rows,
  caption,
  className,
}: {
  columns: string[]
  rows: React.ReactNode[][]
  caption?: string
  className?: string
}) {
  return (
    <div className={cn('overflow-x-auto rounded-[var(--radius-3)] border bg-card', className)}>
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="border-b bg-muted/60">
            {columns.map((c) => (
              <th key={c} scope="col" className="px-5 py-3 font-semibold">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b align-top last:border-b-0">
              {r.map((cell, j) => (
                <td key={j} className={cn('px-5 py-3.5 leading-relaxed', j === 0 ? 'font-semibold' : 'text-muted-foreground')}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function LinkCard({
  href,
  title,
  text,
  meta,
  className,
  icon,
}: {
  href: string
  title: string
  text?: string
  meta?: React.ReactNode
  className?: string
  icon?: PictogramKind
}) {
  const mark = icon ?? kitPictogram(title)
  return (
    <Link
      href={href}
      className={cn(
        'group flex flex-col gap-2 rounded-[var(--radius-3)] border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[var(--shadow-2)]',
        className,
      )}
    >
      {mark && <Pictogram kind={mark} className="mb-2" />}
      {meta}
      <span className="flex items-start justify-between gap-3">
        <span className="text-lg font-semibold leading-snug tracking-tight">{title}</span>
        <ArrowRight
          className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
          aria-hidden="true"
        />
      </span>
      {text && <span className="text-sm leading-relaxed text-muted-foreground">{text}</span>}
    </Link>
  )
}

export function UsedIn({ items }: { items: { label: string; href: string }[] }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
      <span className="font-mono text-xs uppercase tracking-[0.14em]">Used in</span>
      {items.map((i) => (
        <Link key={i.href + i.label} href={i.href} className="font-semibold text-primary underline-offset-4 hover:underline">
          {i.label}
        </Link>
      ))}
    </p>
  )
}

export function AiMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={cn('size-3.5 text-agent', className)} fill="currentColor">
      <path d="M8 0c.4 3.9 2.1 5.6 6 6-3.9.4-5.6 2.1-6 6-.4-3.9-2.1-5.6-6-6 3.9-.4 5.6-2.1 6-6Z" transform="translate(0 2)" />
    </svg>
  )
}
