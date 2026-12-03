'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown } from 'lucide-react'
import { chapterHref, chaptersIn, phaseTone, sections, stepAnchor, stepsIn } from '@/lib/axf'
import { kitNav } from '@/lib/axf/kit'
import { SessionDeckButton } from '@/components/axf/session-deck-button'
import { cn } from '@/lib/utils'

function NavShell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <>
      <details className="group border-b bg-surface lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-semibold">
          {label} menu
          <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <nav aria-label={label} className="px-3 pb-4">
          {children}
        </nav>
      </details>
      <aside className="hidden w-72 shrink-0 border-r bg-surface lg:block">
        <nav aria-label={label} className="sticky top-[var(--header-h)] max-h-[calc(100dvh-var(--header-h))] overflow-y-auto px-4 py-8">
          {children}
        </nav>
      </aside>
    </>
  )
}

function Item({
  href,
  active,
  children,
  depth = 0,
}: {
  href: string
  active: boolean
  children: React.ReactNode
  depth?: 0 | 1
}) {
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'flex gap-3 rounded-[var(--radius-2)] px-3 leading-snug transition-colors',
        depth === 0 ? 'py-2 text-sm' : 'py-1.5 text-[13px]',
        active ? 'bg-primary-soft font-semibold text-accent-foreground' : 'text-foreground/80 hover:bg-muted hover:text-foreground',
      )}
    >
      {children}
    </Link>
  )
}

export function PracticeNav() {
  const pathname = usePathname()

  return (
    <NavShell label="Practice">
      <Item href="/practice" active={pathname === '/practice'}>
        Practice overview
      </Item>
      {sections.map((s) => (
        <div key={s.id} className="mt-6 flex flex-col gap-0.5">
          <Link
            href={`/practice/${s.id}`}
            className={cn('px-3 pb-1 font-mono text-xs font-semibold uppercase tracking-[0.16em] hover:underline', phaseTone[s.id].text)}
          >
            {s.name}
          </Link>
          {chaptersIn(s.id).map((c) => {
            const href = chapterHref(c)
            const active = pathname === href
            return (
              <div key={c.id}>
                <Item href={href} active={active}>
                  <span className="w-3 shrink-0 font-mono text-xs leading-5 text-muted-foreground">{c.n}</span>
                  <span>{c.name}</span>
                </Item>
                {active && (
                  <ul className="mb-1 ml-5 mt-1 flex flex-col border-l pl-2">
                    {stepsIn(c.n).map((st) => (
                      <li key={st.id}>
                        <a
                          href={`#${stepAnchor(st.id)}`}
                          className="flex gap-2 rounded-md px-2 py-1.5 text-[13px] leading-snug text-muted-foreground hover:bg-muted hover:text-foreground"
                        >
                          <span className="shrink-0 font-mono text-xs leading-5">{st.id}</span>
                          <span>{st.name}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )
          })}
        </div>
      ))}
    </NavShell>
  )
}

export function KitNav() {
  const pathname = usePathname()

  return (
    <NavShell label="Experience Kit">
      <Item href="/kit" active={pathname === '/kit'}>
        Kit overview
      </Item>
      <div className="mt-5 flex flex-col gap-0.5">
        {kitNav.map((l) => (
          <div key={l.label}>
            <Item href={l.href} active={!l.children && pathname === l.href}>
              {l.label}
            </Item>
            {l.children && (
              <ul className="mb-1 ml-3 mt-0.5 flex flex-col gap-0.5 border-l pl-2">
                {l.children.map((c) => (
                  <li key={c.href}>
                    <Item href={c.href} active={pathname === c.href} depth={1}>
                      {c.label}
                    </Item>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
      <SessionDeckButton className="mt-6 w-full justify-center" />
    </NavShell>
  )
}
