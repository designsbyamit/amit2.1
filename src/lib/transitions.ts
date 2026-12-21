/** Which page transition plays between two routes.
 *  bend  : between main menu pages (Home, Works, Leadership, Resources, Perspectives). The next page rises from underneath.
 *  cover : on the way to About. A cover with the mark rises, then lifts away to reveal the page.
 *  sweep : between pages of one menu item. The old page fades, a soft dark gradient sweeps across, the new page fades in.
 *  fade  : everything else (contact, admin, first load). */
export type TransitionKind = 'fade' | 'bend' | 'cover' | 'sweep'

export type Section = 'home' | 'works' | 'leadership' | 'resources' | 'perspectives' | 'about' | 'other'

/** The menu item a route belongs to. Mirrors the navigation (see data/ia.ts and SiteCrumb). */
export function sectionOf(path: string): Section {
  const p = path.replace(/\/+$/, '') || '/'
  if (p === '/') return 'home'
  if (p.startsWith('/craft')) return 'works'
  if (p.startsWith('/leadership') || p.startsWith('/community')) return 'leadership'
  if (p.startsWith('/learn/library') || p.startsWith('/perspectives') || p.startsWith('/reflections')) return 'perspectives'
  if (p.startsWith('/resources') || p.startsWith('/learn') || p.startsWith('/mentoring')) return 'resources'
  if (p.startsWith('/about')) return 'about'
  return 'other'
}

export function kindFor(from: string, to: string): TransitionKind {
  if (from === to) return 'fade'
  const a = sectionOf(from)
  const b = sectionOf(to)
  if (b === 'about' && a !== 'about') return 'cover'
  if (a === b && a !== 'other' && a !== 'home') return 'sweep'
  if (a !== 'other' && b !== 'other' && a !== b) return 'bend'
  return 'fade'
}

/** The scroll reset waits until the old page has left, so it never jumps to the top mid-exit. */
export const transitionState = { deferScroll: false, live: 0 }

/** A motion token in milliseconds (tokens.css). */
export const tokenMs = (name: string, fallback = 400): number => {
  if (typeof window === 'undefined') return fallback
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  const v = parseFloat(raw)
  if (!Number.isFinite(v)) return fallback
  // The build may minify 640ms to .64s, so read the unit.
  return /[0-9.]s$/.test(raw) && !raw.endsWith('ms') ? v * 1000 : v
}

export const tokenStr = (name: string, fallback = ''): string => {
  if (typeof window === 'undefined') return fallback
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback
}
