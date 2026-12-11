/** Same request, two approaches, side by side. Illustrative: the data is synthetic and says so. */
const KPIS: [string, string][] = [['Attrition', '18.4%'], ['Headcount', '8,420'], ['Exits YTD', '612']]
const BARS = [38, 52, 47, 65, 58, 83, 91]
const MONTHS = ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Dec']
const LIST = ['Attrition by department', 'Attrition by tenure', 'Exit reasons']
const HYP: { t: string; s: string; c: string }[] = [
  { t: 'Early-tenure attrition is concentrated in two teams', s: 'Observed pattern · cohort comparison', c: 'Strong signal' },
  { t: 'Recent manager changes overlap with exits', s: 'Association to inspect · not causal proof', c: 'Test next' },
  { t: 'Exit reasons differ by role family', s: 'Needs qualitative evidence', c: 'Investigate' },
]
const STEPS = ['Compare cohorts', 'Inspect evidence', 'Test hypothesis', 'Choose intervention']
const frame = { borderColor: 'var(--line-1)' }

export default function Experiment() {
  return (
    <div className="rounded-3 border overflow-hidden bg-surface-1" style={{ borderColor: 'var(--line-2)' }}>
      <div className="p-6 flex flex-wrap gap-6 items-center justify-between border-b" style={frame}>
        <div>
          <p className="text-label text-ink-3">The shared user request</p>
          <blockquote className="quote m-0 mt-s20 max-w-3xl">“Help me understand why employee attrition is rising and what we should do about it.”</blockquote>
        </div>
        <ul className="flex flex-wrap gap-2 list-none p-0 m-0">
          {['Same model', 'Same data', 'Same permissions', 'Same design system'].map(t => <li key={t} className="tag">{t}</li>)}
        </ul>
      </div>

      <div className="grid md:grid-cols-2">
        <article className="p-6 md:border-r border-b md:border-b-0" style={frame}>
          <div className="flex items-center justify-between gap-3">
            <span className="text-label text-ink-3">A · Direct composition</span>
            <span className="text-caption text-ink-3">Without EOM</span>
          </div>
          <h3 className="text-heading text-white mt-s30">Show me the attrition dashboard.</h3>
          <p className="text-body text-ink-2 mt-s20">The model reads “understand attrition” as a request for workforce analytics and picks familiar reporting components.</p>
          <div className="mt-s40 rounded-2 border p-4 bg-surface-0" style={frame} aria-label="Illustrative dashboard">
            <div className="grid grid-cols-3 gap-2">
              {KPIS.map(([k, v]) => <div key={k} className="rounded-1 p-3 bg-surface-2"><p className="text-caption text-ink-3">{k}</p><p className="text-title text-white">{v}</p></div>)}
            </div>
            <div className="flex items-end gap-2 mt-4 px-2 border-b" style={{ ...frame, height: 'var(--viz-bars-h)' }} aria-hidden>
              {BARS.map((h, i) => <i key={i} className="flex-1 rounded-1" style={{ height: `${h}%`, background: `rgb(var(--ink-rgb) / ${i % 2 ? 0.34 : 0.18})` }} />)}
            </div>
            <div className="flex justify-between mt-2 text-caption text-ink-3">{MONTHS.map(m => <span key={m}>{m}</span>)}</div>
            <ul className="list-none p-0 mt-3 mb-0">
              {LIST.map(l => <li key={l} className="flex justify-between py-2 border-t text-body-sm text-ink-2" style={frame}><span>{l}</span><span className="text-white">View breakdown</span></li>)}
            </ul>
          </div>
          <p className="text-body text-ink-2 mt-s40"><span className="text-white">What it delivers.</span> Visibility into the available metrics. The user has to find which segments, correlations and explanations matter.</p>
        </article>

        <article className="p-6">
          <div className="flex items-center justify-between gap-3">
            <span className="text-label text-signal-ink">B · Diagnose, plan, validate</span>
            <span className="text-caption text-ink-3">With EOM and IXO</span>
          </div>
          <h3 className="text-heading text-white mt-s30">Find the drivers. Decide where to intervene.</h3>
          <p className="text-body text-ink-2 mt-s20">EOM names the decision to support, tests candidate explanations against evidence, and directs IXO to compose an investigation in place of a generic report.</p>
          <div className="mt-s40 rounded-2 border p-4 bg-surface-0" style={{ borderColor: 'var(--line-2)' }} aria-label="Illustrative diagnostic view">
            <div className="rounded-1 p-4 bg-surface-3">
              <p className="text-caption text-ink-3">Experience objective</p>
              <p className="text-body text-white mt-1">Identify the strongest attrition signals and determine what needs investigation first.</p>
            </div>
            <p className="text-label text-ink-3 mt-4 mb-2">Illustrative evidence-ranked hypotheses</p>
            <ol className="list-none p-0 m-0 flex flex-col gap-2">
              {HYP.map((h, i) => (
                <li key={h.t} className="grid gap-3 items-center rounded-2 border p-3" style={{ ...frame, gridTemplateColumns: 'auto 1fr auto' }}>
                  <span className="grid place-items-center rounded-full bg-surface-3 text-caption text-white" style={{ width: 'var(--space-20)', height: 'var(--space-20)' }}>{i + 1}</span>
                  <span><span className="block text-body-sm text-white">{h.t}</span><span className="block text-caption text-ink-3">{h.s}</span></span>
                  <span className="text-caption text-signal-ink">{h.c}</span>
                </li>
              ))}
            </ol>
            <div className="mt-3 rounded-2 p-3 bg-surface-2">
              <p className="text-body-sm text-white">Recommended next investigation</p>
              <p className="text-body-sm text-ink-2 mt-1">Compare early-tenure exits in the two teams against manager-change dates, role family and exit-interview themes. Keep causal claims unconfirmed until tested.</p>
            </div>
            <ol className="list-none p-0 mt-3 mb-0 flex flex-wrap gap-2">{STEPS.map(s => <li key={s} className="tag">{s}</li>)}</ol>
          </div>
          <p className="text-body text-ink-2 mt-s40"><span className="text-white">What it delivers.</span> A guided diagnostic journey from a broad concern to a prioritised investigation and an evidence-based decision.</p>
        </article>
      </div>

      <div className="grid md:grid-cols-2 gap-6 p-6 border-t bg-surface-0" style={frame}>
        <p className="text-body text-ink-2"><span className="block text-white">Without EOM: information-first</span>The interface organises what data is available. The user supplies much of the diagnosis and decides where to look.</p>
        <p className="text-body text-ink-2"><span className="block text-white">With EOM: outcome-first</span>The system plans what to investigate, validates the evidence, revises its hypotheses and composes an experience around the next meaningful decision.</p>
      </div>
      <p className="text-caption text-ink-3 px-6 py-4 border-t" style={frame}>Illustrative scenario with synthetic evidence; the data is not real workforce data. “Strong signal” shows how evidence could be ranked and is not a validated statistical finding. A real experiment must hold the data and model constant and measure task outcomes as well as visual preference.</p>
    </div>
  )
}
