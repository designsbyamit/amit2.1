window.AXF_SCENARIO = {
  app: { title: '8D workspace (synthetic data)', role: 'Quality engineer · Plant 2', page: 'My 8Ds', sub: 'Open 8Ds and the step each one is at.' },
  kpis: [['Open 8Ds', '7'], ['Waiting for my approval', '3'], ['Supplier reports to map', '2']],
  data: { columns: ['8D', 'Problem', 'Step', 'Similar cases', 'Status'], aiColumn: 3, statusColumn: 4, rows: [
    ['8D-2291', 'Brake lever play out of spec', 'D4 root cause', '3 found', 'Draft'],
    ['8D-2287', 'Paint blister on tank', 'D3 containment', '1 found', 'Approved D2'],
    ['8D-2280', 'Chain guard crack (supplier)', 'Supplier 8D received', 'None found', 'Mapping'],
    ['8D-2276', 'Loose mirror mount', 'D7 prevention', '2 found', 'Tracking']] },
  agent: { name: '8D copilot', scope: 'I draft D-steps from similar cases and evidence. You approve every step. I never close an 8D or edit closed ones.' },
  intro: 'Hi, I am an AI copilot. I can draft the root cause for 8D-2291 from similar cases.',
  hints: ['Draft D4 for 8D-2291', 'Find similar past cases', 'Map the new supplier report'],
  context: ['8D-2291', 'Plant 2', 'Brake lever family', 'History from all four plants'],
  eta: 'About 1 minute.',
  outputSummary: 'Proposed root cause with one alternative kept open. Your approval is needed for D4.',
  goal: 'Draft D4 root cause for 8D-2291',
  plan: ['Find similar past cases across plants', 'Build the fishbone from the evidence', 'Run 5 whys on the strongest branch', 'Propose a root cause with alternatives'],
  tools: ['Historical 8Ds (read)', 'Measurements (read)', 'Current 8D (draft)'],
  steps: [
    { label: 'Find similar past cases', tool: 'Historical 8Ds', ms: 900, failable: true },
    { label: 'Build the fishbone', ms: 800 },
    { label: 'Run 5 whys', ms: 800 }],
  failures: [{ step: 0, reason: 'No closed 8D matches this part and failure mode.', fix: 'continue without precedent; I will not invent one.' }],
  outputs: [{ title: 'Proposed root cause: lever pivot bush worn below tolerance', body: 'Bush supplied from a new lot measured 0.15 mm undersize. Alternative kept open: assembly torque drift on station 4.', confidence: 'medium', sources: ['8D-1904 (Plant 1)', 'Lot 77 inspection', 'Torque log, station 4'], why: 'Matches 8D-1904 and the inspection data; torque drift is possible but less supported.' }],
  decision: { question: 'Approve D4 with this root cause?', options: ['Approve', 'Edit', 'Reject'] },
  review: 'D4 is ready. Your edits and my draft are both recorded.',
  commitLabel: 'Approve D4', committed: 'D4 approved for 8D-2291. D5 is next.', onCommitRow: 0, committedStatus: 'D4 approved',
  summary: 'I found 3 similar cases, drafted the fishbone and 5 whys, and proposed a root cause you approved.'
};
