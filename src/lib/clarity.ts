/** Microsoft Clarity, loaded only after the visitor agrees. The project id is public (it appears in the page source). VITE_CLARITY_ID overrides it, and an empty value there is not an off switch: remove the default below to turn Clarity off. */
const ID = (import.meta.env.VITE_CLARITY_ID as string | undefined)?.trim() || 'zrzxb92e3w'
const KEY = 'consent.analytics'

export const clarityEnabled = ID.length > 0
export type Choice = 'granted' | 'denied' | null

/** Pages and frames that are never recorded: the admin portal, labs, the design system and embedded previews. */
export function isExcluded(pathname: string, search: string) {
  return /^\/(admin|labs|design-system)(\/|$)/.test(pathname) || new URLSearchParams(search).get('embed') === '1'
}

export function getChoice(): Choice {
  try { const v = localStorage.getItem(KEY); return v === 'granted' || v === 'denied' ? v : null } catch { return null }
}
export function setChoice(c: Exclude<Choice, null>) {
  try { localStorage.setItem(KEY, c) } catch { /* storage blocked: the choice lasts for this visit only */ }
}
export function clearChoice() {
  try { localStorage.removeItem(KEY) } catch { /* ignore */ }
}

type ClarityFn = ((...a: unknown[]) => void) & { q?: unknown[] }
let loaded = false

function load() {
  if (loaded || !clarityEnabled) return
  loaded = true
  const w = window as unknown as { clarity?: ClarityFn }
  w.clarity = w.clarity || function (...a: unknown[]) { (w.clarity!.q = w.clarity!.q || []).push(a) }
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.clarity.ms/tag/${ID}`
  document.head.appendChild(s)
}

/** Apply the visitor's choice. Granting loads Clarity; declining after a grant tells Clarity to stop and clear its cookies. */
export function applyChoice(c: Exclude<Choice, null>) {
  if (!clarityEnabled) return
  const w = window as unknown as { clarity?: ClarityFn }
  if (c === 'granted') { load(); w.clarity?.('consent', true) }
  else if (loaded) w.clarity?.('consent', false)
}

/** Open the banner again (the footer link). */
export const REOPEN_EVENT = 'consent:reopen'
export const reopenChoice = () => window.dispatchEvent(new Event(REOPEN_EVENT))
