// Copy for the draft case study page (story-v2). Short sentences. One story, seven chapters.
import type { Frame } from '../components/agentic/v2/Patterns'
import type { LogicRow } from '../components/agentic/v2/RiskLogic'

export interface Chapter { n: number; id: string; title: string; intro: string; together: string; drove: string; paras?: string[] }

export const story = {
  hero: {
    title: 'Reimagining order confirmation for an agentic supply chain',
    strap: 'An agent handles the document-heavy work. People stay in control of the decisions.',
    facts: [['Role', 'Design lead'], ['Worked with', 'Customer, product, engineering, AI'], ['I drove', 'Human-agent model, risk logic, patterns'], ['Scope', '3 roles, 33 screens']] as [string, string][],
  },
  context: {
    label: 'The story',
    title: 'The order that kept waiting.',
    paras: [
      'A supplier sends a confirmation. A PDF lands in an inbox. Then the work begins: reading, checking, comparing, chasing, deciding. This is the story of designing an agent to take on that work, while leaving accountability with people.',
      'It began as a Forward Deployed Engineering use case: help a customer confirm supplier orders faster, in a way that could scale across their global teams. The problem and the direction belonged to the customer, product and design together.',
      'The story runs in seven chapters, from the delay to what comes next. Each one says what we decided together and what I drove.',
    ],
  },
  chapters: {
    problem: { n: 1, id: 'problem', title: 'One supplier PDF could set off six hand-offs.', intro: 'The delay was hidden in the spaces between tasks. A document arrived. Someone read it. Someone else checked it. A third person had to judge what a difference meant.', paras: ['The customer’s procurement teams received supplier order confirmations as PDFs, often in the supplier’s own layout and sometimes in German. Every confirmation had to be read against the original purchase order: price, payment terms, additional costs, quantities and delivery dates.', 'When something differed, the work moved between people. Commercial questions went to the buyer. Quantity and delivery questions went to the goods recipient. The supplier then had to be told what to correct. No single record held the whole story together.'], together: 'The use case and its goal came from the customer and product teams.', drove: 'Seeing it as a design problem: what an agent should take on, and what people should keep.' },
    people: { n: 2, id: 'people', title: 'One order. Three different kinds of judgement.', intro: 'Discovery with customer operations and buyer stakeholders made one thing clear: these people looked at the same order, and each was answering a different question.', together: 'Discovery rounds with customer operations and buyer stakeholders.', drove: 'Leading those sessions, and turning them into three roles with their struggles and decisions.' },
    contract: { n: 3, id: 'contract', title: 'The pivotal decision: delegate the work, keep the accountability.', intro: 'Before drawing the screens, we needed an agreement about the agent itself. What could it do? What must it never do? At which moments did a person have to take responsibility?', together: 'Where the line sits, settled with the customer and product.', drove: 'The agent definition, the contract and the three human decision gates.' },
    flow: { n: 4, id: 'flow', title: 'Follow one confirmation from the inbox to the supplier reply.', intro: 'The end-to-end workflow connected the mailbox, the agent, operations, the buyer and the goods recipient around one order record.', together: 'The end-to-end workflow, shaped with the customer and product.', drove: 'Turning it into one connected flow, checked for feasibility with engineering and AI.' },
    risk: { n: 5, id: 'risk', title: 'A risk label is useful when a person can see the reasoning behind it.', intro: 'The aim was to make each flag explainable, comparable and actionable. The most serious differences rise to the top, and wording changes with no functional meaning stay low.', together: 'The final approach, reviewed and refined with product.', drove: 'The discrepancy and severity logic.' },
    patterns: { n: 6, id: 'patterns', title: 'Five design patterns turned a single use case into reusable product thinking.', intro: 'Each starts with a recurring problem, records the design decision and points to where the pattern can travel next. Each loop shows the pattern as it appears in the product.', together: 'Feasibility and build, with engineering and AI specialists.', drove: 'Designing the five patterns for reuse.' },
    next: { n: 7, id: 'next', title: 'Autonomy should grow as evidence grows.', intro: 'The current model is guided autonomy: a person decides at three gates. The next step is to let the agent resolve only the differences that are high-confidence, low-risk and inside explicit policy.', together: '', drove: '' },
  } as Record<string, Chapter>,
  glance: [
    ['What made it slow?', 'One supplier PDF set off six hand-offs, and the order had no single place to follow.'],
    ['Who decides?', 'Operations, the buyer and the goods recipient each answer a different question about the same order.'],
    ['What may the agent do?', 'It reads, compares and prepares. People decide at three gates. A one-page contract says so.'],
    ['How does an order travel?', 'From the inbox to the supplier reply, in six steps, with the source PDF beside the data.'],
    ['Why trust a flag?', 'Severity and order risk arrive with their reasoning, so the owner can check it.'],
    ['What carries over?', 'Five patterns for any workflow where people and an agent act on one record.'],
    ['How far should autonomy go?', 'As far as evidence and policy allow, and no further.'],
  ] as [string, string][],
  bridges: {
    problem: 'Six hand-offs meant six places to lose the thread. The next question was who should look at an order, and what each of them needed to see.',
    people: 'Three people, three decisions. Before any screen, the team needed to agree what the agent itself was allowed to do.',
    contract: 'With the boundary agreed, the next job was to follow a single order through it, from the inbox to the supplier reply.',
    flow: 'At the centre of that journey sits a flag. The next chapter is about how a flag earns a person’s trust.',
    risk: 'The same few moves kept appearing across roles and screens. They became five patterns.',
    patterns: 'The patterns are a starting point for other agent use cases. The last question is how much more the agent should be trusted to do.',
  } as Record<string, string>,
  contractOpen: 'Read the full contract, nine parts',
  contractClose: 'Hide the full contract',
  asis: [
    { t: 'Supplier replies', d: 'An email with a PDF, in the supplier’s own layout.' },
    { t: 'Someone reads it', d: 'Often in German, checked by eye.' },
    { t: 'Compared with the PO', d: 'Line by line, in another system.' },
    { t: 'Risk judged by hand', d: 'No common structure.' },
    { t: 'Owners chased', d: 'Buyer and goods recipient, by email.' },
    { t: 'Supplier told what to fix', d: 'And the cycle repeats.' },
  ],
  delayQuote: 'Confirmation arrives. Weeks later, the order is finally clear.',
  delayGap: ['Supplier confirmation', 'Weeks later'] as [string, string],
  peopleQuote: 'The design had to give each person the evidence for their decision, without making them reconstruct the whole order.',
  stickiesTitle: 'What discovery kept pointing to',
  stickies: [
    { k: 'Time', t: 'Weeks to hours', d: 'The aim was to bring confirmation down to hours. It is an aim of the design, and no result has been reported.', scrawl: 'hours!', tone: 'a' as const, tilt: -2 },
    { k: 'Scattered', t: 'Documents live everywhere', d: 'Email, PDFs, the ERP, other apps. No single place for an order’s story.', scrawl: 'where is it?', tone: 'b' as const, tilt: 1.5 },
    { k: 'Unstructured', t: 'Risk mapped by hand', d: 'Supplier and risk profiles matched by eye, with no common structure.', scrawl: 'by eye', tone: 'c' as const, tilt: -1 },
  ],
  principles: [
    { t: 'The agent prepares. People decide.', d: 'Reading, comparing, drafting: the agent. Judgement: a person.' },
    { t: 'Show the risk before asking for trust.', d: 'Every flag comes with its differences and severity.' },
    { t: 'Leave a trail.', d: 'Every action traces back to the agent or the person who took it.' },
  ],
  contractNarrative: [
    'The working principle became simple: the agent reads, compares and prepares. People keep the decisions that need judgement. The agent shows the risk before asking for trust, and every action leaves a trace.',
    'This was captured in a human-agent contract: a one-page agreement written before the experience was designed.',
  ],
  gates: [
    { who: 'Operations', t: 'Validate', d: 'Check what the agent read. Correct fields where needed. Confirm the extraction before work moves on.' },
    { who: 'Buyer and goods recipient', t: 'Decide', d: 'Accept or reject each deviation within the person’s area of responsibility.' },
    { who: 'Buyer', t: 'Send', d: 'Review the prepared supplier response. Nothing is sent without a person.' },
  ],
  agentTitle: 'The agent, defined',
  agent: [
    ['Job', 'Read each supplier confirmation. Compare it with the purchase order. Prepare every decision.'],
    ['Reads', 'Email and PDF, any layout, often German. The purchase order in the ERP.'],
    ['Does', 'Extracts with a confidence score. Finds each difference, rates it, explains it. Routes it. Drafts the reply. Logs it.'],
    ['Never', 'Accepts or rejects a difference. Confirms its own extraction. Writes to the supplier.'],
    ['Hands over to', 'Operations to validate. The buyer for commercial differences. The goods recipient for quantity and delivery.'],
  ] as [string, string][],
  hitlTitle: 'Human in the loop, by design',
  hitlIntro: 'The agent reads and prepares. A person decides at three gates, and the lanes below show who acts at each step.',
  contractTitle: 'The human-agent contract',
  contractIntro: 'A working agreement, written before any screen. Filled in for this use case.',
  riskFormula: [
    ['Severity', 'what the difference is × how large the change is'],
    ['Order risk', 'the most severe difference on the order'],
    ['Priority', 'order risk first, then order value'],
  ] as [string, string][],
  riskNote: 'These are the proposed rules, and the thresholds can be tuned. The severity model is a transparent decision aid that leaves the decision with its owner.',
  riskRows: [
    { what: 'Total value and price', ask: 'How much more would we pay?', grows: 'The increase is large against the order.', why: 'Direct commercial impact.' },
    { what: 'Payment terms', ask: 'Do the terms still match what we agreed?', grows: 'More days are added.', why: 'Needs finance approval.' },
    { what: 'Additional costs', ask: 'Is there a cost we did not plan?', grows: 'A new or bigger charge appears.', why: 'Unplanned spend.' },
    { what: 'Quantity', ask: 'Will we receive what we need?', grows: 'The shortfall or excess is large.', why: 'Stock and cover at the store.' },
    { what: 'Delivery date', ask: 'Will it arrive when needed?', grows: 'The delay is long.', why: 'Operations and stock.' },
    { what: 'Wording', ask: 'Does it change what is ordered?', grows: 'Never, if the meaning is the same.', why: 'Noise must not raise risk.' },
  ] as LogicRow[],
  riskAppliedTitle: 'One order. Five differences.',
  riskAppliedIntro: 'The prototype’s example makes the model tangible: the most serious differences rise to the top, and a wording change with no functional meaning stays low.',
  flowNote: 'At validation, the source PDF stays beside the extracted data. The person can inspect where a value came from, correct it, and confirm the reading before discrepancies are routed.',
  scenariosTitle: 'When it is not straightforward',
  scenarios: [
    { t: 'The agent is unsure it read the document right', d: 'Each extraction carries a confidence score and sits beside the supplier PDF. Where it is low or wrong, operations corrects the field, and the correction is logged.', shot: 'ops-editing' },
    { t: 'A difference with real consequences', d: 'Payment terms stretched from net 30 to net 45 days arrive rated High, with a plain reason and a note that finance approval is needed. The buyer makes the decision.', shot: 'buyer-review' },
  ],
  patterns: [
    { n: '01', name: 'Persona-based worklists', problem: 'Three roles get the same order, but each needs to see different things first.', decision: 'One anatomy for every role. Shared columns stay put. Only the columns a role needs to decide change.', reuse: 'Any workflow where several roles act on one object.', frames: [{ img: 'ops-worklist', label: 'Operations' }, { img: 'buyer-worklist', label: 'Buyer' }, { img: 'gr-worklist', label: 'Goods recipient' }] as Frame[] },
    { n: '02', name: 'Document parsing and extraction', problem: 'Supplier documents arrive in many layouts and languages. Nothing can move on until the data is right.', decision: 'The agent shows what it read as a structured form, with a confidence score. A person checks, corrects and confirms.', reuse: 'Any use case that turns incoming documents into data.', frames: [{ img: 'ops-read', label: 'Extracted data with confidence' }, { img: 'ops-edit', label: 'Edit in place' }] as Frame[] },
    { n: '03', name: 'Document referencing', problem: 'People will not trust a value if they cannot see where it came from.', decision: 'The Extraction tab stays one click away at every stage. The source PDF sits beside the data. The preview wanted a bigger space than the layout allowed, so after a few iterations it became an attachment, tested so that everything on screen maps one to one to the document.', reuse: 'Any agent output that depends on a source document.', frames: [{ img: 'buyer-review', label: 'Discrepancies' }, { img: 'buyer-extraction', label: 'Extraction, one click away' }] as Frame[] },
    { n: '04', name: 'Discrepancy review', problem: 'A list of differences is not enough to decide. People need size, context and a reason.', decision: 'Each difference shows both values, the change, a severity and a plain-language reason. The next action is named on the page.', reuse: 'Any comparison between what was expected and what arrived.', frames: [{ img: 'buyer-review', label: 'Buyer' }, { img: 'gr-review', label: 'Goods recipient' }] as Frame[] },
    { n: '05', name: 'Activity log and audit trail', problem: 'People need to see what the agent did, and every decision must stay traceable.', decision: 'One timeline of every action, labelled by who took it. Corrections show the old and the new value.', reuse: 'Any workflow where people and an agent act on one record.', frames: [{ img: 'buyer-activity', label: 'Activity' }, { img: 'buyer-versions', label: 'Versions' }] as Frame[] },
  ],
  next: {
    todayNote: 'Today',
    list: [
      'Let high-confidence, low-risk differences resolve inside policy. The buyer reviews exceptions.',
      'Keep every step in the activity log, so autonomy can always be audited.',
      'Carry the same patterns to other supply chain use cases.',
    ],
    madeTitle: 'What was made tangible',
    madeBody: 'A working prototype that made the operating model visible. The project defined a human-agent contract, role ownership, risk logic, review gates and an auditable workflow. The intended time improvement was weeks to hours, and no measured operational result is reported.',
  },
  closing: {
    label: 'The question I am taking forward',
    title: 'What should an agent be trusted to do, and what must always remain a human call?',
    body: 'This case study is one answer: make the work visible, make the decision boundary explicit, and let autonomy expand only where evidence and policy allow it.',
  },
}
