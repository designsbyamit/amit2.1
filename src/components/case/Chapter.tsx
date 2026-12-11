import { useState, type ReactNode } from 'react'
import Tabs from '../ds/Tabs'

/** Shared building blocks for the detailed case studies. Each case still composes its own page and its own chapters. */

export function Section({ id, children, raised = false, rail }: { id?: string; children: ReactNode; raised?: boolean; rail?: string }) {
  return (
    <section id={id} data-rail={rail} className={`section-y hairline-top ${raised ? 'bg-surface-1' : 'bg-surface-0'}`}>
      <div className="container-site">{children}</div>
    </section>
  )
}

/** A chapter opens with its number, a question or claim as the title, and one short introduction. */
export function Head({ n, title, intro, together, drove }: { n: number; title: string; intro?: string; together?: string; drove?: string }) {
  return (
    <header className="mb-14 md:mb-16">
      <p className="text-label text-signal-ink">Chapter {n}</p>
      <h2 className="text-display-l text-white mt-4 max-w-4xl">{title}</h2>
      {intro && <p className="text-body-lg text-ink-2 mt-6 max-w-measure-xl">{intro}</p>}
      {(together || drove) && (
        <dl className="grid sm:grid-cols-2 gap-x-10 gap-y-3 mt-8 max-w-4xl hairline-top pt-5">
          {together && <div><dt className="text-label text-ink-3">Together</dt><dd className="text-body text-ink-2 mt-1">{together}</dd></div>}
          {drove && <div><dt className="text-label text-signal-ink">I drove</dt><dd className="text-body text-white mt-1">{drove}</dd></div>}
        </dl>
      )}
    </header>
  )
}

/** One screen, framed on a white field so light interfaces read cleanly on the dark page. */
export function Fig({ src, alt, caption, ratio, className = '' }: { src: string; alt: string; caption?: string; ratio?: string; className?: string }) {
  return (
    <figure className={className}>
      <div className="rounded-3 overflow-hidden border bg-white" style={{ borderColor: 'var(--line-2)', aspectRatio: ratio }}>
        <img src={src} alt={alt} loading="lazy" decoding="async" className="ui-shot w-full h-full object-contain object-top block" />
      </div>
      {caption && <figcaption className="text-body text-ink-3 mt-3 max-w-measure-xl">{caption}</figcaption>}
    </figure>
  )
}

/** A set of screens behind tabs, each with a line about what it shows. */
export function ScreenTabs({ label, screens }: { label: string; screens: { id: string; label: string; src: string; alt: string; note: string; ratio?: string }[] }) {
  const [v, setV] = useState(screens[0].id)
  const cur = screens.find(s => s.id === v) ?? screens[0]
  return (
    <Tabs label={label} tabs={screens.map(s => ({ id: s.id, label: s.label }))} value={v} onChange={setV} variant="chip">
      <div className="grid lg:grid-cols-[1fr_20rem] gap-8 items-start">
        <Fig src={cur.src} alt={cur.alt} ratio={cur.ratio} />
        <p className="text-body-lg text-ink-2">{cur.note}</p>
      </div>
    </Tabs>
  )
}

/** Numbered items in columns, each a short title and one line. */
export function Numbered({ items, cols = 3 }: { items: { t: string; d: string }[]; cols?: 2 | 3 }) {
  return (
    <ol className={`grid gap-x-8 ${cols === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
      {items.map((p, i) => (
        <li key={p.t} className="hairline-top py-6">
          <p className="text-label text-ink-3">{String(i + 1).padStart(2, '0')}</p>
          <p className="v2-item text-white mt-2">{p.t}</p>
          <p className="text-body text-ink-2 mt-2">{p.d}</p>
        </li>
      ))}
    </ol>
  )
}

/** A definition list: a small label on the left, the sentence on the right. */
export function Defs({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="max-w-4xl">
      {rows.map(([k, v]) => (
        <div key={k} className="grid sm:grid-cols-[10rem_1fr] gap-2 sm:gap-8 py-4 hairline-top"><dt className="text-label text-ink-3 pt-1">{k}</dt><dd className="text-body text-ink-2">{v}</dd></div>
      ))}
    </dl>
  )
}

/** A table that scrolls sideways on small screens. */
export function Grid({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto" tabIndex={0} aria-label="Table, scrolls sideways on small screens">
      <table className="table min-w-scroll-m">
        <thead><tr>{head.map(h => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{rows.map(r => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={i === 0 ? 'text-white' : undefined}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  )
}

/** A steps strip: who acts at each step, with the human step marked. */
export function Strip({ steps }: { steps: { step: string; kind: string; human?: boolean }[] }) {
  return (
    <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {steps.map((s, i) => (
        <li key={s.step} className={`rounded-3 border p-5 ${s.human ? 'bg-surface-2' : 'bg-surface-0'}`} style={{ borderColor: s.human ? 'var(--line-2)' : 'var(--line-2)' }}>
          <p className="text-label text-ink-3">{String(i + 1).padStart(2, '0')}{s.human ? ' · People' : ''}</p>
          <p className="v2-item text-white mt-2">{s.step}</p>
          <p className="text-body text-ink-2 mt-1">{s.kind}</p>
        </li>
      ))}
    </ol>
  )
}

/** The line a chapter turns on, set large. One per chapter at most. */
export function PullQuote({ children }: { children: ReactNode }) {
  return <blockquote className="quote m-0 mt-s80 max-w-4xl hairline-top pt-s40">{children}</blockquote>
}

/** Short running paragraphs under a chapter head, read as narration. */
export function Narrative({ paras }: { paras: string[] }) {
  return (
    <div className="flex flex-col gap-5 max-w-measure-xl mb-14">
      {paras.map(p => <p key={p} className="text-body-lg text-ink-2">{p}</p>)}
    </div>
  )
}

/** A start and an end joined by a line: how long something took. */
export function TimeGap({ from, to }: { from: string; to: string }) {
  return (
    <div className="flex items-center gap-s30 mt-s80 max-w-4xl" role="img" aria-label={`${from}, then ${to}`}>
      <span className="text-label text-ink-3">{from}</span>
      <i aria-hidden className="hairline-top flex-1" />
      <span className="text-label text-white">{to}</span>
    </div>
  )
}

/** Moments where a person takes responsibility: who, what they do, one line each. */
export function Gates({ items }: { items: { who: string; t: string; d: string }[] }) {
  return (
    <ol className="grid md:grid-cols-3 gap-4 mb-14">
      {items.map((g, i) => (
        <li key={g.t} className="card">
          <p className="text-label text-signal-ink">Gate {String(i + 1).padStart(2, '0')} · {g.who}</p>
          <p className="text-heading text-white mt-s20">{g.t}</p>
          <p className="text-body text-ink-2 mt-s20">{g.d}</p>
        </li>
      ))}
    </ol>
  )
}

/** A short row of figures with a line each. */
export function Metrics({ items, cols = 3 }: { items: { v: string; l: string }[]; cols?: 3 | 4 }) {
  return (
    <dl className={`grid gap-4 ${cols === 4 ? 'md:grid-cols-4' : 'md:grid-cols-3'}`}>
      {items.map(m => (
        <div key={m.l} className="card">
          <dd className="text-white m-0" style={{ fontSize: 'var(--fs-stat)', fontWeight: 200, letterSpacing: 'var(--track-tighter)', lineHeight: 1 }}>{m.v}</dd>
          <dt className="text-body text-ink-2 mt-s30">{m.l}</dt>
        </div>
      ))}
    </dl>
  )
}

/** The ending of a story: the question it leaves, one paragraph, and where to go next. */
/** `differently` is Amit's own line on what he would change next time. It shows only once he has written it. */
export function Closing({ id, label, title, body, quote, cite, differently, children }: { id?: string; label: string; title: string; body: string; quote?: string; cite?: string; differently?: string; children?: ReactNode }) {
  return (
    <Section id={id} raised>
      <p className="text-label text-ink-3">{label}</p>
      <h2 className="text-display-l text-white mt-4 max-w-4xl">{title}</h2>
      <p className="text-body-lg text-ink-2 mt-6 max-w-measure-xl">{body}</p>
      {differently && (
        <div className="mt-s40 max-w-measure-xl hairline-top pt-s30">
          <h3 className="text-title text-ink">What I’d do differently</h3>
          <p className="text-body text-ink-2 mt-3">{differently}</p>
        </div>
      )}
      {quote && <blockquote className="quote m-0 mt-s80 max-w-4xl hairline-top pt-s40">{quote}{cite && <footer className="text-body-sm text-ink-3 mt-s30">{cite}</footer>}</blockquote>}
      {children && <div className="mt-s80 flex flex-wrap gap-s20">{children}</div>}
    </Section>
  )
}
