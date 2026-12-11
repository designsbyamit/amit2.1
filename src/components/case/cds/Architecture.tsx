/** The reference architecture: six stages of one logical flow, the two ways to integrate it, and the six contracts that pass between stages. */
const frame = { borderColor: 'var(--line-1)' }

const NODES: { step: string; t: string; d: string; kind?: 'eom' | 'ixo' }[] = [
  { step: 'Application input', t: 'Intent and context', d: 'User request, identity, task, domain, data, state and permissions.' },
  { step: 'EOM · Diagnose', t: 'Plan and validate', d: 'Frame the outcome, form hypotheses, plan evidence checks, inspect, revise and validate.', kind: 'eom' },
  { step: 'IXO · Orchestrate', t: 'Experience direction', d: 'Select the experience strategy, capabilities, tools, sequence and human checkpoints.', kind: 'ixo' },
  { step: 'Design capability', t: 'CDS connector', d: 'Query the chosen design system for semantics, patterns, constraints and composition contracts.' },
  { step: 'Execution', t: 'Tools and agents', d: 'Retrieve evidence, call business APIs, run approved actions and fetch authoritative state.' },
  { step: 'Realisation', t: 'Spec and renderer', d: 'Validate the experience spec, render UI or multimodal output, observe use and evaluate the outcome.' },
]

const FORMS: { n: string; t: string; d: string; flow: string[] }[] = [
  { n: '01', t: 'Orchestration middleware or service', d: 'Best when several products, agents or model providers need the same EOM and IXO capability. Expose stable APIs and structured contracts.', flow: ['AI application', 'Context adapter', 'EOM API or workflow', 'IXO planner', 'Tool and CDS adapters', 'Experience specification', 'Validator and renderer'] },
  { n: '02', t: 'Agent workflow or toolset', d: 'Best when the host agent framework supports tools, state and multi-step workflows. EOM and IXO become callable capabilities inside the existing orchestration.', flow: ['Agent receives intent', 'Call diagnose(context)', 'Iterate: plan, inspect, validate', 'Call orchestrate(diagnosis)', 'Retrieve CDS contracts', 'Generate and validate spec'] },
]

const CONTRACTS: [string, string][] = [
  ['Input: Context Package', 'Intent, actor, task, domain, state, evidence references, permissions'],
  ['Output: EOM Diagnosis', 'Outcome, hypotheses, evidence gaps, plan, confidence, unresolved questions'],
  ['Output: IXO Plan', 'Experience strategy, capabilities, sequence, human checkpoints, action boundaries'],
  ['Input: CDS Query', 'Intent and experience needs mapped to design semantics and valid patterns'],
  ['Output: Experience Spec', 'Information model, composition tree, interactions, data bindings, states'],
  ['Output: Evaluation Record', 'Checks, failures, task evidence, outcome signals, learning recommendations'],
]

export function Layer() {
  return (
    <figure className="m-0" aria-label="Reference architecture, logical view">
      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 list-none p-0 m-0">
        {NODES.map((n, i) => {
          const eom = n.kind === 'eom', ixo = n.kind === 'ixo'
          const tone = eom ? 'bg-signal text-signal-on' : ixo ? 'bg-white text-black' : 'bg-surface-2 text-white'
          const sub = eom || ixo ? 'opacity-80' : 'text-ink-2'
          return (
            <li key={n.t} className={`rounded-3 border p-4 flex flex-col gap-2 ${tone}`} style={{ borderColor: eom || ixo ? 'transparent' : 'var(--line-1)' }}>
              <span className={`text-label ${eom || ixo ? 'opacity-70' : 'text-ink-3'}`}>{String(i + 1).padStart(2, '0')} · {n.step}</span>
              <span className="text-body font-medium">{n.t}</span>
              <span className={`text-body-sm ${sub}`}>{n.d}</span>
            </li>
          )
        })}
      </ol>
      <figcaption className="mt-3 rounded-3 border border-dashed p-4 text-body-sm text-ink-2" style={{ borderColor: 'var(--line-2)' }}>
        <span className="text-white">Cross-cutting controls.</span> Identity and access, policy and risk, provenance, observability, human approval, evaluation and audit trail. They apply across the whole flow and reach beyond the final rendering step.
      </figcaption>
    </figure>
  )
}

export function Integration() {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      {FORMS.map(f => (
        <article key={f.n} className="card">
          <p className="text-label text-ink-3">Integration form {f.n}</p>
          <h3 className="text-heading text-white mt-s20">{f.t}</h3>
          <p className="text-body text-ink-2 mt-s20">{f.d}</p>
          <ol className="list-none p-4 mt-s30 mb-0 rounded-2 bg-surface-2 flex flex-col gap-1 text-body-sm text-ink-2 font-mono">
            {f.flow.map((s, i) => <li key={s}><span aria-hidden className="text-ink-3">{i === 0 ? '' : '→ '}</span>{s}</li>)}
          </ol>
        </article>
      ))}
    </div>
  )
}

export function Contracts() {
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 list-none p-0 m-0">
      {CONTRACTS.map(([t, d]) => (
        <li key={t} className="rounded-3 border p-4 bg-surface-2" style={frame}>
          <p className="text-body text-white">{t}</p>
          <p className="text-body-sm text-ink-2 mt-1">{d}</p>
        </li>
      ))}
    </ul>
  )
}
