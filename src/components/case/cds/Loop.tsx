/** The diagnostic loop: five questions, and the way back when the evidence is weak. */
const STEPS: [string, string, string][] = [
  ['Frame', 'What outcome matters?', 'Clarify the decision, user, business goal and success criteria.'],
  ['Plan', 'What must we learn?', 'Form hypotheses, identify evidence gaps and plan targeted checks.'],
  ['Inspect', 'What does the evidence say?', 'Retrieve authoritative data, compare cohorts, test assumptions and note uncertainty.'],
  ['Validate', 'Does the diagnosis hold?', 'Check evidence sufficiency, alternative explanations and relevance to the outcome.'],
  ['Decide', 'What should happen next?', 'Revise the diagnosis, or hand a grounded opportunity to IXO.'],
]

export default function Loop() {
  return (
    <figure className="m-0" aria-label="The diagnostic loop in five steps">
      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 list-none p-0 m-0">
        {STEPS.map(([k, q, d], i) => (
          <li key={k} className="relative rounded-3 border p-4 bg-surface-2 flex flex-col gap-2" style={{ borderColor: i === 3 ? 'var(--signal)' : 'var(--line-1)' }}>
            <span className="text-label text-ink-3">{String(i + 1).padStart(2, '0')} · {k}</span>
            <span className="text-body text-white">{q}</span>
            <span className="text-body-sm text-ink-2">{d}</span>
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 rounded-3 border border-dashed px-4 py-3 text-body-sm text-ink-2 flex gap-3" style={{ borderColor: 'var(--line-2)' }}>
        <span aria-hidden>↺</span>
        <span>If the evidence is weak, contradictory or incomplete, return to Plan. An unvalidated hypothesis never becomes a confident recommendation.</span>
      </figcaption>
    </figure>
  )
}
