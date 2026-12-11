import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../../components/ui/PageHeader'
import Button from '../../components/ds/Button'
import { guide, mistakes, checklist, template, characterPrompts } from '../../data/growPortfolio'
import { copyText, useLocalState } from '../../hooks/useLocalState'
import { AnatomyDiagram, CharacterWheel, StoryArc } from './PortfolioVisuals'

const stages = [
  { id: 'who', name: 'Know yourself', line: 'Decide who the portfolio is for and what it says about you.', ids: ['character', 'brand', 'define', 'show'] },
  { id: 'shape', name: 'Shape each project', line: 'Give every project a clear anatomy, a story and visible decisions.', ids: ['anatomy', 'story', 'decisions'] },
  { id: 'prove', name: 'Prove and present', line: 'Show the impact, rehearse the telling and rewrite the weak lines.', ids: ['impact', 'presenting', 'rewrites'] },
  { id: 'ship', name: 'Check and ship', line: 'Catch common mistakes, review against a checklist and start from a template.', ids: ['mistakes', 'checklist', 'template'] },
]
const extraTitles: Record<string, { kicker: string; title: string }> = {
  mistakes: { kicker: 'Common mistakes', title: 'What to look for in your own work.' },
  checklist: { kicker: 'Self-review checklist', title: 'Before you share it.' },
  template: { kicker: 'Project template', title: 'A skeleton to start from.' },
}

export default function PortfolioPage() {
  const [checked, setChecked] = useLocalState<number[]>('grow.portfolio.checklist', [])
  const [copied, setCopied] = useState(false)
  const [sheet, setSheet] = useLocalState<Record<string, string>>('grow.portfolio.character', {})
  const [sheetCopied, setSheetCopied] = useState(false)
  const [stage, setStage] = useState(0)
  const [open, setOpen] = useState<string>('character')
  const sheetText = ['MY PORTFOLIO CHARACTER', '', ...characterPrompts.flatMap(q => [q.label.toUpperCase(), sheet[q.id] || '', ''])].join('\n')
  const tog = (i: number) => setChecked(c => (c.includes(i) ? c.filter(x => x !== i) : [...c, i]))
  const go = (i: number) => { setStage(i); setOpen(stages[i].ids[0]); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const st = stages[stage]
  const items = st.ids.map(id => {
    const g = guide.find(x => x.id === id)
    const ex = extraTitles[id]
    return { id, kicker: g ? `${g.n} · ${g.kicker}` : ex.kicker, title: g ? g.title : ex.title, g }
  })
  const stepNo = (id: string) => stages.flatMap(x => x.ids).indexOf(id) + 1

  const renderBody = (id: string, g?: (typeof guide)[number]) => {
    if (g) return (
      <>
                <p className="text-body-lg text-ink-2 max-w-measure-xl">{g.lead}</p>
                {g.id === 'character' && <CharacterWheel />}
                {g.id === 'story' && <StoryArc />}
                {g.points && g.id === 'anatomy' && <AnatomyDiagram points={g.points} />}
                {g.points && g.id !== 'anatomy' && (
                  <dl className="mt-10 grid sm:grid-cols-2 gap-x-10 gap-y-8">
                    {g.points.map(p => <div key={p.t}><dt className="text-title text-ink" style={{ fontWeight: 400 }}>{p.t}</dt><dd className="text-body text-ink-2 mt-2">{p.d}</dd></div>)}
                  </dl>
                )}
                {g.worksheet && (
                  <div className="mt-10 card !p-6 md:!p-8">
                    <div className="flex flex-col gap-7">
                      {characterPrompts.map(q => (
                        <label key={q.id} className="block">
                          <span className="text-title text-ink" style={{ fontWeight: 400 }}>{q.label}</span>
                          <span className="block text-body-sm text-ink-3 mt-1">{q.hint}</span>
                          <textarea rows={3} value={sheet[q.id] || ''} onChange={e => setSheet(v => ({ ...v, [q.id]: e.target.value }))}
                            className="mt-3 w-full rounded-2 border border-[color:var(--line-1)] bg-surface-0 p-3 text-body text-ink focus:outline-none focus:border-[color:var(--signal-ink)]" />
                        </label>
                      ))}
                    </div>
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <Button variant="secondary" onClick={async () => { setSheetCopied(await copyText(sheetText)); setTimeout(() => setSheetCopied(false), 1800) }}>{sheetCopied ? 'Copied' : 'Copy my character sheet'}</Button>
                      <span className="text-label text-ink-3">Saved in this browser only.</span>
                    </div>
                  </div>
                )}
                {g.example && (
                  <figure className="card !p-7 md:!p-8 mt-10">
                    <p className="text-overline text-ink-3">{g.example.label}</p>
                    <blockquote className="text-heading text-ink mt-4" style={{ fontWeight: 300 }}>&ldquo;{g.example.quote}&rdquo;</blockquote>
                    <figcaption className="text-body-sm text-ink-3 mt-4 max-w-measure-xl">{g.example.note}</figcaption>
                    {g.example.to && <p className="mt-5"><Link to={g.example.to} className="text-label text-ink-2 hover:text-ink underline underline-offset-4">Read the case study &rarr;</Link></p>}
                  </figure>
                )}
                {g.pairs && (
                  <ul className="mt-10 flex flex-col gap-6">
                    {g.pairs.map(p => (
                      <li key={p.weak} className="grid md:grid-cols-2 gap-px bg-[color:var(--line-1)] border border-[color:var(--line-1)] rounded-3 overflow-hidden">
                        <div className="bg-surface-0 p-6"><p className="text-label text-ink-3">Weaker</p><p className="text-body text-ink-3 mt-3 line-through decoration-[color:var(--line-2)]">{p.weak}</p></div>
                        <div className="bg-surface-1 p-6"><p className="text-label text-signal-ink">Stronger</p><p className="text-body text-ink mt-3">{p.strong}</p><p className="text-body-sm text-ink-3 mt-3">{p.why}</p></div>
                      </li>
                    ))}
                  </ul>
                )}
      </>
    )
    if (id === 'mistakes') return (
      <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-4">
        {mistakes.map(m => <li key={m} className="flex gap-3 text-body text-ink-2"><span aria-hidden className="text-ink-3">-</span>{m}</li>)}
      </ul>
    )
    if (id === 'checklist') return (
      <>
        <p className="text-body text-ink-2">{checked.length} of {checklist.length} checked. Saved in this browser.</p>
        <ul className="mt-6 flex flex-col">
          {checklist.map((c, i) => (
            <li key={c} className="hairline-top last:border-b last:border-[color:var(--line-1)]">
              <label className="flex items-start gap-4 py-4 cursor-pointer">
                <input type="checkbox" className="mt-1.5 h-4 w-4 accent-[color:var(--signal)]" checked={checked.includes(i)} onChange={() => tog(i)} />
                <span className={`text-body ${checked.includes(i) ? 'text-ink-3' : 'text-ink-2'}`}>{c}</span>
              </label>
            </li>
          ))}
        </ul>
      </>
    )
    return (
      <>
        <pre className="card !p-6 text-body-sm text-ink-2 whitespace-pre-wrap overflow-x-auto" style={{ fontFamily: 'var(--font-mono, ui-monospace, monospace)' }}>{template}</pre>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="secondary" onClick={async () => { setCopied(await copyText(template)); setTimeout(() => setCopied(false), 1800) }}>{copied ? 'Copied' : 'Copy the template'}</Button>
          <Button to="/mentoring" variant="secondary" arrow>Book a portfolio review</Button>
        </div>
      </>
    )
  }

  return (
    <>
      <PageHeader mark="portfolio" label="Grow · Fix Your Portfolio" title="Give your portfolio a character." subtitle="Four stages, one at a time. Define its character, shape each project, prove the impact, then check it and ship. Open a step to work on it."
        breadcrumb={[{ label: 'Grow', to: '/resources/grow' }, { label: 'Fix Your Portfolio' }]} />

      <section className="hairline-top">
        <div className="container-site py-8">
          <ol className="grid grid-cols-2 md:grid-cols-4 gap-3" aria-label="Stages">
            {stages.map((x, i) => (
              <li key={x.id}>
                <button type="button" onClick={() => go(i)} aria-current={i === stage ? 'step' : undefined}
                  className={`w-full text-left rounded-3 border p-4 transition-colors duration-base ${i === stage ? 'border-[color:var(--signal-ink)] bg-surface-1' : 'border-[color:var(--line-1)] hover:bg-surface-1'}`}>
                  <span className="text-label text-ink-3">Stage {i + 1} of {stages.length}</span>
                  <span className={`block text-title mt-1 ${i === stage ? 'text-ink' : 'text-ink-2'}`}>{x.name}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="hairline-top">
        <div className="container-site py-12 md:py-16">
          <p className="text-overline text-ink-3">STAGE {stage + 1} · {st.ids.length} STEPS</p>
          <h2 className="text-display-l text-ink mt-4" style={{ fontSize: 'var(--fs-h2)' }}>{st.name}</h2>
          <p className="text-body-lg text-ink-2 mt-4 max-w-measure-xl">{st.line}</p>

          <ul className="mt-10">
            {items.map(it => {
              const isOpen = open === it.id
              return (
                <li key={it.id} id={it.id} className="hairline-top last:border-b last:border-[color:var(--line-1)] scroll-mt-24">
                  <h3>
                    <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? '' : it.id)} className="w-full flex items-center justify-between gap-6 py-6 text-left">
                      <span>
                        <span className="block text-label text-ink-3">Step {String(stepNo(it.id)).padStart(2, '0')} · {it.kicker}</span>
                        <span className="block text-heading text-ink mt-2">{it.title}</span>
                      </span>
                      <span aria-hidden className={`text-ink-3 text-title transition-transform duration-base ${isOpen ? 'rotate-45' : ''}`}>+</span>
                    </button>
                  </h3>
                  {isOpen && <div className="pb-12">{renderBody(it.id, it.g)}</div>}
                </li>
              )
            })}
          </ul>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            {stage > 0 ? <Button variant="secondary" onClick={() => go(stage - 1)}>Back: {stages[stage - 1].name}</Button> : <span />}
            {stage < stages.length - 1 ? <Button variant="primary" arrow onClick={() => go(stage + 1)}>Next stage: {stages[stage + 1].name}</Button> : <Button to="/mentoring" variant="primary" arrow>Book a portfolio review</Button>}
          </div>
        </div>
      </section>
    </>
  )
}
