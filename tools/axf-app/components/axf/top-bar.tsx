'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Moon, Sun } from 'lucide-react'
import { cn } from '@/lib/utils'

const links = [
  { href: '/', label: 'Home', match: (p: string) => p === '/' },
  { href: '/practice', label: 'Practice', match: (p: string) => p.startsWith('/practice') },
  { href: '/kit', label: 'Experience Kit', match: (p: string) => p.startsWith('/kit') },
]

export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn('relative inline-flex size-8 items-center justify-center rounded-lg bg-ink', className)}
    >
      <span className="absolute left-1.5 top-1.5 size-2 rounded-full bg-frame" />
      <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-shape" />
      <span className="absolute bottom-1.5 left-1/2 size-2 -translate-x-1/2 rounded-full bg-build" />
    </span>
  )
}

function ThemeToggle() {
  function toggle() {
    const root = document.documentElement
    const next = !root.classList.contains('dark')
    root.classList.toggle('dark', next)
    try {
      localStorage.setItem('axf-theme', next ? 'dark' : 'light')
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch light or dark theme"
      className="inline-flex size-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
    >
      <Sun className="hidden size-5 dark:block" aria-hidden="true" />
      <Moon className="size-5 dark:hidden" aria-hidden="true" />
    </button>
  )
}

export function TopBar() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-40 border-b bg-surface/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-screen-2xl items-center justify-between gap-4 px-4 md:px-8">
        <Link href="/" aria-label="Agent Experience Design Handbook home" className="flex items-center gap-3">
          <BrandMark />
          <span className="flex items-baseline gap-2">
            <span className="text-base font-bold tracking-tight">Agent Experience Design</span>
            <span className="hidden text-sm text-muted-foreground sm:inline">Handbook</span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <nav aria-label="Main">
            <ul className="flex items-center gap-1">
              {links.map((l) => {
                const active = l.match(pathname)
                return (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'inline-flex h-9 items-center rounded-lg px-3 text-sm font-semibold transition-colors',
                        active ? 'bg-primary-soft text-accent-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                      )}
                    >
                      {l.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
          <a
            href="/resources"
            className="hidden h-9 items-center rounded-lg px-3 text-sm font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:inline-flex"
          >
            Back to portfolio
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
