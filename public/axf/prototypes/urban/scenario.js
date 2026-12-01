window.AXF_SCENARIO = {
  app: { title: 'Street tree risk queue (synthetic data)', role: 'Maintenance coordinator · District 4', page: 'Risk queue', sub: 'Defects found in last night\'s scan, ranked by risk. AI fields are marked.' },
  kpis: [['New defects', '9', 'from 412 frames'], ['Critical', '1', 'sent to arborist'], ['Awaiting closure', '4']],
  data: { columns: ['Tree', 'Defect', 'Severity', 'Near', 'Status'], aiColumn: 2, statusColumn: 4, rows: [
    ['T-20417 Plane tree', 'Large hanging branch over footpath', 'High (0.86)', 'School frontage', 'Draft request'],
    ['T-11893 Gum', 'Split limb', 'Medium (0.71)', 'Bus stop', 'Draft request'],
    ['T-30562 Fig', 'Root lifting pavement', 'Medium (0.64)', 'Footpath', 'Draft request'],
    ['T-08821 Jacaranda', 'Deadwood in crown', 'Low (0.58)', 'Park edge', 'Low confidence, held']] },
  agent: { name: 'Defect to closure agent', scope: 'I read scans and asset records and draft work requests. A coordinator approves high-impact work; an arborist confirms critical calls. I cannot close work orders.' },
  intro: 'Hi, I am an AI agent. I prepared last night\'s defects for District 4. You decide what goes ahead.',
  hints: ['Prepare high-impact work from last night\'s scan', 'Explain why T-20417 ranks first', 'Show defects near schools'],
  context: ['District 4', 'Last night\'s scan, 412 frames', 'Risk rules v3', 'School zones'],
  eta: 'About 2 minutes. You can leave; I will notify you when it is ready.',
  outputSummary: '1 high-impact request needs your approval. 8 routine requests are ready; 1 defect is on hold for location.',
  goal: 'Prepare high-impact work from last night\'s scan for District 4',
  plan: ['Read the 412 frames from last night', 'Link sightings to trees and remove duplicates', 'Score risk with school and zone rules', 'Draft work requests with evidence'],
  tools: ['Camera platform (read)', 'Asset records (read)', 'Risk rules', 'Work requests (draft)'],
  steps: [
    { label: 'Read the 412 frames', tool: 'Camera platform', ms: 800 },
    { label: 'Link sightings to trees', tool: 'Asset records', ms: 800, failable: true, failure: 'Frame 188 has no GPS.' },
    { label: 'Score risk', tool: 'Risk rules', ms: 700 },
    { label: 'Draft work requests', ms: 800 }],
  failures: [{ step: 1, reason: 'One frame has no GPS, so I cannot tell which tree it shows.', fix: 'hold that defect and ask the next pass to confirm the location, or continue without it.' }],
  outputs: [{ title: 'Work request: T-20417, remove hanging branch', body: 'Large branch hanging over the footpath at a school frontage. Crew with an elevated platform, pruning to AS 4373. SLA 48 hours.', confidence: 'high', sources: ['Frame 1043, 02:14', 'Asset T-20417', 'Rule: school zone +2'], why: 'High severity, and the school zone raises the priority. Seen on three passes this week.' }],
  decision: { question: 'Approve this high-impact work request?', context: 'It will be batched with two nearby jobs for tomorrow morning.', options: ['Approve', 'Edit', 'Reject'] },
  review: 'Approved. Here is the request as it will be sent to scheduling. You can still edit it.',
  commitLabel: 'Send to scheduling', committed: 'Work request for T-20417 sent to scheduling.', onCommitRow: 0, committedStatus: 'Approved, scheduled',
  summary: 'I read 412 frames, found 9 defects, held 1 for location, and prepared 1 high-impact request you approved.'
};
