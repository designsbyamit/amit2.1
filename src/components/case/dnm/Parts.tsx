import { useState, type ReactNode } from 'react'

/* Network Management (dNetWorX): visual blocks for the deep dive.
   Everything is redrawn from Amit's curated case file, without the client's name or marks. */

const line1 = { borderColor: 'var(--line-1)' }
const line2 = { borderColor: 'var(--line-2)' }
const B = import.meta.env.BASE_URL

/** A quiet button that opens more detail in place. Progressive disclosure for the whole page. */
export function More({ open, close = 'Show less', children, id }: { open: string; close?: string; children: ReactNode; id: string }) {
  const [on, setOn] = useState(false)
  return (
    <div className="mt-s40">
      <button type="button" className="btn btn-secondary max-w-full whitespace-normal text-left" style={{ height: "auto", minHeight: "var(--space-40)" }} aria-expanded={on} aria-controls={id} onClick={() => setOn(v => !v)}>{on ? close : open}</button>
      <div id={id} className="mt-s40" hidden={!on}>{children}</div>
    </div>
  )
}

/** Two sides of one problem: what the business felt and what customers felt. */
export function TwoSides({ left, right }: { left: { t: string; items: string[] }; right: { t: string; items: string[] } }) {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      {[left, right].map((s, i) => (
        <div key={s.t} className={`rounded-3 border p-6 md:p-8 ${i === 0 ? 'bg-surface-1' : 'bg-surface-0'}`} style={line1}>
          <p className="text-title text-white">{s.t}</p>
          <ul className="list-none p-0 m-0 mt-5 flex flex-col">
            {s.items.map(x => <li key={x} className="text-body text-ink-2 py-3 hairline-top">{x}</li>)}
          </ul>
        </div>
      ))}
    </div>
  )
}

/** How research was gathered: three streams, each with what it covered. */
export function Streams({ items }: { items: { t: string; d: string[] }[] }) {
  return (
    <div className="grid md:grid-cols-3 gap-4">
      {items.map(s => (
        <div key={s.t} className="rounded-3 border p-6 bg-surface-1" style={line1}>
          <p className="text-title text-white">{s.t}</p>
          <ul className="list-none p-0 m-0 mt-4 flex flex-col gap-2">
            {s.d.map(x => <li key={x} className="text-body-sm text-ink-2">{x}</li>)}
          </ul>
        </div>
      ))}
    </div>
  )
}

/** The persona, in one card: who Tim is, what he needs, what hurts. */
export function Persona({ name, line, needs, pains }: { name: string; line: string; needs: string[]; pains: string[] }) {
  return (
    <div className="rounded-3 border bg-surface-1 grid md:grid-cols-[1fr_1.4fr]" style={line1}>
      <div className="p-6 md:p-8 border-b md:border-b-0 md:border-r" style={line1}>
        <div className="w-16 h-16 rounded-full bg-surface-3 flex items-center justify-center text-title text-white" aria-hidden="true">T</div>
        <p className="text-title text-white mt-s20">{name}</p>
        <p className="text-body text-ink-2 mt-2">{line}</p>
      </div>
      <div className="p-6 md:p-8 grid sm:grid-cols-2 gap-6">
        <div><p className="text-label text-signal-ink">Needs</p><ul className="list-none p-0 m-0 mt-3 flex flex-col gap-2">{needs.map(x => <li key={x} className="text-body-sm text-ink-2">{x}</li>)}</ul></div>
        <div><p className="text-label text-ink-3">Pain points</p><ul className="list-none p-0 m-0 mt-3 flex flex-col gap-2">{pains.map(x => <li key={x} className="text-body-sm text-ink-2">{x}</li>)}</ul></div>
      </div>
    </div>
  )
}

/** Things users said, as short quotes. */
export function Voices({ items }: { items: { stage: string; q: string }[] }) {
  return (
    <ul className="list-none p-0 m-0 grid md:grid-cols-2 gap-x-10">
      {items.map(v => (
        <li key={v.q} className="hairline-top py-6">
          <p className="text-label text-ink-3">{v.stage}</p>
          <p className="text-body-lg text-white mt-2">“{v.q}”</p>
        </li>
      ))}
    </ul>
  )
}

/** The journey, one stage at a time: what Tim does, what goes wrong, what it opens up. */
export type Stage = { id: string; t: string; feel: string; does: string; pains: string[]; opps: string[] }
export function Journey({ stages }: { stages: Stage[] }) {
  const [cur, setCur] = useState(stages[1]?.id ?? stages[0].id)
  const s = stages.find(x => x.id === cur) ?? stages[0]
  return (
    <div>
      <div role="tablist" aria-label="Journey stages" className="flex gap-2 overflow-x-auto pb-2">
        {stages.map((x, i) => (
          <button key={x.id} role="tab" type="button" id={`jt-${x.id}`} aria-selected={cur === x.id} aria-controls="jp" onClick={() => setCur(x.id)}
            className={`shrink-0 rounded-full border px-s20 py-s10 text-body-sm transition-colors ${cur === x.id ? 'bg-white text-black' : 'text-ink-2 hover:text-white'}`} style={line2}>
            <span className={cur === x.id ? '' : 'text-ink-3'}>{i === 0 ? 'Start' : '→'}</span> {x.t}
          </button>
        ))}
      </div>
      <div id="jp" role="tabpanel" aria-labelledby={`jt-${s.id}`} className="mt-s40 grid lg:grid-cols-3 gap-4">
        <div className="rounded-3 border p-6 bg-surface-1" style={line1}>
          <p className="text-label text-ink-3">What Tim does</p>
          <p className="text-body text-ink-2 mt-3">{s.does}</p>
          <p className="text-body-lg text-white mt-6">“{s.feel}”</p>
        </div>
        <div className="rounded-3 border p-6" style={line1}>
          <p className="text-label text-ink-3">Where it breaks</p>
          <ul className="list-none p-0 m-0 mt-3 flex flex-col gap-2">{s.pains.map(x => <li key={x} className="text-body text-ink-2">{x}</li>)}</ul>
        </div>
        <div className="rounded-3 border p-6" style={line1}>
          <p className="text-label text-signal-ink">What it opens up</p>
          <ul className="list-none p-0 m-0 mt-3 flex flex-col gap-2">{s.opps.map(x => <li key={x} className="text-body text-white">{x}</li>)}</ul>
        </div>
      </div>
    </div>
  )
}

/** Impact against effort: what to do now, what to bet on later, what to drop. */
export function Matrix({ cells }: { cells: { t: string; note: string; items: string[]; tone: 'now' | 'later' | 'next' | 'drop' }[] }) {
  return (
    <figure className="m-0">
      <div className="grid grid-cols-[auto_1fr] gap-3">
        <p className="text-label text-ink-3 self-center" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>Impact ↑</p>
        <div className="grid sm:grid-cols-2 gap-3">
          {cells.map(c => (
            <div key={c.t} className={`rounded-3 border p-6 ${c.tone === 'now' ? 'bg-signal text-signal-on' : c.tone === 'drop' ? 'bg-surface-0' : 'bg-surface-1'}`} style={line1}>
              <div className="flex items-baseline justify-between gap-4">
                <p className={`text-title ${c.tone === 'now' ? '' : 'text-white'}`}>{c.t}</p>
                <p className={`text-label ${c.tone === 'now' ? 'opacity-70' : 'text-ink-3'}`}>{c.note}</p>
              </div>
              <ul className="list-none p-0 m-0 mt-4 flex flex-col gap-2">
                {c.items.map(x => <li key={x} className={`text-body-sm ${c.tone === 'now' ? '' : c.tone === 'drop' ? 'text-ink-3 line-through' : 'text-ink-2'}`}>{x}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="text-label text-ink-3 mt-3 text-right">Effort →</figcaption>
    </figure>
  )
}

/** The four themes the scope settled into, each with what it contains. */
export function Themes({ items }: { items: { t: string; d: string; parts: string[] }[] }) {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      {items.map(x => (
        <div key={x.t} className="rounded-3 border p-6 md:p-8 bg-surface-1" style={line1}>
          <p className="text-title text-white">{x.t}</p>
          <p className="text-body text-ink-2 mt-3">{x.d}</p>
          <ul className="list-none p-0 m-0 mt-5 flex flex-wrap gap-2">{x.parts.map(p => <li key={p} className="rounded-full border px-s20 py-s10 text-body-sm text-ink-2" style={line2}>{p}</li>)}</ul>
        </div>
      ))}
    </div>
  )
}

/** Five months on one line: phases as bars over ten half-month sprints. */
export function Timeline({ cols, rows }: { cols: string[]; rows: { phase: string; t: string; a: number; b: number; sprint?: boolean }[] }) {
  const n = cols.length
  return (
    <figure className="m-0 overflow-x-auto">
      <div style={{ minWidth: 'calc(var(--space-240) * 3)' }}>
        <div className="grid gap-px" style={{ gridTemplateColumns: `var(--space-160) repeat(${n}, minmax(0, 1fr))` }}>
          <span />
          {cols.map(c => <span key={c} className="text-label text-ink-3 pb-3">{c}</span>)}
        </div>
        {rows.map((r, i) => (
          <div key={r.t} className={`grid items-center py-2 ${i > 0 && rows[i - 1].phase !== r.phase ? 'hairline-top mt-2 pt-4' : ''}`} style={{ gridTemplateColumns: `var(--space-160) repeat(${n * 4}, minmax(0, 1fr))` }}>
            <span className="text-body-sm text-ink-2 pr-4">{r.t}</span>
            <span className={`h-2.5 rounded-full ${r.sprint ? 'bg-signal' : 'bg-white'}`} style={{ gridColumn: `${2 + Math.round(r.a * 4)} / ${2 + Math.round(r.b * 4)}`, opacity: r.sprint ? 1 : 0.55 }} />
          </div>
        ))}
      </div>
    </figure>
  )
}

/** A two-week design sprint, day by day. */
export function SprintDays({ parts }: { parts: { t: string; days: string }[] }) {
  return (
    <ol className="list-none p-0 m-0 grid grid-cols-2 md:grid-cols-4 gap-3">
      {parts.map(p => (
        <li key={p.t} className="rounded-3 border p-5" style={line1}>
          <p className="text-label text-ink-3">{p.days}</p>
          <p className="text-title text-white mt-2">{p.t}</p>
        </li>
      ))}
    </ol>
  )
}

/** Who was in the room, by discipline, without names. */
export function Team({ groups, note }: { groups: { t: string; n: number }[]; note: string }) {
  const total = groups.reduce((a, g) => a + g.n, 0)
  return (
    <div className="rounded-3 border p-6 md:p-8 bg-surface-1" style={line1}>
      <div className="flex flex-wrap gap-x-10 gap-y-6">
        {groups.map(g => (
          <div key={g.t}>
            <div className="flex gap-1" aria-hidden="true">{Array.from({ length: g.n }).map((_, i) => <span key={i} className={`w-2.5 h-2.5 rounded-full ${g.t === 'Design' ? 'bg-signal' : 'bg-white opacity-50'}`} />)}</div>
            <p className="text-title text-white mt-3">{g.n}</p>
            <p className="text-body-sm text-ink-2">{g.t}</p>
          </div>
        ))}
      </div>
      <p className="text-body-sm text-ink-3 mt-6 hairline-top pt-4">{total} people across two organisations. {note}</p>
    </div>
  )
}

/** The entry-point options, judged on the same three questions. The kept one is marked. */
export type Option = { t: string; works: string; not: string; kept?: boolean }
export function Options({ items }: { items: Option[] }) {
  const [open, setOpen] = useState<string | null>(null)
  return (
    <ul className="list-none p-0 m-0 flex flex-col">
      {items.map(o => {
        const on = open === o.t
        return (
          <li key={o.t} className="hairline-top">
            <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : o.t)} className="w-full text-left py-5 flex items-center gap-4">
              <span className={`shrink-0 text-label rounded-full px-s20 py-s10 ${o.kept ? 'bg-signal text-signal-on' : 'border text-ink-3'}`} style={o.kept ? undefined : line2}>{o.kept ? 'Kept' : 'Set aside'}</span>
              <span className={`text-title flex-1 ${o.kept ? 'text-white' : 'text-ink-2'}`}>{o.t}</span>
              <span className="text-ink-3 text-title" aria-hidden="true">{on ? '−' : '+'}</span>
            </button>
            {on && <div className="grid md:grid-cols-2 gap-6 pb-6 md:pl-28">
              <div><p className="text-label text-ink-3">What works</p><p className="text-body text-ink-2 mt-2">{o.works}</p></div>
              <div><p className="text-label text-ink-3">{o.kept ? 'Watch out for' : 'Why not'}</p><p className="text-body text-ink-2 mt-2">{o.not}</p></div>
            </div>}
          </li>
        )
      })}
    </ul>
  )
}

/** The space inside the portal: four areas, and the pages underneath. */
export function SpaceMap({ areas, tree }: { areas: { t: string; d: string }[]; tree: { t: string; kids?: string[] }[] }) {
  return (
    <div className="grid lg:grid-cols-[1.2fr_1fr] gap-6 items-start">
      <div className="rounded-3 border overflow-hidden" style={line2}>
        <div className="px-s30 py-s20 bg-surface-2 text-body-sm text-ink-2 flex justify-between"><span className="text-white">Portal header</span><span>Billing · Service · Orders · Product tools</span></div>
        <div className="grid grid-cols-2 gap-px bg-surface-3">
          {areas.map(a => (
            <div key={a.t} className="bg-surface-1 p-5" style={{ minHeight: 'var(--space-120)' }}>
              <p className="text-title text-white">{a.t}</p>
              <p className="text-body-sm text-ink-2 mt-2">{a.d}</p>
            </div>
          ))}
        </div>
      </div>
      <ul className="list-none p-0 m-0 flex flex-col gap-3" aria-label="Pages in the network space">
        {tree.map(n => (
          <li key={n.t} className="rounded-3 border p-4" style={line1}>
            <p className="text-body text-white">{n.t}</p>
            {n.kids && <ul className="list-none p-0 m-0 mt-2 flex flex-wrap gap-x-4 gap-y-1">{n.kids.map(k => <li key={k} className="text-body-sm text-ink-3">↳ {k}</li>)}</ul>}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Before and after, as one move per row, drawn rather than shown. */
export function Moves({ items }: { items: { t: string; before: string; after: string; draw: 'layout' | 'help' | 'status' }[] }) {
  return (
    <div className="flex flex-col gap-4">
      {items.map(m => (
        <div key={m.t} className="rounded-3 border grid md:grid-cols-[1fr_1fr] overflow-hidden" style={line1}>
          <div className="p-6 md:p-8 bg-surface-0">
            <p className="text-label text-ink-3">Before</p>
            <p className="text-body text-ink-2 mt-2">{m.before}</p>
            <Sketch kind={m.draw} after={false} />
          </div>
          <div className="p-6 md:p-8 bg-surface-1 border-t md:border-t-0 md:border-l" style={line1}>
            <p className="text-label text-signal-ink">After · {m.t}</p>
            <p className="text-body text-white mt-2">{m.after}</p>
            <Sketch kind={m.draw} after />
          </div>
        </div>
      ))}
    </div>
  )
}
function Sketch({ kind, after }: { kind: 'layout' | 'help' | 'status'; after: boolean }) {
  const bar = (w: string, strong = false) => <span className={`block h-2.5 rounded-full ${strong ? 'bg-white' : 'bg-surface-3'}`} style={{ width: w }} />
  if (kind === 'layout') return after ? (
    <div className="mt-6 grid grid-cols-[1fr_2fr] gap-2" aria-hidden="true">
      <div className="rounded-2 border p-3 flex flex-col gap-2" style={line2}>{bar('80%', true)}{bar('60%')}{bar('70%')}{bar('50%')}</div>
      <div className="rounded-2 border p-3 flex flex-col gap-2" style={line2}><div className="flex gap-2">{bar('30%', true)}{bar('20%')}{bar('20%')}</div><div className="grid grid-cols-3 gap-2 mt-1">{[0, 1, 2].map(i => <span key={i} className="h-10 rounded-1 bg-surface-3" />)}</div></div>
    </div>
  ) : (
    <div className="mt-6 rounded-2 border p-3 flex flex-col gap-2" style={line2} aria-hidden="true">{[0, 1, 2].map(i => <div key={i} className="grid grid-cols-5 gap-2">{[0, 1, 2, 3, 4].map(j => <span key={j} className="h-2.5 rounded-full bg-surface-3" />)}</div>)}</div>
  )
  if (kind === 'help') return after ? (
    <div className="mt-6 grid grid-cols-[2fr_1fr] gap-2" aria-hidden="true">
      <div className="rounded-2 border p-3 flex flex-col gap-2" style={line2}>{bar('60%')}{bar('80%')}{bar('40%')}</div>
      <div className="rounded-2 border p-3 flex flex-col gap-2 bg-surface-2" style={line2}>{bar('70%', true)}{bar('90%')}{bar('60%')}<span className="block h-5 rounded-full bg-signal mt-1" /></div>
    </div>
  ) : (
    <div className="mt-6 rounded-2 border p-3 grid grid-cols-3 gap-2" style={line2} aria-hidden="true">{Array.from({ length: 9 }).map((_, i) => <span key={i} className="h-2.5 rounded-full bg-surface-3" />)}</div>
  )
  return after ? (
    <ol className="mt-6 list-none p-0 m-0 flex flex-col gap-2" aria-hidden="true">
      {['Check interface', 'Check statistics', 'Check connectivity'].map((s, i) => (
        <li key={s} className="flex items-center gap-3 text-body-sm"><span className={`w-5 h-5 rounded-full flex items-center justify-center text-label ${i < 2 ? 'bg-signal text-signal-on' : 'border text-ink-3'}`} style={i < 2 ? undefined : line2}>{i < 2 ? '✓' : ''}</span><span className={i < 2 ? 'text-white' : 'text-ink-3'}>{s}</span></li>
      ))}
    </ol>
  ) : (
    <div className="mt-6 rounded-2 border p-3 font-mono text-label text-ink-3 leading-relaxed" style={line2} aria-hidden="true">
      check_interface: response 0x1f… ok<br />vpn_assoc: VPN-0451 pending…<br />logical_if: 0/1/2.100 retry…
    </div>
  )
}

/** The live prototype in a browser frame. Desktop gets it inline; small screens get a link. */
export function Proto({ path, title }: { path: string; title: string }) {
  return (
    <figure className="m-0">
      <div className="hidden md:block rounded-3 border overflow-hidden bg-white" style={line2}>
        <div className="flex items-center gap-2 px-s20 py-s10 bg-surface-2" aria-hidden="true">{[0, 1, 2].map(i => <span key={i} className="w-2.5 h-2.5 rounded-full bg-surface-3" />)}</div>
        <iframe src={`${B}${path}`} title={title} loading="lazy" className="block w-full border-0" style={{ aspectRatio: '16 / 10' }} />
      </div>
      <a className="md:hidden btn btn-primary" href={`${B}${path}`} target="_blank" rel="noreferrer">Open the prototype</a>
      <figcaption className="text-body-sm text-ink-3 mt-3">Live prototype with fictional data. Activate a pending circuit, or modify a circuit’s bandwidth.</figcaption>
    </figure>
  )
}

/** The four use cases, each opening the live prototype at its own starting point. */
export type UseCase = { id: string; t: string; why: string; steps: string[]; path: string; open: string }
export function UseCases({ items }: { items: UseCase[] }) {
  const [cur, setCur] = useState(items[0].id)
  const u = items.find(x => x.id === cur) ?? items[0]
  return (
    <div>
      <div role="tablist" aria-label="Use cases" className="flex gap-2 overflow-x-auto pb-2">
        {items.map(x => (
          <button key={x.id} role="tab" type="button" aria-selected={cur === x.id} aria-controls="uc-panel" onClick={() => setCur(x.id)}
            className={`shrink-0 rounded-full border px-s20 py-s10 text-body-sm transition-colors ${cur === x.id ? 'bg-white text-black' : 'text-ink-2 hover:text-white'}`} style={line2}>{x.t}</button>
        ))}
      </div>
      <div id="uc-panel" role="tabpanel" className="mt-s40 grid lg:grid-cols-[1fr_2.2fr] gap-8 items-start">
        <div>
          <p className="text-body text-ink-2">{u.why}</p>
          <ol className="list-none p-0 m-0 mt-s30 flex flex-col">
            {u.steps.map(s => <li key={s} className="hairline-top py-3 text-body-sm text-ink-2">{s}</li>)}
          </ol>
          <a className="btn btn-secondary mt-s30 max-w-full whitespace-normal text-left" style={{ height: "auto", minHeight: "var(--space-40)" }} href={`${B}${u.path}`} target="_blank" rel="noreferrer">{u.open}</a>
        </div>
        <div className="hidden md:block rounded-3 border overflow-hidden bg-white" style={line2}>
          <div className="flex items-center gap-2 px-s20 py-s10 bg-surface-2" aria-hidden="true">{[0, 1, 2].map(i => <span key={i} className="w-2.5 h-2.5 rounded-full bg-surface-3" />)}</div>
          <iframe key={u.id} src={`${B}${u.path}`} title={`Prototype: ${u.t}`} loading="lazy" className="block w-full border-0" style={{ aspectRatio: '16 / 10' }} />
        </div>
      </div>
    </div>
  )
}

/** Task load scores as four bars on a one to five scale. */
export function TLX({ rows }: { rows: { t: string; v: number; best: 'low' | 'high' }[] }) {
  return (
    <div className="flex flex-col gap-4">
      {rows.map(r => (
        <div key={r.t} className="grid grid-cols-[1fr_auto] md:grid-cols-[1fr_2fr_auto] items-center gap-x-4 gap-y-2">
          <span className="text-body text-white">{r.t}<span className="text-body-sm text-ink-3 block">{r.best === 'low' ? 'Lower is better' : 'Higher is better'}</span></span>
          <span className="order-3 md:order-none col-span-2 md:col-span-1 h-2.5 rounded-full bg-surface-3 overflow-hidden"><span className={`block h-full ${r.best === 'high' ? 'bg-signal' : 'bg-white'}`} style={{ width: `${(r.v / 5) * 100}%` }} /></span>
          <span className="text-title text-white tabular-nums">{r.v}<span className="text-body-sm text-ink-3">/5</span></span>
        </div>
      ))}
    </div>
  )
}

/** A short list where each row can open to show more. */
export function Expandable({ items }: { items: { t: string; kicker?: string; body: ReactNode }[] }) {
  const [open, setOpen] = useState<string | null>(null)
  return (
    <ul className="list-none p-0 m-0 flex flex-col">
      {items.map(x => {
        const on = open === x.t
        return (
          <li key={x.t} className="hairline-top">
            <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : x.t)} className="w-full text-left py-5 flex items-center gap-4">
              {x.kicker && <span className="shrink-0 text-label text-ink-3 w-28">{x.kicker}</span>}
              <span className="text-title flex-1 text-white">{x.t}</span>
              <span className="text-ink-3 text-title" aria-hidden="true">{on ? '−' : '+'}</span>
            </button>
            {on && <div className="pb-6 md:pl-32 text-body text-ink-2">{x.body}</div>}
          </li>
        )
      })}
    </ul>
  )
}

/** Diverge, converge, then a loop of ideate, validate and refine before testing and release. */
export function Approach({ steps }: { steps: { t: string; d: string; loop?: boolean }[] }) {
  return (
    <ol className="list-none p-0 m-0 grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
      {steps.map(s => (
        <li key={s.t} className={`rounded-3 border p-5 ${s.loop ? 'bg-signal text-signal-on' : 'bg-surface-1'}`} style={s.loop ? undefined : line1}>
          <p className={`text-title ${s.loop ? '' : 'text-white'}`}>{s.t}</p>
          <p className={`text-body-sm mt-2 ${s.loop ? 'opacity-80' : 'text-ink-2'}`}>{s.d}</p>
        </li>
      ))}
    </ol>
  )
}
