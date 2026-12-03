export type SampleBlock =
  | { kind: 'list'; heading: string; items: string[] }
  | { kind: 'table'; heading: string; columns: string[]; rows: string[][] }
  | { kind: 'quote'; heading: string; text: string }

export type Sample = { title: string; blocks: SampleBlock[] }

export const sampleContext = {
  customer: 'Maruti Suzuki India (MSIL)',
  problem:
    'Pre-position the right spare parts at 5,640+ service touchpoints across 2,818 cities, two to four weeks before demand spikes.',
}

export const samples: Record<string, Sample> = {
  '1.1': {
    title: 'Challenge intake: MSIL spare parts',
    blocks: [
      {
        kind: 'list',
        heading: 'Business context',
        items: [
          'Demand varies by model, vehicle age, mileage, region, monsoon damage and failure mode.',
          'Overstock ties up working capital; understock delays repairs and hurts satisfaction.',
          'New model launches have little or no failure history.',
        ],
      },
      {
        kind: 'table',
        heading: 'Users',
        columns: ['Role', 'What they decide'],
        rows: [
          ['Regional supply-chain planner', 'Which parts move where, and when'],
          ['Service touchpoint manager', 'Whether stock covers upcoming jobs'],
          ['Regional service head', 'Approves exceptions and large transfers'],
        ],
      },
    ],
  },
  '1.2': {
    title: 'Brief read-out and probe list',
    blocks: [
      {
        kind: 'table',
        heading: 'Sorted brief lines',
        columns: ['Line from the brief', 'Tag'],
        rows: [
          ['Over-stocking ties up working capital', 'Problem'],
          ['Predict at city-cluster grain, not national', 'Constraint'],
          ['Pre-position 2–4 weeks before a spike', 'Goal'],
          ['New models lack failure history', 'Insight to probe'],
        ],
      },
      {
        kind: 'list',
        heading: 'Worth probing',
        items: [
          'How do planners spot a spike today, and how late?',
          'Who is allowed to approve an inter-touchpoint transfer?',
          'How much do planners trust system forecasts at cluster level?',
        ],
      },
    ],
  },
  '2.1': {
    title: 'Business research answers',
    blocks: [
      {
        kind: 'table',
        heading: 'Questions answered',
        columns: ['Question', 'Answer', 'Source'],
        rows: [
          ['Where is the forecast calculated?', 'Planning system, versioned per planning cycle', 'Planner interview'],
          ['Where does stock live?', 'ERP inventory and network plan', 'IT landscape note'],
          ['How long is a transfer lead time?', '3–6 days within a cluster', 'Logistics data'],
          ['What drives monsoon spikes?', 'Brakes, suspension and electricals', 'Failure history'],
        ],
      },
    ],
  },
  '2.2': {
    title: 'Personas',
    blocks: [
      {
        kind: 'quote',
        heading: 'Key persona: Priya, regional supply-chain planner, Pune',
        text: '“I find out about a shortage when workshops call me. By then the car has been waiting two days.”',
      },
      {
        kind: 'table',
        heading: 'Supporting personas',
        columns: ['Persona', 'Goal', 'Pain'],
        rows: [
          ['Rahul, workshop manager', 'First-time fix', 'Parts arrive after the job'],
          ['Anita, regional service head', 'Low working capital', 'Approves transfers blind'],
        ],
      },
    ],
  },
  '2.3': {
    title: 'Key journey and opportunity areas',
    blocks: [
      {
        kind: 'table',
        heading: 'As-is journey for Priya',
        columns: ['Stage', 'Today', 'Opportunity'],
        rows: [
          ['Sense', 'Waits for workshop calls', 'Proactive spike signal 18 days out'],
          ['Understand', 'Exports the forecast to spreadsheets', 'Drivers explained beside the forecast'],
          ['Decide', 'Guesses source touchpoints', 'Ranked transfer proposal'],
          ['Act', 'Email chain for approval', 'One controlled approval with audit'],
          ['Learn', 'No feedback loop', 'Forecast vs actual tracked'],
        ],
      },
    ],
  },
  '3.1': {
    title: 'AI solution landscape',
    blocks: [
      {
        kind: 'table',
        heading: 'Kind of AI per need',
        columns: ['Need', 'Kind', 'Why'],
        rows: [
          ['Safety stock and reorder', 'Deterministic', 'Policy rules must be exact'],
          ['Demand by part × cluster × week', 'Traditional ML', 'Patterns in parc and failure data'],
          ['New-model estimate', 'Traditional ML', 'Transfer learning from similar platforms'],
          ['Explain the recommendation', 'Generative', 'Plain-language drivers for planners'],
          ['Investigate a spike, draft a plan', 'Agentic', 'Gathers signals across systems'],
        ],
      },
    ],
  },
  '3.2': {
    title: 'Recommended shape',
    blocks: [
      {
        kind: 'quote',
        heading: 'Shape',
        text: 'One planner-facing agent that investigates flagged spikes and prepares transfer proposals. It never moves stock on its own.',
      },
      {
        kind: 'table',
        heading: 'Agents',
        columns: ['Agent', 'Does', 'Never does'],
        rows: [
          ['Spike investigator', 'Gathers drivers, coverage and confidence', 'Changes forecasts'],
          ['Transfer planner', 'Drafts source, destination, quantity, date', 'Posts a stock transfer'],
          ['Exception router', 'Sends low-confidence cases to a human', 'Closes an exception'],
        ],
      },
    ],
  },
  '4.1': {
    title: 'Human-agent swim lanes',
    blocks: [
      {
        kind: 'table',
        heading: 'Brake assemblies, Pune cluster',
        columns: ['Step', 'Agent', 'Planner', 'Service head'],
        rows: [
          ['1', 'Flags spike in 18 days', '—', '—'],
          ['2', 'Explains drivers and 9-day coverage', 'Reviews evidence', '—'],
          ['3', 'Proposes 1,200 units from 3 touchpoints', 'Edits quantities', '—'],
          ['4', '—', 'Submits for approval', 'Approves above 1,000 units'],
          ['5', 'Monitors forecast vs actual', 'Gets weekly read-out', '—'],
        ],
      },
    ],
  },
  '4.2': {
    title: 'Handoffs and multi-agent notes',
    blocks: [
      {
        kind: 'table',
        heading: 'Handoffs',
        columns: ['From', 'To', 'Carries'],
        rows: [
          ['Spike investigator', 'Transfer planner', 'Part, cluster, gap, confidence'],
          ['Transfer planner', 'Planner (human)', 'Draft proposal with impact'],
          ['Planner', 'Service head', 'Proposal plus planner edits'],
        ],
      },
      {
        kind: 'list',
        heading: 'Rules',
        items: [
          'Workers act only within the planner’s authorization.',
          'Two retries per system call, then route to a human.',
          'Every handoff keeps one correlation ID for the audit trail.',
        ],
      },
    ],
  },
  '5.1': {
    title: 'Narrative map: spike investigator',
    blocks: [
      {
        kind: 'table',
        heading: 'What the planner sees',
        columns: ['Moment', 'Agent says'],
        rows: [
          ['Signal', 'Brake assembly demand in Pune is likely to rise in 18 days.'],
          ['Why', 'Older vehicles, monsoon onset, recent failures and an active recall.'],
          ['Consequence', 'Stock covers 9 days. About 420 repairs could be delayed.'],
          ['Proposal', 'Move 1,200 units from three overstocked touchpoints.'],
          ['Control', 'Review assumptions and impact before you submit.'],
        ],
      },
    ],
  },
  '5.2': {
    title: 'Failures and recovery',
    blocks: [
      {
        kind: 'table',
        heading: 'By stage',
        columns: ['Failure', 'What the planner sees', 'Recovery'],
        rows: [
          ['New model, no history', 'Insufficient data, bounded range', 'Use a similar platform or plan manually'],
          ['Forecast data 3 days stale', 'Freshness warning on the forecast', 'Refresh or proceed with caveat'],
          ['Source touchpoint below safety stock', 'Proposal blocked for that source', 'Agent suggests next source'],
          ['Approval API timeout', 'Submission pending', 'Retry twice, then notify the planner'],
        ],
      },
    ],
  },
  '6.1': {
    title: 'Information architecture',
    blocks: [
      {
        kind: 'list',
        heading: 'Objects',
        items: [
          'Spare part, service touchpoint, city cluster',
          'Demand signal (part × cluster × week, with confidence)',
          'Inventory position, transfer proposal, outcome',
        ],
      },
      {
        kind: 'table',
        heading: 'Screens',
        columns: ['Screen', 'Floorplan'],
        rows: [
          ['Demand exceptions', 'Worklist'],
          ['Cluster demand', 'Object page'],
          ['Transfer proposal', 'Object page with edit'],
          ['Agent conversation', 'Side panel'],
        ],
      },
    ],
  },
  '6.2': {
    title: 'User flows',
    blocks: [
      {
        kind: 'list',
        heading: 'Main flow',
        items: [
          'Notification → Demand exceptions worklist, filtered to Pune',
          'Open “Brake assembly” → Cluster demand object page',
          'Ask the agent “Why this spike?” → drivers shown beside the chart',
          'Review proposal → edit quantity → Submit for approval',
          'Service head approves → planner lands on the confirmed transfer',
        ],
      },
    ],
  },
  '7.1': {
    title: 'Page layouts',
    blocks: [
      {
        kind: 'table',
        heading: 'Cluster demand object page',
        columns: ['Region', 'Content'],
        rows: [
          ['Header', 'Part, cluster, days to spike, coverage, confidence'],
          ['Section: Forecast', 'Weekly demand vs stock chart'],
          ['Section: Drivers', 'Parc age, monsoon, failures, recall'],
          ['Section: Proposal', 'Source touchpoints table with quantities'],
          ['Footer', 'Submit for approval, Reject, Simulate'],
        ],
      },
    ],
  },
  '7.2': {
    title: 'UI elements and AI design system',
    blocks: [
      {
        kind: 'table',
        heading: 'Element set',
        columns: ['Element', 'Use', 'AI'],
        rows: [
          ['Object status', 'Coverage critical / sufficient', 'No'],
          ['Analytical chart', 'Forecast vs stock', 'No'],
          ['AI notice', 'Marks generated explanation', 'Yes'],
          ['Confidence indicator', 'Range on the forecast', 'Yes'],
          ['Agent panel', 'Ask why, adjust, simulate', 'Yes'],
        ],
      },
    ],
  },
  '7.3': {
    title: 'AI interaction patterns',
    blocks: [
      {
        kind: 'table',
        heading: 'Per screen',
        columns: ['Screen', 'Pattern'],
        rows: [
          ['Demand exceptions', 'Proactive ranked suggestions'],
          ['Cluster demand', 'Explain with sources and freshness'],
          ['Transfer proposal', 'Draft for review, editable before submit'],
          ['Agent panel', 'Ask, refine and compare scenarios'],
        ],
      },
    ],
  },
  '7.4': {
    title: 'Multimodal input and output',
    blocks: [
      {
        kind: 'table',
        heading: 'Where and why',
        columns: ['Mode', 'Where', 'Why'],
        rows: [
          ['Map output', 'Cluster demand', 'Shows source and destination touchpoints'],
          ['Chart output', 'Forecast section', 'Spike timing is visual'],
          ['Voice input', 'Workshop mobile', 'Managers report shortages hands-free'],
          ['Text output', 'Exception note', 'Draft for the regional service head'],
        ],
      },
    ],
  },
  '7.5': {
    title: 'Prototype demo script',
    blocks: [
      {
        kind: 'list',
        heading: 'Clickable path',
        items: [
          'Launchpad → Demand exceptions (3 critical in Pune)',
          'Brake assembly page with 18-day spike and 9-day coverage',
          'The agent explains drivers and shows a 1,200-unit proposal',
          'Planner edits one source to 300 units and submits',
          'Approval confirmed, audit entry and monitoring task created',
        ],
      },
    ],
  },
  '8.1': {
    title: 'Guardrails check',
    blocks: [
      {
        kind: 'table',
        heading: 'Evidence and fixes',
        columns: ['Guardrail', 'Status', 'Fix'],
        rows: [
          ['Human approves stock movement', 'Pass', '—'],
          ['Proposed vs committed is clear', 'Partial', 'Add “Draft” status to proposal header'],
          ['Low-confidence routed to human', 'Pass', '—'],
          ['Released APIs only', 'Pass', 'Planning and ERP released APIs only'],
        ],
      },
    ],
  },
  '8.2': {
    title: 'Experience quality evaluation',
    blocks: [
      {
        kind: 'table',
        heading: 'Scores',
        columns: ['Sutra', 'Score', 'Note'],
        rows: [
          ['Design for outcomes', '4 / 5', 'Anchored on delayed repairs'],
          ['Make intelligence understandable', '3 / 5', 'Confidence range hard to read'],
          ['Give autonomy a human boundary', '5 / 5', 'No silent transfers'],
          ['Earn trust through every interaction', '4 / 5', 'Stale-data state is clear'],
        ],
      },
    ],
  },
  '8.3': {
    title: 'Hypotheses and quick test',
    blocks: [
      {
        kind: 'list',
        heading: 'Hypotheses',
        items: [
          'Planners act on a spike 2+ weeks earlier when drivers are shown.',
          'Review time per proposal drops below 5 minutes.',
        ],
      },
      {
        kind: 'table',
        heading: 'Findings from 5 planners',
        columns: ['Measure', 'Result'],
        rows: [
          ['Acted on the signal', '5 of 5'],
          ['Median review time', '3 min 40 s'],
          ['Edited the proposal', '3 of 5'],
          ['Asked for confidence explanation', '4 of 5'],
        ],
      },
    ],
  },
}
