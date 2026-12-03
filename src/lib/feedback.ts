/** Reader feedback on a case study. Each tap adds to the visitor's own counter for that case and button, kept in this browser,
 *  and is also sent to /api/feedback (anonymous: a random id from this browser) so the totals can be shown later. */
export type FeedbackKind = 'loved' | 'approach' | 'steal'
export type FeedbackCounts = Record<FeedbackKind, number>

const key = (caseId: string) => `fb:v1:${caseId}`
const empty = (): FeedbackCounts => ({ loved: 0, approach: 0, steal: 0 })

function visitorId(): string {
  try {
    let v = localStorage.getItem('fb:vid')
    if (!v) { v = (crypto.randomUUID?.() ?? `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`).replace(/[^a-z0-9-]/gi, ''); localStorage.setItem('fb:vid', v) }
    return v
  } catch { return 'anonymous-visitor' }
}

export function readCounts(caseId: string): FeedbackCounts {
  try { return { ...empty(), ...(JSON.parse(localStorage.getItem(key(caseId)) || '{}') as Partial<FeedbackCounts>) } } catch { return empty() }
}

/** Adds one to this visitor's counter and reports it. Returns the new counts. */
export function addFeedback(caseId: string, kind: FeedbackKind): FeedbackCounts {
  const next = { ...readCounts(caseId) }
  next[kind] += 1
  try { localStorage.setItem(key(caseId), JSON.stringify(next)) } catch { /* private mode: the tap still counts on the server */ }
  try {
    void fetch('/api/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, keepalive: true, body: JSON.stringify({ c: caseId, voter: visitorId(), k: kind, n: next[kind] }) }).catch(() => undefined)
  } catch { /* offline: kept locally */ }
  return next
}
