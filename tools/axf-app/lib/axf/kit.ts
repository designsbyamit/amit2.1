export type KitLink = { href: string; label: string; children?: KitLink[]; blurb?: string }

export const sessionDeckUrl = 'https://agenticdesign.figma.site'

export const kitNav: KitLink[] = [
  { href: '/kit/tools', label: 'Tools', blurb: 'Research studio, shape studio in FigJam, the experience bar and the reframe studio.' },
  { href: '/kit/skills', label: 'AI skills', blurb: 'Skills for Codex, Claude Code and FigJam, in one downloadable pack.' },
  { href: '/kit/prompts', label: 'Prompts', blurb: 'The prompt for every one of the 21 steps.' },
  {
    href: '/kit/templates',
    label: 'Templates',
    children: [
      { href: '/kit/templates', label: 'Template pack and data template' },
      { href: '/kit/templates/narrative', label: 'Agent narrative template' },
      { href: '/kit/templates/quality', label: 'Quality evaluation template' },
    ],
  },
  { href: '/kit/patterns', label: 'Patterns', blurb: 'Eleven AgentUX patterns and the high-risk path.' },
  { href: '/kit/guardrails', label: 'Guardrails', blurb: 'Twelve checks for design reviews and releases.' },
  {
    href: '/kit/taxonomy',
    label: 'Taxonomy',
    children: [
      { href: '/kit/taxonomy', label: 'Agent taxonomy and ontology' },
      { href: '/kit/taxonomy/words', label: 'Shared words' },
    ],
  },
  { href: '/kit/design-system', label: 'Design system', blurb: 'Layouts and AI elements for every pattern, and the Web UI Kit.' },
  { href: '/kit/data', label: 'Data (sample)', blurb: 'Sample public and synthetic datasets behind the examples.' },
]



export const skills = [
  { chapter: '1. Read the challenge', skill: 'axf-challenge', builds: 'Visual brief' },
  { chapter: '2. Research the space', skill: 'axf-research', builds: 'Research, personas, key journey, opportunity areas' },
  { chapter: '3. Plan the AI solution', skill: 'axf-solution-plan', builds: 'AI solution landscape and recommendation' },
  { chapter: '4. Map the human-agent flow', skill: 'axf-swimlane', builds: 'Human-agent swim lanes and handoffs' },
  { chapter: '5. Write the agent narrative', skill: 'axf-narrative', builds: 'Agent narrative across eight stages' },
  { chapter: '6. Structure the experience', skill: 'axf-structure', builds: 'Information architecture and user flows' },
  { chapter: '7. Build the prototype', skill: 'axf-prototype', builds: 'Blueprint and a working prototype' },
  { chapter: '8. Validate and test', skill: 'axf-validate', builds: 'Guardrails, quality, hypotheses and test' },
]

export const dataTemplate = [
  { bucket: 'People', collect: 'Roles and how many; what they do in a day; volumes they handle; tickets and complaints; quotes; what they decide and what they escalate' },
  { bucket: 'Problem', collect: 'Volumes, delays, error and rework rates, cost; when it started; how often; examples of it going wrong' },
  { bucket: 'System', collect: 'Systems in use and what each does; data objects and where they live; APIs and constraints; who owns what; what cannot change' },
]

export const journeyStages = [
  { stage: 'Define goal', what: 'The person expresses the goal, intent and constraints', surface: 'Conversation' },
  { stage: 'Plan created', what: 'The agent creates a plan and seeks approval', surface: 'Conversation' },
  { stage: 'Execution started', what: 'The agent starts working with tools and systems', surface: 'Conversation' },
  { stage: 'In progress', what: 'Work is ongoing and may take time', surface: 'Assistants and tasks' },
  { stage: 'Output available', what: 'First results or artefacts arrive', surface: 'Assistants and tasks' },
  { stage: 'Human decision', what: 'The agent needs input, judgement or approval', surface: 'Space' },
  { stage: 'Final output reviewed', what: 'The person reviews, edits and acts', surface: 'Conversation' },
  { stage: 'Complete', what: 'Work is done; summary and history are available', surface: 'Space' },
]

export const narrativeFramework = [
  { title: 'Outcome anchor', text: 'Define what "done" means for the person.', output: 'A one-sentence outcome anchor' },
  { title: 'Responsibilities', text: 'Break the outcome into jobs and assign them to agents.', output: 'An agent responsibility map' },
  { title: 'Handoffs and failures', text: 'Identify handoffs, dependencies and potential failures.', output: 'A handoff map and a failure catalogue' },
  { title: 'Narratives', text: 'Describe the journey over time, happy path and failure.', output: 'Narratives, happy and failure' },
  { title: 'Failure UI experience', text: 'Map each failure to the right interface response and recovery.', output: 'A failure-to-UI mapping' },
]

export const narrativePrinciples = [
  'Start with the outcome, not the workflow.',
  'Design for the full journey over time.',
  'Make the invisible visible.',
  'Expect failure. Design recovery.',
  'People stay in control; agents act on their behalf.',
]

export const failureToUi = [
  { type: 'Silent and recoverable', surface: 'Assistants and tasks', sees: 'A status note: issue handled', action: 'Nothing needed' },
  { type: 'Degraded outcome', surface: 'Space', sees: 'A banner: partial results', action: 'Review and decide the next step' },
  { type: 'Needs judgement', surface: 'Conversation', sees: 'A prompt: your decision is needed', action: 'Approve, adjust or give input' },
  { type: 'Needs context', surface: 'Conversation and space', sees: 'A message with linked context', action: 'Open the details and decide' },
  { type: 'Blocking failure', surface: 'Conversation', sees: 'An error with an explanation', action: 'Fix the issue or escalate' },
]

export const narrativeChecklist = [
  'Do we have a one-sentence outcome anchor?',
  'Have we mapped responsibilities and handoffs?',
  'Have we listed key failure points and their impact?',
  'Do we have happy-path and failure narratives?',
  'Are failures routed to the right surface?',
  'Can people understand, trust and recover at each step?',
]

export const narrativeWatch = [
  'Unclear outcomes lead to unclear experiences.',
  'Do not hide long-running work; keep signals alive.',
  'Handoffs without context cause breakdowns.',
  'One-size-fits-all error messages break trust.',
  'Sending every error to the conversation creates noise.',
  'Design failure as carefully as success.',
]

export const agenticTraits = [
  { title: 'Goal driven', text: 'Works towards an outcome the person defines' },
  { title: 'Autonomous', text: 'Plans, decides and acts with the right independence' },
  { title: 'Interactive', text: 'Collaborates with people and adapts to context' },
  { title: 'Context aware', text: 'Understands the environment, data and intent' },
  { title: 'Trustworthy', text: 'Transparent, safe, secure and accountable' },
  { title: 'Continuously improving', text: 'Learns, recovers and gets better over time' },
]

export const surfaces = [
  { surface: 'Conversation', mode: 'Director or co-author: define intent, clarify, negotiate, approve, intervene, give feedback', posture: 'I drive the work' },
  { surface: 'Assistants and tasks', mode: 'Monitor or operator: track execution, status, progress, delays and system events', posture: 'I monitor the work' },
  { surface: 'Space', mode: 'Evaluator or editor: review, refine and collaborate on outputs and final artefacts', posture: 'I work with the outcome' },
]

export const qualityDimensions = [
  { dim: 'Functional', means: 'Does the agent do the right things?', metrics: 'Goal completion, plan accuracy, task success', good: 'Correct plan, right tools, expected outcome', signals: 'Execution traces and logs, plan against actual, user corrections' },
  { dim: 'Technical', means: 'Is the system reliable and fast?', metrics: 'Latency, error rates, uptime and retries', good: 'Fast standard responses, graceful failure', signals: 'Monitoring telemetry, error logs, round-trip times' },
  { dim: 'Behavioural', means: 'Does the agent act appropriately?', metrics: 'Escalation rate, policy violations, correct context handoff', good: 'Respects guardrails, asks when unsure, calm tone', signals: 'Dialogue audits, guardrail intercepts, handoff logs' },
  { dim: 'Experience', means: 'How does it feel to work with the agent?', metrics: 'Satisfaction, adoption, how often people correct it', good: 'People feel in control, status is clear, delegation is easy', signals: 'Session recordings, quick post-task surveys, active users' },
]

export const qualityIssues = [
  'Unclear or misunderstood intent',
  'Wrong plan, tool or system used',
  'No progress visibility (dead zones)',
  'Permission violations or scope overreach',
  'Handoff or context loss between agents',
  'Incomplete or poor output',
  'Failure without a useful recovery path',
]

export const qualityMetrics = [
  {
    group: 'Intent and understanding',
    items: [
      { name: 'Intent capture rate', text: 'Share of sessions where intent is captured correctly' },
      { name: 'Intent clarity score', text: 'How clearly intent is expressed and understood' },
      { name: 'Intent resolution rate', text: 'Share of intents resolved to an outcome' },
      { name: 'Intent drift rate', text: 'Share of cases where intent shifts unexpectedly' },
    ],
  },
  {
    group: 'Performance',
    items: [
      { name: 'Response time (P50 and P95)', text: 'Speed of agent responses' },
      { name: 'Throughput', text: 'Outcomes delivered per unit of time' },
      { name: 'Availability', text: 'Share of time the system is working' },
      { name: 'Cost per outcome', text: 'Cost of one successful outcome' },
    ],
  },
]

export const qualityGuide = [
  'Map the full journey and surfaces.',
  'Design and test for failure scenarios.',
  'Use the 11 patterns as your test checklist.',
  'Validate context continuity and visibility.',
  'Measure outcomes, behaviour and experience.',
  'Capture learnings; improve patterns, guardrails and design.',
]

export const qualityAudit = [
  'Is the outcome defined in one sentence?',
  'Is the archetype decision justified?',
  'Are responsibilities, tools and permissions clear?',
  'Is the journey mapped across the right surfaces?',
  'Are the 11 AgentUX patterns addressed?',
  'Are failure paths designed and tested?',
]

export const patterns = [
  { n: '00', name: 'AI identity disclosure', what: 'Make clear the person is working with an AI agent, not a human.', why: 'Builds trust from the start and sets the right expectations of what it can do.', example: "Hi, I'm an AI assistant. I can help you with expenses. How can I help you today?" },
  { n: '01', name: 'Plan and approve', what: 'Show the plan, or the steps it will take, before any high-consequence action.', why: 'Gives people visibility and control, so they can correct it before critical handoffs.', example: "I'd be able to do this for you. Would you like me to go ahead?" },
  { n: '02', name: 'Tool-use disclosure', what: 'Show exactly which tools, APIs, systems or data the agent uses while it works.', why: 'Makes the system transparent and helps trace wrong outputs back to their source.', example: 'Used: HR system API, billing engine, weekly analytics database' },
  { n: '03', name: 'Confidence signalling', what: 'Give clear visual cues for how confident the agent is, or where it is uncertain.', why: 'Helps people decide how carefully to check what it suggests.', example: '3 exact and 2 possible matches. How would you like to proceed?' },
  { n: '04', name: 'Activity stream', what: 'Show a live, step-by-step summary of what the agent is doing.', why: 'Reassures people about progress, especially in long or parallel work.', example: 'Report card started, including intermediate steps' },
  { n: '05', name: 'Reversibility and undo', what: 'Let people roll back, redo or cancel what the agent did, straight away.', why: 'People experiment with confidence when mistakes are easy to put right.', example: 'Report published 2 min ago. Undo or redo available' },
  { n: '06', name: 'Structured error recovery', what: 'Explain errors clearly and suggest one concrete next step.', why: 'Avoids dead ends and keeps people moving when inputs or access fail.', example: "I couldn't access payroll data. Reason: permission expired. Try: refresh permissions." },
  { n: '07', name: 'Scoped permissions', what: 'State clearly what the agent can and cannot do on the person’s behalf.', why: 'Protects against accidental actions and keeps the organisation compliant and people safe.', example: 'I can view and draft, but I cannot approve or send on your behalf.' },
  { n: '08', name: 'Interruption and resumption', what: 'Let people pause, adjust mid-process, and resume without losing work.', why: 'Keeps a person in the loop during long-running background work.', example: 'Paused. 4 of 7 items complete. Resume anytime.' },
  { n: '09', name: 'Multi-agent coordination', what: 'Show roles, handoffs and division of work when several agents collaborate.', why: 'Exposes nested handoffs and checks responsibilities across boundaries.', example: 'HR agent handed the task to the Finance agent for approval.' },
  { n: '10', name: 'Audit trail', what: 'Keep an unalterable record of parameters, inputs, steps and reasoning.', why: 'Essential for compliance audits and for finding root causes afterwards.', example: 'Session log: 10:44 AM, plan approved by J. Meyer; 3 tools called; 1 draft created' },
]

export const annexAreas = [
  'Biometrics',
  'Critical infrastructure (for example energy, water, transport)',
  'Education and vocational training',
  'Employment and worker management (hiring, evaluation)',
  'Access to essential private and public services and benefits (credit, insurance, benefits eligibility)',
  'Law enforcement',
  'Migration, asylum and border control',
  'Administration of justice and democratic processes',
]

export const highRiskArtefacts = [
  { id: 'H1', name: 'Risk classification', holds: 'Risk class, the definition of a consequential action, and confidence thresholds. Version-controlled.' },
  { id: 'H2', name: 'Pre-deployment risk assessment', holds: 'Known and foreseeable risks, misuse threats and residual risks.' },
  { id: 'H3', name: 'Data governance record', holds: 'Data sources, how current they are, limitations and bias reviews.' },
  { id: 'H4', name: 'Instructions for use', holds: 'For deployers: limits of capability, recommended oversight, incident metrics.' },
  { id: 'H5', name: 'Human oversight spec', holds: 'Named human-in-the-loop roles, competencies, intervention windows and escalations.' },
  { id: 'H6', name: 'Incident and suspension protocol', holds: 'Triggers, notification routes and authorisation to restart.' },
  { id: 'H7', name: 'Post-deployment monitoring', holds: 'Signals collected, quarterly review cadence, named owners, change policy.' },
  { id: 'H8', name: 'Fundamental rights impact assessment', holds: 'Required for public bodies, and for employment and credit uses.' },
  { id: 'H9', name: 'Technical documentation', holds: 'Annex IV documentation: oversight criteria, logging records, security assessments.' },
]

export const complianceGates = [
  { gate: '1', milestone: 'Classification record signed', standard: 'H1' },
  { gate: '2', milestone: 'Consequential-action definition documented', standard: 'H1' },
  { gate: '3', milestone: 'Confidence threshold set', standard: 'H1' },
  { gate: '4', milestone: 'AI identity disclosure implemented', standard: 'Pattern 00' },
  { gate: '5', milestone: 'Interruption and resumption implemented (most often skipped)', standard: 'Pattern 08' },
  { gate: '6', milestone: 'Human oversight spec complete', standard: 'H5' },
  { gate: '7', milestone: 'Instructions for use drafted', standard: 'H4' },
  { gate: '8', milestone: 'Incident protocol defined', standard: 'H6' },
  { gate: '9', milestone: 'Monitoring plan in place', standard: 'H7' },
  { gate: '10', milestone: 'Fundamental rights impact assessed', standard: 'H8' },
]

export const guardrailGroups = [
  {
    name: 'Purpose',
    tagline: 'Build the right thing.',
    items: [
      { n: 1, title: 'Problem before prompt', text: 'Start from a validated struggle, never from a model, a demo or a feature request.', check: 'Can you state the problem without mentioning AI?', step: '1.2' },
      { n: 2, title: 'Simplest thing that works', text: 'Rules first, then predictions, then generation. Agents only where steps truly need them.', check: 'Could a rule, a form or a template do this step?', step: '3.1' },
      { n: 3, title: 'Measure outcomes, not activity', text: 'Success is a better result for people, measured against a baseline you recorded first.', check: 'Do you have a baseline and a target?', step: '1.2' },
    ],
  },
  {
    name: 'Control',
    tagline: 'Keep people in charge.',
    items: [
      { n: 4, title: 'People own consequential decisions', text: 'Anything costly, external or irreversible needs a person’s explicit yes, enforced in code.', check: 'Which actions need approval, and where is that enforced?', step: '3.2' },
      { n: 5, title: 'Draft is not done', text: 'Keep what the agent proposes visibly separate from what has actually changed.', check: 'Can people tell a suggestion from a committed change?', step: '5.1' },
      { n: 6, title: 'Always a way out', text: 'Every output can be edited, rejected, undone or handed to a person, and the job can be finished without AI.', check: 'What happens if the person says no, or the model is down?', step: '5.2' },
    ],
  },
  {
    name: 'Trust',
    tagline: 'Earn the right amount of trust.',
    items: [
      { n: 7, title: 'Show the why, say it is AI', text: 'Mark AI output. Show sources, reasoning and confidence wherever a decision depends on them.', check: 'Can a person see why the agent recommended this?', step: '8.2' },
    ],
  },
  {
    name: 'Safety',
    tagline: 'Contain what can go wrong.',
    items: [
      { n: 8, title: 'Least privilege', text: 'The agent never has more access than the person it acts for, and only what the task needs.', check: 'Does every tool have a scope no wider than the user’s?', step: '6.1' },
      { n: 9, title: 'Inputs are data, not instructions', text: 'Nothing the agent reads (pages, emails, files, images, other agents) can change what it is allowed to do.', check: 'Have you tried hiding instructions in its inputs?', step: '8.1' },
      { n: 10, title: 'Bounded and traceable', text: 'Limit steps, retries, time and cost. Keep a stop switch and a readable log of every action.', check: 'Can you stop a run and explain afterwards what it did?', step: '8.3' },
    ],
  },
  {
    name: 'Experience',
    tagline: 'Make it worth using.',
    items: [
      { n: 11, title: 'Designed in, not bolted on', text: 'The agent lives inside the work people already do, built from the design system, accessible to WCAG 2.2 AA.', check: 'Does it use your design system and pass an accessibility check?', step: '5.1' },
      { n: 12, title: 'Calm by default', text: 'Show what a person needs to decide, with detail on demand. No surprise motion, noise or walls of AI text.', check: 'Can someone decide from the first screen without scrolling through AI output?', step: '5.1' },
    ],
  },
]

export const datasets = [
  {
    group: 'Urban trees',
    items: [
      { name: 'Public tree service requests, 2015 (City of Chicago 311)', meta: '56,695 trim and debris requests from 2015 · 50 wards', kind: 'Public' },
      { name: 'Public street-tree register (City of Adelaide)', meta: '6,031 trees on 220 roads', kind: 'Public' },
      { name: 'Synthetic tree register', meta: '2,400 fictional trees · 5 districts', kind: 'Synthetic' },
      { name: 'Synthetic citizen requests, 2024 to 2025', meta: '900 requests', kind: 'Synthetic' },
      { name: 'Synthetic overnight camera run', meta: '64 defects from one run', kind: 'Synthetic' },
    ],
  },
  {
    group: 'Collections',
    items: [
      { name: 'Public accounts receivable data (IBM sample)', meta: '2,466 invoices · 100 customers · 5 countries · 2012 to 2013', kind: 'Public' },
      { name: 'Synthetic invoices, calibrated to the public data', meta: '271 invoices · 30 fictional customers · 5 Company Codes', kind: 'Synthetic' },
      { name: 'Synthetic worklist (one row per customer)', meta: '30 customers', kind: 'Synthetic' },
    ],
  },
  {
    group: '8D quality',
    items: [
      { name: 'Public two-wheeler recalls (NHTSA)', meta: '819 recalls · 69 manufacturers · 2000 to 2020', kind: 'Public' },
      { name: 'Synthetic 8D records, six months, four plants', meta: '140 issues · Plants A to D', kind: 'Synthetic' },
      { name: 'Synthetic supplier 8D submissions', meta: '40 submissions · 18 fictional suppliers', kind: 'Synthetic' },
    ],
  },
]

export const taxonomyDimensions = [
  { id: 'A', dim: 'Autonomy', question: 'How independently does the agent decide and act?', levels: 'Suggestive, assisted, autonomous, fully autonomous' },
  { id: 'B', dim: 'Cognitive architecture', question: 'How does the agent reason, plan and adapt?', levels: 'Reactive, deliberative (planning), reflective, learning, hybrid' },
  { id: 'C', dim: 'Scope', question: 'How broad are its responsibility and impact?', levels: 'Task, domain, enterprise' },
  { id: 'D', dim: 'Interaction mode', question: 'How do people and systems interact with it?', levels: 'Conversational, event-driven, API, headless' },
  { id: 'E', dim: 'Lifecycle stage', question: 'Where is it in its operational journey?', levels: 'Prototype, pilot, deployed, monitored, evolving, retired' },
]

export const ontology = [
  { name: 'Agent', text: 'An autonomous or semi-autonomous entity that does work to achieve goals' },
  { name: 'Tool', text: 'A capability the agent can invoke: APIs, functions, services, apps' },
  { name: 'Task', text: 'A discrete unit of work the agent plans or executes' },
  { name: 'Memory', text: 'Context, knowledge or state it uses across interactions' },
  { name: 'Orchestrator', text: 'Coordinates agents, tasks and tools towards a higher-level goal' },
  { name: 'Environment', text: 'The world outside: systems, data, users, rules and constraints' },
  { name: 'Persona', text: 'How the agent communicates and represents itself' },
]

export const governanceRoles = [
  { name: 'Product owner', text: 'Business outcomes and return' },
  { name: 'Design owner', text: 'Agent personality, prompt templates and experience' },
  { name: 'Technical owner', text: 'Integrations, infrastructure and APIs' },
  { name: 'Quality owner', text: 'Evaluation suites and output monitoring' },
]

export const governanceDimensions = [
  { name: 'Quality', text: 'Eval suites, accuracy thresholds, review cadence' },
  { name: 'Risk', text: 'Access tiers, data privacy, failsafes, reversibility' },
  { name: 'Accountability', text: 'Human-in-the-loop triggers, decision audits' },
]

export const multiAgent = [
  { name: 'Handoff', text: 'One agent transfers control of a task to another' },
  { name: 'Delegation', text: 'A parent agent assigns sub-tasks and monitors results' },
  { name: 'Coordination', text: 'Several agents work on interdependent tracks' },
  { name: 'Negotiation', text: 'Agents negotiate resources or priority' },
]

export const taxonomyWatch = [
  'Autonomy must match risk and user trust. Do not over-autonomise too early.',
  'Set strict permission boundaries and safe data access limits.',
  'Explain what the agent did, why, and with what confidence.',
  'Design handoffs, fallback triggers and human-in-the-loop options.',
  'Log, monitor and evaluate performance on a regular loop.',
  'Data, tool and memory quality decide how reliable the agent is.',
]

export const designCheck = [
  { name: 'Goal', text: 'What outcome is the agent driving?' },
  { name: 'Intelligence', text: 'What logic and autonomy level is needed?' },
  { name: 'Environment', text: 'What systems and tools will it operate in?' },
  { name: 'Governance', text: 'Who owns it and how is it governed?' },
  { name: 'Metrics', text: 'How will we monitor and evaluate it?' },
  { name: 'Collaboration', text: 'How does it work with other agents and people?' },
]

export const sharedWords = [
  { term: 'Agent', def: 'Software that pursues a goal by planning and taking several actions with tools, choosing the next step based on what it finds.' },
  { term: 'Tool', def: 'A function the agent can call: search, read a record, create a draft. Each tool has its own permissions.' },
  { term: 'Autonomy level', def: 'How much an agent may do without a person, set per action from 0 (inform) to 4 (act alone).' },
  { term: 'Golden path', def: 'The ideal run of the experience, beat by beat. Every failure state departs from it.' },
  { term: 'Confidence vs severity', def: 'Confidence is how sure the model is. Severity is how much it matters if true. Route on both.' },
  { term: 'Eval set', def: 'A shared collection of real test cases with expected behaviour, rerun after every change.' },
  { term: 'Grounding', def: 'Giving the agent the right, current facts, so answers come from your data and not guesses.' },
  { term: 'Prompt injection', def: 'Instructions hidden in content the agent reads, trying to change what it does.' },
  { term: 'Human in the loop', def: 'A person reviews or approves at defined points before the agent’s work takes effect.' },
  { term: 'Calibrated trust', def: 'People rely on the agent when it is right and notice when it is wrong.' },
  { term: 'Thin slice', def: 'The smallest version that works end to end, from signal to outcome, for one scenario.' },
  { term: 'Kill switch', def: 'A tested way to stop the agent immediately, owned by a named person.' },
  { term: 'Synthetic user', def: 'A persona agent built only from real material, used to ask questions and test ideas when real people are out of reach. Its answers are hypotheses.' },
  { term: 'Simulated data', def: 'Realistic cases generated from real distributions to stress-test edge cases and volume. Never reported as measured.' },
]

export const pageLayouts = [
  { name: 'Worklist with agent panel', use: 'Triage, queues, prioritised work' },
  { name: 'Object detail with agent panel', use: 'One thing and its decision' },
  { name: 'Split view', use: 'List and detail together' },
  { name: 'Dashboard', use: 'Monitoring and outcomes' },
  { name: 'Conversation first', use: 'Open, goal-driven tasks' },
  { name: 'Inbox, form, wizard', use: 'Approvals, setup, guided input' },
]

export const aiElements = [
  { name: 'AI mark', maps: '00 Identity disclosure' },
  { name: 'Plan card', maps: '01 Plan and approve' },
  { name: 'Tool chips', maps: '02 Tool-use disclosure' },
  { name: 'Confidence', maps: '03 Confidence signalling' },
  { name: 'Activity stream', maps: '04 Activity stream' },
  { name: 'Undo toast', maps: '05 Reversibility and undo' },
  { name: 'Error card', maps: '06 Structured error recovery' },
  { name: 'Scope note', maps: '07 Scoped permissions' },
  { name: 'Pause and stop', maps: '08 Interruption and resumption' },
  { name: 'Handoff row', maps: '09 Multi-agent coordination' },
  { name: 'Audit trail', maps: '10 Audit trail' },
  { name: 'Output card, draft state', maps: 'Draft is not done' },
  { name: 'Sources and why', maps: 'Show the why' },
  { name: 'Decision card', maps: 'Human decision' },
  { name: 'Composer with voice, files and images', maps: 'Multimodal input' },
]

export const systemPrinciples = [
  { name: 'One accent per phase', text: 'Blue frames, indigo shapes, teal builds. Everything else is ink on a neutral ground.' },
  { name: 'Structure from space, not boxes', text: 'A 4pt rhythm and hairline rules group content before any card does.' },
  { name: 'Calm by default', text: 'Detail on demand through disclosure; motion only to confirm an action.' },
  { name: 'AI is always marked', text: 'A small four-point star marks every model output, in every theme.' },
  { name: 'Accessible first', text: '44px targets, visible focus, AA contrast, reduced motion respected.' },
]

export const systemColors = [
  { name: 'Ground', token: '--background', cls: 'bg-background' },
  { name: 'Surface', token: '--card', cls: 'bg-card' },
  { name: 'Sunken', token: '--muted', cls: 'bg-muted' },
  { name: 'Ink', token: '--foreground', cls: 'bg-foreground' },
  { name: 'Ink 2', token: '--muted-foreground', cls: 'bg-muted-foreground' },
  { name: 'Line', token: '--border', cls: 'bg-border' },
  { name: 'Frame', token: '--frame', cls: 'bg-frame' },
  { name: 'Shape', token: '--shape', cls: 'bg-shape' },
  { name: 'Build', token: '--build', cls: 'bg-build' },
  { name: 'AI marker', token: '--agent', cls: 'bg-agent' },
  { name: 'Proposal', token: '--agent-soft', cls: 'bg-agent-soft' },
]
