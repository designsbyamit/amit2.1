import PageHeader from '../components/ui/PageHeader'
import { hubById, SECTION_MARKS } from '../data/resourceHub'
import { shelves, type StackItem } from '../data/aiStack'
import { copyText } from '../hooks/useLocalState'
import { useState } from 'react'
import Tabs from '../components/ds/Tabs'

function Row({ it }: { it: StackItem }) {
  const [copied, setCopied] = useState(false)
  return (
    <li className="hairline-top py-6 grid md:grid-cols-[1fr_2fr] gap-x-10 gap-y-2">
      <div>
        <p className="text-title text-ink">
          {it.href ? <a href={it.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 decoration-[color:var(--line-1)] hover:decoration-current">{it.name}<span className="sr-only"> (opens in a new tab)</span></a> : it.name}
        </p>
        {it.by && <p className="text-body-sm text-ink-3 mt-1">{it.by}</p>}
        {it.mine && <p className="tag mt-3 inline-flex">Used on this site</p>}
      </div>
      <div>
        <p className="text-body text-ink-2 max-w-measure-xl">{it.note}</p>
        {it.command && (
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <code className="text-body-sm text-ink-2 break-all">{it.command}</code>
            <button type="button" className="text-label text-ink underline underline-offset-4" onClick={async () => { setCopied(await copyText(it.command!)); setTimeout(() => setCopied(false), 1600) }}>{copied ? 'Copied' : 'Copy'}</button>
          </div>
        )}
      </div>
    </li>
  )
}

/** Resources · AI Stack: six shelves, one tab each, so the page stays short. */
export default function AIStackPage() {
  const s = hubById['ai-stack']
  const fromHash = () => { const h = window.location.hash.slice(1); return shelves.some(x => x.id === h) ? h : shelves[0].id }
  const [active, setActive] = useState(fromHash)
  const pick = (id: string) => { setActive(id); window.history.replaceState(null, '', `#${id}`) }
  const sh = shelves.find(x => x.id === active) ?? shelves[0]
  return (
    <>
      <PageHeader label={`Resources · ${s.name}`} title={s.title} subtitle={s.subtitle} mark={SECTION_MARKS[s.id]} />
      <section className="section-y hairline-top">
        <div className="container-site">
          <Tabs label="AI Stack shelves" tabs={shelves.map(x => ({ id: x.id, label: x.title }))} value={active} onChange={pick}>
            <h2 className="text-display-l text-ink">{sh.title}</h2>
            <p className="text-body-lg text-ink-2 mt-4 max-w-measure-xl">{sh.line}</p>
            <div className="mt-10">
              {sh.stages ? sh.stages.map(st => (
                <div key={st.stage} className="mb-10 last:mb-0">
                  <p className="text-overline text-ink-3 mb-2">{st.stage}</p>
                  <ul>{st.items.map(it => <Row key={it.name} it={it} />)}</ul>
                </div>
              )) : <ul>{sh.items.map(it => <Row key={it.name} it={it} />)}</ul>}
            </div>
          </Tabs>
        </div>
      </section>
    </>
  )
}
