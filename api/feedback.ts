import { db, dbReady } from './_lib/db.js'
import { ipHash, json } from './_lib/http.js'

/* Reader feedback on case studies: three buttons at the end of the story.
   POST /api/feedback { c, voter, k, n }  -> sets this visitor's counter for a button on a case (n is their own running count)
   GET  /api/feedback?c=<case>            -> totals per button, and how many visitors
   Anonymous: a random id from the visitor's browser, and a hash of the address for abuse limits. */

const CASES = ['sap-search', 'sap-signin', 'sap-collections', 'sap-agentic', 'sap-compositional', 'engaze', 'airline-app', 'data-ai', 'dnetworx']
const KINDS = ['loved', 'approach', 'steal']

let tableReady: Promise<void> | null = null
async function ready() {
  const { sql, ready: base } = db()
  await base
  if (!tableReady) {
    tableReady = (async () => {
      await sql`create table if not exists case_feedback (
        case_id text not null,
        voter text not null,
        kind text not null,
        n int not null default 1,
        ip_hash text,
        at timestamptz not null default now(),
        primary key (case_id, voter, kind)
      )`
    })().catch(e => { tableReady = null; throw e })
  }
  await tableReady
  return sql
}

export async function GET(req: Request) {
  const c = new URL(req.url).searchParams.get('c') || ''
  if (!CASES.includes(c)) return json({ error: 'Unknown case.' }, 404)
  if (!dbReady()) return json({ error: 'Feedback is not connected yet.' }, 503)
  try {
    const sql = await ready()
    const rows = await sql`select kind, sum(n)::int as n from case_feedback where case_id = ${c} group by kind`
    const totals: Record<string, number> = Object.fromEntries(KINDS.map(k => [k, 0]))
    for (const r of rows as { kind: string; n: number }[]) if (r.kind in totals) totals[r.kind] = r.n
    const [{ visitors }] = await sql`select count(distinct voter)::int as visitors from case_feedback where case_id = ${c}`
    return json({ totals, visitors })
  } catch (e) {
    console.error('feedback read failed', e)
    return json({ error: 'Could not read the feedback.' }, 500)
  }
}

export async function POST(req: Request) {
  let b: Record<string, unknown>
  try { b = await req.json() } catch { return json({ error: 'Invalid request.' }, 400) }
  const c = typeof b.c === 'string' ? b.c.slice(0, 40) : ''
  const voter = typeof b.voter === 'string' ? b.voter.slice(0, 40) : ''
  const k = typeof b.k === 'string' ? b.k.slice(0, 12) : ''
  const n = Math.max(1, Math.min(1000, Math.floor(Number(b.n) || 1)))
  if (!CASES.includes(c) || !KINDS.includes(k) || !/^[a-z0-9-]{8,40}$/i.test(voter)) return json({ error: 'Invalid feedback.' }, 422)
  if (!dbReady()) return json({ error: 'Feedback is not connected yet.' }, 503)
  try {
    const sql = await ready()
    const hash = ipHash(req)
    const [{ m }] = await sql`select count(*)::int as m from case_feedback where ip_hash = ${hash} and at > now() - interval '10 minutes'`
    if (m >= 300) return json({ error: 'Too many requests from this network. Please try again shortly.' }, 429)
    await sql`insert into case_feedback (case_id, voter, kind, n, ip_hash) values (${c}, ${voter}, ${k}, ${n}, ${hash})
      on conflict (case_id, voter, kind) do update set n = greatest(case_feedback.n, excluded.n), at = now()`
    return json({ ok: true })
  } catch (e) {
    console.error('feedback write failed', e)
    return json({ error: 'Could not save that.' }, 500)
  }
}
