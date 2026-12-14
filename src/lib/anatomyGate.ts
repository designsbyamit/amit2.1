/** The type-anatomy headline is a staging preview. It shows on the staging address,
 *  or anywhere with ?anatomy=1 (and ?anatomy=0 turns it off). The production host never shows it by default. */
export function anatomyOn(): boolean {
  if (typeof window === 'undefined') return false
  const q = new URLSearchParams(window.location.search).get('anatomy')
  if (q === '1') return true
  if (q === '0') return false
  return window.location.hostname.startsWith('amit-portfolio-staging')
}
