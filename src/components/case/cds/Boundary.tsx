/** Two systems that connect through contracts. Each has its own anatomy, and neither is absorbed into the other. */
const EI: [string, string][] = [
  ['Context grounding', 'Intent, actor, domain, business state, evidence and authority'],
  ['Outcome framing', 'Desired outcome, decision to support, success measures'],
  ['EOM diagnostic loop', 'Hypothesise, plan, inspect, validate, revise'],
  ['IXO orchestration', 'Experience strategy, capability selection, sequence and delegation'],
  ['Decision and action boundaries', 'Human checkpoints, permission, reversibility and approval'],
  ['Evaluation and learning', 'Intent fidelity, evidence quality, task outcome and feedback'],
]
const CDS: [string, string][] = [
  ['Foundations', 'Tokens, typography, colour, spacing, motion and primitives'],
  ['Semantic definitions', 'Purpose, meaning, capabilities, data and interaction contracts'],
  ['Components and patterns', 'Reusable building blocks, templates and experience patterns'],
  ['Relationships and grammar', 'Compatibility, hierarchy, dependencies and valid compositions'],
  ['Experience guidance', 'Heuristics, usage guidance, examples and design rationale'],
  ['Governance and contracts', 'Accessibility, brand, constraints, schemas and renderer mappings'],
]

function Stack({ label, title, intro, rows }: { label: string; title: string; intro: string; rows: [string, string][] }) {
  return (
    <article className="card">
      <p className="text-label text-ink-3">{label}</p>
      <h3 className="text-heading text-white mt-s20">{title}</h3>
      <p className="text-body text-ink-2 mt-s20">{intro}</p>
      <ol className="list-none p-0 mt-s40 mb-0">
        {rows.map(([t, d], i) => (
          <li key={t} className="grid gap-3 py-3 border-t" style={{ borderColor: 'var(--line-1)', gridTemplateColumns: 'var(--space-30) 1fr' }}>
            <span className="text-label text-signal-ink pt-1">{String(i + 1).padStart(2, '0')}</span>
            <span><span className="block text-body text-white">{t}</span><span className="block text-body-sm text-ink-2">{d}</span></span>
          </li>
        ))}
      </ol>
    </article>
  )
}

export default function Boundary() {
  return (
    <div>
      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <article className="rounded-3 p-6 bg-surface-3">
          <p className="text-label text-ink-3">Experience Intelligence</p>
          <h3 className="text-heading text-white mt-s20">Decides what experience is needed, and why.</h3>
          <p className="text-body text-ink-2 mt-s20">Reasoning, diagnosis, planning, validation and orchestration. It can work with different AI models, tools, domains and design systems.</p>
        </article>
        <article className="rounded-3 p-6 border" style={{ borderColor: 'var(--line-2)' }}>
          <p className="text-label text-ink-3">Compositional Design System</p>
          <h3 className="text-heading text-white mt-s20">Defines how experiences can be designed and composed.</h3>
          <p className="text-body text-ink-2 mt-s20">Design semantics, components, patterns, relationships, constraints, composition grammar and implementation contracts.</p>
        </article>
      </div>
      <div className="grid lg:grid-cols-2 gap-4">
        <Stack label="A · Experience Intelligence anatomy" title="Reasoning and orchestration capability" intro="The intelligence work, and the artefacts exchanged with the host AI system." rows={EI} />
        <Stack label="B · CDS anatomy" title="Design language and composition space" intro="The design knowledge that a composition engine can query and apply." rows={CDS} />
      </div>
    </div>
  )
}
