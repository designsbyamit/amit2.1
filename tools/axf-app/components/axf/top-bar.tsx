'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

/* The portfolio's own header, so the handbook sits inside the site: same height, glass, name mark and menu.
   The handbook's three sections sit in a quiet row beneath it. */

const siteLinks = [
  { href: '/craft', label: 'Works' },
  { href: '/leadership', label: 'Leadership' },
  { href: '/resources', label: 'Practice', current: true },
  { href: '/about', label: 'About' },
]

const handbookLinks = [
  { href: '/', label: 'Handbook', match: (p: string) => p === '/' },
  { href: '/practice', label: 'Practice', match: (p: string) => p.startsWith('/practice') },
  { href: '/kit', label: 'Experience Kit', match: (p: string) => p.startsWith('/kit') },
]

/** The monogram, drawn from currentColor so it follows the mode. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg className={className} width="32" height="32" viewBox="40 50 176 160" fill="currentColor" aria-hidden="true">
      <path d="M170.764 194 128 120.15l-19.112 34.08 43.382 15.365H98.255L84.948 193.79a73.273 73.273 0 0 1-21.782-25.347A72.513 72.513 0 0 1 55 134.907a73.363 73.363 0 0 1 1.483-14.694 72.455 72.455 0 0 1 10.984-26.07 73.193 73.193 0 0 1 32.118-26.416 72.695 72.695 0 0 1 13.703-4.246 73.805 73.805 0 0 1 29.424 0 72.64 72.64 0 0 1 26.103 10.97 73.134 73.134 0 0 1 26.448 32.077 72.452 72.452 0 0 1 4.254 13.686 73.46 73.46 0 0 1-.665 32.321 72.698 72.698 0 0 1-15.636 30.063A73.448 73.448 0 0 1 170.764 194z" />
    </svg>
  )
}

function ThemeToggle() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  useEffect(() => { setTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark') }, [])
  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark'
    const root = document.documentElement
    root.setAttribute('data-theme', next)
    root.classList.toggle('dark', next === 'dark')
    try { localStorage.setItem('theme', next) } catch {}
    setTheme(next)
  }
  const to = theme === 'dark' ? 'light' : 'dark'
  return (
    <button type="button" onClick={toggle} aria-label={`Switch to ${to} mode`} title={`Switch to ${to} mode`}
      className="inline-flex size-10 items-center justify-center rounded-[var(--radius-2)] text-foreground transition-colors hover:bg-muted">
      {theme === 'dark' ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" strokeLinecap="round" /></svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" strokeLinejoin="round" /></svg>
      )}
    </button>
  )
}

const frame = 'mx-auto flex w-full items-center justify-between'
const frameStyle = { maxWidth: 'calc(var(--container) + 2 * var(--gutter))', paddingInline: 'var(--gutter)' } as const

export function TopBar() {
  const pathname = usePathname()
  return (
    <>
      <header className="sticky top-0 z-40 border-b backdrop-blur-md" style={{ background: 'var(--header-bg)', borderColor: 'var(--line-1)' }}>
        <div className={frame} style={{ ...frameStyle, height: 'var(--header-h)' }}>
          <a href="/" aria-label="Amit Kumar Tiwari, home" className="flex items-center gap-3 text-foreground">
            <BrandMark />
            <span className="flex items-baseline gap-2">
              <span className="text-[length:var(--text-ui)] font-medium">Amit Kumar Tiwari</span>
              <span className="hidden text-[length:var(--text-sm)] text-muted-foreground sm:inline">· Design Leader</span>
            </span>
          </a>
          <div className="flex items-center gap-6">
            <ul className="hidden items-center gap-7 lg:flex">
              {siteLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} aria-current={l.current ? 'page' : undefined} className={cn('text-[length:var(--text-ui)] transition-colors hover:text-foreground', l.current ? 'text-foreground' : 'text-muted-foreground')}>{l.label}</a>
                </li>
              ))}
              <li className="ml-1 border-l pl-7" style={{ borderColor: 'var(--line-2)' }}>
                <a href="/learn" className="text-[length:var(--text-sm)] text-muted-foreground transition-colors hover:text-foreground">Growth and Aspirations</a>
              </li>
            </ul>
            <ThemeToggle />
          </div>
        </div>
      </header>
      <div className="border-b" style={{ borderColor: 'var(--line-1)' }}>
        <nav aria-label="Handbook" className={frame} style={{ ...frameStyle, justifyContent: 'flex-start' }}>
          <ul className="flex items-center gap-6 overflow-x-auto">
            {handbookLinks.map((l) => {
              const active = l.match(pathname)
              return (
                <li key={l.href}>
                  <Link href={l.href} aria-current={active ? 'page' : undefined}
                    className={cn('inline-flex h-11 items-center border-b-2 text-[length:var(--text-sm)] transition-colors', active ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground')}>
                    {l.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </>
  )
}
