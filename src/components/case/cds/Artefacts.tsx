import type { ReactNode } from 'react'

/** Eight worked examples of what the work produces, for one fictional scenario: an HR business partner investigating rising attrition.
 *  The structures are working templates. Everything inside them is illustrative. */
const frame = { borderColor: 'var(--line-1)' }

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="grid sm:grid-cols-[10rem_1fr] gap-1 sm:gap-4 px-4 py-2 border-t" style={frame}>
      <dt className="text-caption text-ink-3">{k}</dt>
      <dd className="text-body-sm text-white m-0">{v}</dd>
    </div>
  )
}

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto" tabIndex={0} aria-label="Table, scrolls sideways on small screens">
      <table className="table min-w-scroll-m">
        <thead><tr>{head.map(h => <th key={h} className="pl-4">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className={`pl-4 ${j === 0 ? 'text-white' : ''}`}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  )
}

function Code({ children }: { children: string }) {
  return <pre className="m-0 min-w-0 px-4 py-3 border-t overflow-x-auto bg-surface-2 text-body-sm text-ink-2 font-mono whitespace-pre-wrap" style={frame}>{children}</pre>
}

const pass = <span className="text-signal-ink">Pass</span>
const fail = <span className="text-danger">Needs revision</span>
const wait = <span className="text-ink-3">User test</span>

function Specimen({ stage, title, format, purpose, head, ex, handoff, children }: { stage: string; title: string; format: string; purpose: string; head: string; ex: string; handoff: [string, string]; children: ReactNode }) {
  return (
    <article className="card flex flex-col min-w-0">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-label text-signal-ink">{stage}</p>
          <h3 className="text-heading text-white mt-s20">{title}</h3>
        </div>
        <span className="tag">{format}</span>
      </div>
      <p className="text-body text-ink-2 mt-s20">{purpose}</p>
      <div className="mt-s30 rounded-2 border overflow-hidden bg-surface-0" style={frame}>
        <div className="flex justify-between gap-3 px-4 py-3 bg-surface-2 text-caption text-ink-3"><span className="text-white">{head}</span><span>{ex}</span></div>
        <dl className="m-0">{children}</dl>
      </div>
      <p className="text-body-sm text-ink-2 mt-s30 rounded-2 p-3 bg-surface-2"><span className="text-white">{handoff[0]}.</span> {handoff[1]}</p>
    </article>
  )
}

const TRACE: [string, string, string][] = [
  ['01', 'Frame', 'Attrition is rising. Identify the most useful cohort to investigate.'],
  ['02', 'Hypothesis A', 'Early-tenure exits may be concentrated in specific teams.'],
  ['03', 'Plan and inspect', 'Compare exits in months 0 to 12 by team against the prior period.'],
  ['04', 'Validate', 'Concentration appears in two teams in this fictional dataset. Check sample size and period consistency.'],
  ['05', 'Revise: hypothesis B', 'Manager changes may overlap with exits. Association is not causation.'],
  ['06', 'Next test', 'Overlay manager-change dates and inspect exit themes. Do not recommend an intervention yet.'],
]

const CAPS: { n: string; type: string; lines: string[] }[] = [
  { n: 'compare_cohorts', type: 'Data capability', lines: ['Purpose: compare attrition across tenure, team or role cohorts.', 'Inputs: cohort definitions, period, metric definition, authorised scope.', 'Returns: comparison values, sample sizes, source references, caveats.', 'Constraints: suppress groups below the privacy threshold.'] },
  { n: 'inspect_manager_changes', type: 'Data capability', lines: ['Purpose: retrieve manager-change events for an authorised cohort.', 'Returns: dated events and provenance, with no causal conclusions.'] },
  { n: 'evidence_comparison_panel', type: 'CDS capability', lines: ['Purpose: present two or more comparable measures with labels, units, periods and source context.', 'Composition constraints: comparable scales, visible definitions and an accessible table alternative.'] },
]

export default function Artefacts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
      <Specimen stage="01 · Discover" title="Experience dissection and baseline" format="Research brief" purpose="Captures the current user journey, friction and baseline, so the team knows what it is trying to improve." head="Experience baseline · HR attrition review" ex="Example 01" handoff={['Handoff to Frame', 'A clear statement of the user, trigger, current friction and measurable baseline.']}>
        <Row k="Primary user" v="HR Business Partner" />
        <Row k="Trigger" v="Monthly workforce review shows attrition rising" />
        <Row k="Current workflow" v="Open report, filter by department, export data, compare tenure, ask an analyst for manager history" />
        <Row k="Observed friction" v="Evidence is split across reports, with no guided way to test explanations" />
        <Row k="Baseline measure" v="Time from seeing the trend to identifying a priority cohort" />
        <Row k="To capture" v="Median task time, manual hand-offs, filters applied, confidence in the conclusion" />
      </Specimen>

      <Specimen stage="02 · Frame" title="Intent and outcome contract" format="Structured contract" purpose="Turns a broad request into an explicit outcome, decision and success criteria the AI system can reason against." head="Intent contract" ex="Example 02" handoff={['Handoff to Ground', 'A machine-readable intent definition, with the decision to support and the boundaries of the task.']}>
        <Code>{`{
  "intent": "Investigate rising attrition",
  "actor": "HR Business Partner",
  "business_question":
    "Where is attrition increasing
     and what may explain the change?",
  "decision_to_support":
    "Choose which cohort or driver
     to investigate first",
  "desired_outcome":
    "Evidence-backed priority for
     further investigation",
  "success_criteria": [
    "Identify affected cohorts",
    "Show relevant comparisons",
    "Separate signal from cause",
    "Expose evidence gaps",
    "Recommend a next investigation"
  ],
  "out_of_scope": [
    "Claiming causality without evidence",
    "Taking employee-level action"
  ]
}`}</Code>
      </Specimen>

      <Specimen stage="03 · Ground" title="Domain and evidence contract" format="Source map" purpose="Defines which business facts, data sources, permissions and definitions can be trusted for this investigation." head="Evidence register" ex="Example 03" handoff={['Handoff to Diagnose', 'A source-of-truth map, metric definitions, access scope, freshness and known data limitations.']}>
        <Table head={['Source', 'Provides', 'Use and limitation']} rows={[
          ['HRIS', 'Join dates, exits, role, team', 'Authoritative workforce record'],
          ['Org history', 'Manager and team changes', 'Check effective dates and history'],
          ['Exit survey', 'Stated exit reasons', 'Self-reported, incomplete coverage'],
          ['Engagement survey', 'Team-level sentiment', 'Aggregated; suppress small groups'],
        ]} />
        <Row k="Metric definition" v="Attrition rate = exits in period ÷ average headcount in period" />
        <Row k="Access boundary" v="HRBP can view assigned business units; aggregate by default" />
        <Row k="Freshness" v="Show the source timestamp and flag stale data" />
      </Specimen>

      <Specimen stage="04 · Diagnose" title="EOM opportunity and diagnosis map" format="Reasoning record" purpose="Makes the plan, inspect and validate loop visible, with hypotheses, tests, evidence, revisions and unresolved uncertainty." head="Diagnostic trace" ex="Example 04" handoff={['Handoff to Enable and IXO', 'A validated, bounded diagnosis, evidence references, confidence, open questions and the next decision to support.']}>
        <ol className="list-none m-0 p-4 border-t flex flex-col gap-3" style={frame}>
          {TRACE.map(([n, t, d]) => (
            <li key={n} className="grid gap-3" style={{ gridTemplateColumns: 'var(--space-30) 1fr' }}>
              <span className="text-label text-signal-ink pt-1">{n}</span>
              <span><span className="block text-body-sm text-white">{t}</span><span className="block text-body-sm text-ink-2">{d}</span></span>
            </li>
          ))}
        </ol>
        <Row k="Current diagnosis" v="Two cohorts merit deeper investigation; the causal driver remains unconfirmed" />
        <Row k="Exit condition" v="Enough evidence to define the next experience, with uncertainty made explicit" />
      </Specimen>

      <Specimen stage="05 · Enable" title="Semantic capability registry" format="Capability catalogue" purpose="Makes available tools, data operations and CDS capabilities discoverable by meaning, input and output contract, and constraints." head="Capability registry excerpt" ex="Example 05" handoff={['Handoff to IXO', 'A searchable catalogue of available actions and design capabilities, including schemas and constraints.']}>
        {CAPS.map(c => (
          <div key={c.n} className="px-4 py-3 border-t" style={frame}>
            <div className="flex justify-between gap-3"><span className="text-body-sm text-white font-mono">{c.n}</span><span className="text-caption text-signal-ink">{c.type}</span></div>
            {c.lines.map(l => <p key={l} className="text-body-sm text-ink-2 mt-1">{l}</p>)}
          </div>
        ))}
      </Specimen>

      <Specimen stage="06 · Govern" title="Authority, risk and policy matrix" format="Control matrix" purpose="Defines what the system may read, infer, recommend or execute, and where a person must review or approve." head="Governance decision table" ex="Example 06" handoff={['Handoff to IXO and runtime', 'Enforceable policy rules, approval gates, permitted actions and audit requirements.']}>
        <Table head={['Operation', 'System boundary', 'Control']} rows={[
          ['Read HR records', 'Assigned business units', 'Enforce the user access token'],
          ['Compare cohorts', 'Aggregated groups only', 'Minimum group-size rule'],
          ['Infer drivers', 'Hypotheses, never causal facts', 'Evidence and uncertainty labels'],
          ['Recommend action', 'Advisory only', 'Human review required'],
          ['Change HR record', 'Not allowed in this flow', 'Block the tool invocation'],
        ]} />
        <Row k="Audit" v="Log source references, user scope, tool calls, approvals and generated recommendations" />
        <Row k="Escalation" v="Conflicting evidence, sensitive inference or insufficient data goes to human review" />
      </Specimen>

      <Specimen stage="07 · Orchestrate" title="Decision and composition specification" format="Experience spec" purpose="Translates the diagnosis into an experience strategy, sequence, component requirements, interactions and action boundaries." head="Experience specification excerpt" ex="Example 07" handoff={['Handoff to the renderer', 'A renderable experience contract with information hierarchy, composition, interactions, data bindings and approvals.']}>
        <Row k="Strategy" v="Guided diagnostic investigation, with no overview dashboard" />
        <Row k="Sequence" v="1. Priority cohort. 2. Evidence and comparisons. 3. Hypothesis tests. 4. Decision options" />
        <Row k="Composition" v="Insight summary, cohort comparison, evidence timeline, hypothesis panel, next-step actions" />
        <Row k="Interaction" v="Select a hypothesis to inspect its evidence; change cohort or period to rerun the comparison" />
        <Row k="Human checkpoint" v="The user reviews evidence before saving or sharing an intervention proposal" />
        <Code>{`{
  "experience": "guided_investigation",
  "sections": [
    "priority_cohort",
    "evidence_comparison",
    "hypothesis_review",
    "next_best_investigation"
  ],
  "actions": [
    "compare_cohorts",
    "inspect_evidence",
    "revise_hypothesis"
  ],
  "approval_required": [
    "save_intervention_proposal"
  ]
}`}</Code>
      </Specimen>

      <Specimen stage="08 · Prove" title="Assurance and learning record" format="Test report" purpose="Checks whether the diagnosis and generated experience are correct, usable, safe and effective, then records what should improve." head="Experience assurance report" ex="Example 08" handoff={['Feedback to the system', 'A traceable evaluation record that updates prompts, policies, capability contracts, composition guidance or test cases.']}>
        <Table head={['Check', 'Expected', 'Example result']} rows={[
          ['Metric accuracy', 'Matches the source calculation', pass],
          ['Evidence traceability', 'Every claim has a source', pass],
          ['Uncertainty', 'Association is not labelled as cause', fail],
          ['Permission scope', 'No out-of-scope records', pass],
          ['Task usability', 'User can identify the next test', wait],
        ]} />
        <Row k="Observed issue" v="One generated sentence implies that a manager change caused exits" />
        <Row k="Correction" v="Rephrase as correlation; expose sample size and alternative explanations" />
        <Row k="Learning signal" v="Add a validation rule for causal language in evidence summaries" />
      </Specimen>
    </div>
  )
}
