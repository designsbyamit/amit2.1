window.AXF_SCENARIO = {
  app: { title: 'Collections worklist (fictional data)', role: 'Collection specialist · UK', page: 'My worklist', sub: 'One row per customer, ranked. AI columns are marked.' },
  kpis: [['Overdue customers', '38'], ['High priority', '6', 'AI ranked'], ['In cooldown', '5']],
  data: { columns: ['Customer', 'Overdue', 'Priority', 'Next best action', 'Status'], aiColumn: 2, statusColumn: 4, rows: [
    ['Halden Logistics', '£48,200 across 2 Company Codes', 'High, 21 days predicted', 'Call about the March invoices', 'Open'],
    ['Brightwell Foods', '£12,900', 'Medium', 'Send reminder with credit note', 'Open'],
    ['Corrin Tools', '£7,400', 'Medium', 'Wait: dispute open', 'Dispute'],
    ['Pell & Shaw', '£3,100', 'Low', 'Monitor', 'Cooldown']] },
  agent: { name: 'Collections agent', scope: 'I read open items, disputes and emails, and draft messages. I never send. Every action runs for one Company Code.' },
  intro: 'Hi, I am an AI agent. Your worklist is ready. I recommend one action per customer; you decide.',
  hints: ['Prepare a reminder for Brightwell Foods', 'Who should I contact first today?', 'Why is Halden Logistics high priority?'],
  context: ['Brightwell Foods', 'UK Company Code', 'Open items and disputes', 'Last 90 days of email'],
  eta: 'About 20 seconds.',
  outputSummary: 'One action recommended: a reminder with the unapplied credit note.',
  goal: 'Prepare a reminder for Brightwell Foods',
  plan: ['Read open items and disputes for Brightwell Foods', 'Check the email trail and promises', 'Recommend the next best action', 'Draft the email after you approve'],
  tools: ['ERP open items (read)', 'Email trail (read)', 'Documents (read)', 'Email drafts (write)'],
  steps: [
    { label: 'Read open items and disputes', tool: 'ERP', ms: 700 },
    { label: 'Check emails and promises', tool: 'Email trail', ms: 800, failable: true },
    { label: 'Recommend the next action', ms: 700 }],
  failures: [{ step: 1, reason: 'The email connection did not respond.', fix: 'retry, or continue from open items only (marked in the draft).' }],
  outputs: [{ title: 'Next best action: reminder with credit note', body: 'Two invoices are 18 days overdue. A credit note of £640 is unapplied. Send a reminder with the credit note attached.', confidence: 'medium', sources: ['Invoice 90412', 'Invoice 90433', 'Credit note CN-118'], why: 'No dispute, no contact in 30 days, and the credit note explains part of the balance.' }],
  decision: { question: 'Approve this intent so I draft the email?', options: ['Approve', 'Edit', 'Reject'] },
  review: 'Here is the draft from fresh data, with the credit note attached. Edit it, then send.',
  commitLabel: 'Send', committed: 'Email sent to Brightwell Foods. Cooldown started.', onCommitRow: 1, committedStatus: 'Cooldown',
  summary: 'I prepared context, recommended one action you approved, and drafted the email you sent.'
};
