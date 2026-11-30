import { db, dbReady } from './_lib/db.js'
import { ipHash, json } from './_lib/http.js'

/* Live polls for talks and workshops (the AXF session deck).
   GET  /api/poll?s=<session>                      -> counts per question and option
   POST /api/poll { s, voter, q, a }               -> one vote; a voter can change their answer
   Votes are anonymous: a random id from the voter's browser, and a hash of the address for abuse limits. */

const POLLS: Record<string, Record<string, string[]>> = {
  'dde-2026-12-01': {
    q1: ['a', 'b', 'c', 'd'],
    q2: ['a', 'b', 'c', 'd'],
    q3: ['a', 'b', 'c', 'd'],
    q4: ['a', 'b', 'c', 'd', 'e', 'f'],
    f1: ['a', 'b', 'c', 'd'],
    f2: ['a', 'b', 'c', 'd'],
    f3: ['a', 'b', 'c', 'd'],
    f4: ['a', 'b', 'c', 'd'],
    f5: ['a', 'b', 'c', 'd'],
    f6: ['a', 'b', 'c', 'd'],
  },
}
const clip = (v: unknown, n: number) => (typeof v === 'string' ? v.trim().slice(0, n) : '')

let tableReady: Promise<void> | null = null
async function ready() {
  const { sql, ready: base } = db()
  await base
  if (!tableReady) {
    tableReady = (async () => {
      await sql`create table if not exists poll_votes (
        session text not null,
        voter text not null,
        q text not null,
        a text not null,
        ip_hash text,
        at timestamptz not null default now(),
        primary key (session, voter, q)
      )`
    })().catch(e => { tableReady = null; throw e })
  }
  await tableReady
  return sql
}

export async function GET(req: Request) {
  const s = new URL(req.url).searchParams.get('s') || ''
  const poll = POLLS[s]
  if (!poll) return json({ error: 'Unknown poll.' }, 404)
  if (!dbReady()) return json({ error: 'Polls are not connected yet.' }, 503)
  try {
    const sql = await ready()
    const rows = await sql`select q, a, count(*)::int as n from poll_votes where session = ${s} group by q, a`
    const counts: Record<string, Record<string, number>> = {}
    for (const q of Object.keys(poll)) counts[q] = Object.fromEntries(poll[q].map(a => [a, 0]))
    for (const r of rows as { q: string; a: string; n: number }[]) if (counts[r.q] && r.a in counts[r.q]) counts[r.q][r.a] = r.n
    const [{ voters }] = await sql`select count(distinct voter)::int as voters from poll_votes where session = ${s}`
    return json({ counts, voters })
  } catch (e) {
    console.error('poll read failed', e)
    return json({ error: 'Could not read the results.' }, 500)
  }
}

export async function POST(req: Request) {
  let b: Record<string, unknown>
  try { b = await req.json() } catch { return json({ error: 'Invalid request.' }, 400) }
  const s = clip(b.s, 40), voter = clip(b.voter, 40), q = clip(b.q, 4), a = clip(b.a, 2)
  const poll = POLLS[s]
  if (!poll || !poll[q] || !poll[q].includes(a) || !/^[a-z0-9-]{8,40}$/i.test(voter)) return json({ error: 'Invalid vote.' }, 422)
  if (!dbReady()) return json({ error: 'Polls are not connected yet.' }, 503)
  try {
    const sql = await ready()
    const hash = ipHash(req)
    // A whole room can share one office address, so the limit is generous: it only stops scripted floods.
    const [{ n }] = await sql`select count(*)::int as n from poll_votes where ip_hash = ${hash} and at > now() - interval '10 minutes'`
    if (n >= 600) return json({ error: 'Too many votes from this network. Please try again shortly.' }, 429)
    await sql`insert into poll_votes (session, voter, q, a, ip_hash) values (${s}, ${voter}, ${q}, ${a}, ${hash})
      on conflict (session, voter, q) do update set a = excluded.a, at = now()`
    return json({ ok: true })
  } catch (e) {
    console.error('poll vote failed', e)
    return json({ error: 'Your vote did not go through. Please try again.' }, 500)
  }
}
