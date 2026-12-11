export type Chapter = 'Intro' | 'Frame' | 'Shape' | 'Build' | 'Close'

type Base = { chapter: Chapter; kicker?: string; title: string; notes: string }

export type Slide =
  | (Base & { kind: 'title'; subtitle: string })
  | (Base & { kind: 'statement'; body?: string; tone?: 'ink' | 'light' })
  | (Base & { kind: 'section'; number: string; question: string })
  | (Base & { kind: 'flow'; steps: { label: string; note?: string }[]; dim?: number[] })
  | (Base & { kind: 'grid'; items: { title: string; text: string; meta?: string }[]; columns?: 2 | 3 | 4 })
  | (Base & { kind: 'table'; columns: string[]; rows: string[][] })
  | (Base & { kind: 'list'; items: string[] })
  | (Base & { kind: 'compare'; items: { label: string; text: string; tone?: 'weak' | 'strong' }[] })

export const chapters: Chapter[] = ['Intro', 'Frame', 'Shape', 'Build', 'Close']

export const slides: Slide[] = [
  // 1
  {
    chapter: 'Intro',
    kind: 'title',
    title: 'Good agentic design: agents people love and trust.',
    subtitle: 'From a problem statement to a validated solution, in three sections, eight chapters and 21 steps.',
    notes: 'Open with the promise: by the end, everyone has a path from a challenge to a tested agent prototype.',
  },
  // 2
  {
    chapter: 'Intro',
    kind: 'grid',
    kicker: 'Room pulse',
    title: 'Where is the room today?',
    columns: 4,
    items: [
      { title: 'Shipped an agent?', text: 'Who has put an agent in front of real users?', meta: 'Poll 1' },
      { title: 'Biggest fear', text: 'Wrong answers, lost control, or nobody using it?', meta: 'Poll 2' },
      { title: 'Starting point', text: 'Do you start from a model, a demo, or a problem?', meta: 'Poll 3' },
      { title: 'Trust', text: 'Would you let an agent act without asking you first?', meta: 'Poll 4' },
    ],
    notes: 'Run four quick live polls. Read the results aloud and refer back to them during the session.',
  },
  // 3
  {
    chapter: 'Intro',
    kind: 'compare',
    kicker: 'Why it is different',
    title: 'An agent acts. That changes the design job.',
    items: [
      { label: 'Assistant', text: 'Answers when asked, the person does the work', tone: 'weak' },
      { label: 'Agent', text: 'Plans and takes several actions with tools towards a goal', tone: 'strong' },
      { label: 'Design for', text: 'Work over time, handoffs, control, failure and recovery', tone: 'strong' },
    ],
    notes: 'The unit of design moves from the screen to the work over time. Screens come late in this practice.',
  },
  // 4
  {
    chapter: 'Intro',
    kind: 'grid',
    kicker: 'Good design',
    title: 'Good design is where four lenses meet',
    columns: 4,
    items: [
      { title: 'Functional', text: 'Does the job correctly and reliably on real data, and fails safely.', meta: 'Does it work?' },
      { title: 'Viable', text: 'Moves a business outcome at a sustainable cost, on the platform you have.', meta: 'Is it worth it?' },
      { title: 'Usable', text: 'Fits the work people already do, with fewer steps and no re-explaining.', meta: 'Is it easy?' },
      { title: 'Desirable', text: 'Earns the right amount of trust, and feels calm, consistent and crafted.', meta: 'Will they love it?' },
    ],
    notes: 'People love an agent that is easy and worth using, and trust one that works and keeps them in control.',
  },
  // 5
  {
    chapter: 'Intro',
    kind: 'flow',
    kicker: 'The path',
    title: 'Three sections, one deliverable per chapter',
    steps: [
      { label: 'Frame', note: 'The problem worth solving' },
      { label: 'Shape', note: 'The agent, the flow and the narrative' },
      { label: 'Build', note: 'The prototype, proved with people' },
    ],
    notes: 'Frame is short on purpose. The depth of the practice is in Shape and Build.',
  },
  // 6
  {
    chapter: 'Intro',
    kind: 'table',
    kicker: 'Eight chapters',
    title: 'Each chapter has one AI skill that builds its deliverable',
    columns: ['Section', 'Chapter', 'You leave with'],
    rows: [
      ['Frame', '1 Read the challenge · 2 Research the space', 'A visual brief, personas, journey and opportunities'],
      ['Shape', '3 Plan the AI solution', 'The kind of AI per need and one recommended shape'],
      ['Shape', '4 Map the human-agent flow · 5 Write the narrative', 'Swim lanes, handoffs, narrative and failures'],
      ['Build', '6 Structure · 7 Build the prototype', 'IA, flows and a running prototype'],
      ['Build', '8 Validate and test', 'Guardrails, quality and a tested hypothesis'],
    ],
    notes: 'Each skill runs in Claude Code or Codex. People review and decide; the skill does the heavy lifting.',
  },
  // 7
  {
    chapter: 'Frame',
    kind: 'section',
    number: '01',
    title: 'Frame',
    question: 'Are we solving the right problem?',
    notes: 'A quick checkpoint, not a phase to dwell in. Two chapters, five steps.',
  },
  // 8
  {
    chapter: 'Frame',
    kind: 'compare',
    kicker: 'Reframe the problem',
    title: 'State the problem without mentioning AI',
    items: [
      { label: 'Weak', text: 'We need an AI agent for tree maintenance', tone: 'weak' },
      { label: 'Strong', text: 'Inspectors spend two days a week re-keying field notes, so urgent trees wait three weeks', tone: 'strong' },
      { label: 'Keep apart', text: 'The proposed solution is a hypothesis to test, not the brief', tone: 'strong' },
    ],
    notes: 'Use the Reframe studio in the kit. The visual brief keeps the proposed solution apart from the problem.',
  },
  // 9
  {
    chapter: 'Frame',
    kind: 'grid',
    kicker: 'Chapter 2',
    title: 'Discover the opportunities from real evidence',
    columns: 3,
    items: [
      { title: 'Research the business', text: 'Questions about the organisation, people and domain, answered from sources.' },
      { title: 'Personas', text: 'One per role that matters to the outcome, with the decisions they make.' },
      { title: 'Journey and opportunities', text: 'Trigger to outcome; the pains become the opportunity areas.' },
    ],
    notes: 'Send the data request first so research starts from real volumes, delays and error rates.',
  },
  // 10
  {
    chapter: 'Frame',
    kind: 'statement',
    tone: 'ink',
    kicker: 'Exit check',
    title: 'One opportunity, one baseline, one target.',
    body: 'If you cannot name the person, the struggle and the number you will move, stay in Frame. Otherwise move on.',
    notes: 'This is the only gate in Frame. Keep it fast.',
  },
  // 11
  {
    chapter: 'Shape',
    kind: 'section',
    number: '02',
    title: 'Shape',
    question: 'What is the simplest agent, and how do people work with it?',
    notes: 'Three chapters: plan the AI solution, map the human-agent flow, write the agent narrative.',
  },
  // 12
  {
    chapter: 'Shape',
    kind: 'table',
    kicker: 'Chapter 3 · Plan the AI solution',
    title: 'Choose the simplest thing that works, per need',
    columns: ['Kind', 'Use it when', 'Example'],
    rows: [
      ['No AI', 'A form, a rule or a better default solves it', 'Pre-filled district on the request'],
      ['Rules', 'The logic is known and stable', 'Route by tree species and risk class'],
      ['Prediction', 'A pattern in data decides it', 'Rank requests by likely failure'],
      ['Generation', 'Language or content must be produced', 'Draft the inspection summary'],
      ['Agent', 'Several steps with tools, chosen at run time', 'Plan, schedule and notify a crew'],
    ],
    notes: 'Agents only where steps truly need them. Every other need gets the simplest option.',
  },
  // 13
  {
    chapter: 'Shape',
    kind: 'table',
    kicker: 'Autonomy',
    title: 'Set autonomy per action, not per agent',
    columns: ['Level', 'The agent', 'The person'],
    rows: [
      ['0 Inform', 'Shows what it found', 'Decides and acts'],
      ['1 Suggest', 'Proposes an action', 'Chooses and acts'],
      ['2 Prepare', 'Drafts the action, ready to go', 'Approves each one'],
      ['3 Act and report', 'Acts within bounds, reports back', 'Reviews and can undo'],
      ['4 Act alone', 'Acts without asking', 'Governs the rules'],
    ],
    notes: 'Autonomy must match risk and user trust. Start low and earn the next level with evidence.',
  },
  // 14
  {
    chapter: 'Shape',
    kind: 'grid',
    kicker: 'Recommend the shape',
    title: 'One recommendation, placed on five dimensions',
    columns: 3,
    items: [
      { title: 'Autonomy', text: 'Suggestive, assisted, autonomous, fully autonomous.' },
      { title: 'Cognitive architecture', text: 'Reactive, deliberative, reflective, learning, hybrid.' },
      { title: 'Scope', text: 'Task, domain or enterprise.' },
      { title: 'Interaction mode', text: 'Conversational, event-driven, API or headless.' },
      { title: 'Lifecycle stage', text: 'Prototype, pilot, deployed, monitored, evolving, retired.' },
      { title: 'Why this shape', text: 'Why it beats the alternatives, with its agents, goals and tools.' },
    ],
    notes: 'Use the agent taxonomy in the kit so product, design and engineering describe the same thing.',
  },
  // 15
  {
    chapter: 'Shape',
    kind: 'flow',
    kicker: 'Chapter 4 · Map the human-agent flow',
    title: 'Swim lanes across roles',
    steps: [
      { label: 'Person starts', note: 'Trigger and intent' },
      { label: 'Agent plans', note: 'Reads, groups, drafts' },
      { label: 'Person approves', note: 'Edits or rejects' },
      { label: 'System records', note: 'The governed commit' },
      { label: 'Agent reports', note: 'Outcome and undo' },
    ],
    notes: 'Every step of the future flow sits in a lane: the people, each agent, and the system of record.',
  },
  // 16
  {
    chapter: 'Shape',
    kind: 'grid',
    kicker: 'Handoffs and multi-agent',
    title: 'Every lane crossing is a design decision',
    columns: 4,
    items: [
      { title: 'Handoff', text: 'One agent transfers control of a task to another.' },
      { title: 'Delegation', text: 'A parent agent assigns sub-tasks and monitors results.' },
      { title: 'Coordination', text: 'Several agents work on interdependent tracks.' },
      { title: 'Negotiation', text: 'Agents negotiate resources or priority.' },
    ],
    notes: 'For each crossing, write what passes: context, evidence, confidence and who owns the next step.',
  },
  // 17
  {
    chapter: 'Shape',
    kind: 'table',
    kicker: 'Three surfaces',
    title: 'Each surface has its own posture',
    columns: ['Surface', 'Mode of the person', 'Posture'],
    rows: [
      ['Conversation', 'Exploring, deciding', '“Talk it through with me”'],
      ['Agent panel', 'Working alongside', '“Show me as I go”'],
      ['Transactional UI', 'Committing', '“Let me confirm and record”'],
    ],
    notes: 'The narrative decides which surface each beat lives on, not the other way around.',
  },
  // 18
  {
    chapter: 'Shape',
    kind: 'flow',
    kicker: 'Chapter 5 · Write the agent narrative',
    title: 'Five moves before any screen',
    steps: [
      { label: 'Anchor', note: 'The outcome in their words' },
      { label: 'Responsibilities', note: 'Who does what' },
      { label: 'Journey', note: 'Eight stages over time' },
      { label: 'Handoffs', note: 'What passes' },
      { label: 'Failures', note: 'And their recovery' },
    ],
    notes: 'Start from the outcome, design the full journey, and design failure as carefully as success.',
  },
  // 19
  {
    chapter: 'Shape',
    kind: 'table',
    kicker: 'Failures and recovery',
    title: 'Route each failure to where the person can act',
    columns: ['Failure', 'Surface', 'What they see', 'Their action'],
    rows: [
      ['Missing data', 'Agent panel', 'What is missing and why it matters', 'Add it or skip'],
      ['Low confidence', 'Object detail', 'The exact and possible matches', 'Pick or correct'],
      ['Permission expired', 'Error card', 'Reason and one next step', 'Refresh access'],
      ['Wrong action', 'Undo toast', 'What changed, just now', 'Undo'],
    ],
    notes: 'Every failure departs from the golden path. Name where it returns.',
  },
  // 20
  {
    chapter: 'Shape',
    kind: 'compare',
    kicker: 'Narrative check',
    title: 'A good narrative reads like the work, not the model',
    items: [
      { label: 'Weak', text: 'The LLM processes the input and returns a response', tone: 'weak' },
      { label: 'Strong', text: 'Maya asks for this week’s urgent trees; the agent drafts a plan she approves in one step', tone: 'strong' },
      { label: 'Strong', text: 'When the crew calendar is down, she sees why and keeps working', tone: 'strong' },
    ],
    notes: 'If the narrative mentions the model more than the person, rewrite it.',
  },
  // 21
  {
    chapter: 'Build',
    kind: 'section',
    number: '03',
    title: 'Build',
    question: 'Does it work on the real foundation, for real people?',
    notes: 'Three chapters: structure the experience, build the prototype, validate and test.',
  },
  // 22
  {
    chapter: 'Build',
    kind: 'grid',
    kicker: 'Chapter 6 · Structure the experience',
    title: 'Design the touchpoints',
    columns: 3,
    items: [
      { title: 'Information architecture', text: 'The objects people work on and the smallest set of screens per role.' },
      { title: 'User flows', text: 'One flow per role from trigger to done, with one failure and one rejection.' },
      { title: 'Page layouts', text: 'Worklist, object detail, split view, dashboard, conversation first.' },
    ],
    notes: 'Then run Activity 1: sketch the main screen with its agent panel.',
  },
  // 23
  {
    chapter: 'Build',
    kind: 'grid',
    kicker: 'AgentUX patterns · 1 of 2',
    title: 'Patterns that build trust',
    columns: 3,
    items: [
      { title: '00 Identity disclosure', text: 'Make clear the person is working with an AI agent.' },
      { title: '01 Plan and approve', text: 'Show the plan before any high-consequence action.' },
      { title: '02 Tool-use disclosure', text: 'Show which tools and data the agent uses.' },
      { title: '03 Confidence signalling', text: 'Clear cues for how sure it is.' },
      { title: '04 Activity stream', text: 'A live, step-by-step summary of the work.' },
      { title: '05 Reversibility and undo', text: 'Roll back what the agent did, straight away.' },
    ],
    notes: 'Each pattern maps to one AI element in the design system.',
  },
  // 24
  {
    chapter: 'Build',
    kind: 'grid',
    kicker: 'AgentUX patterns · 2 of 2',
    title: 'Patterns that keep people in control',
    columns: 3,
    items: [
      { title: '06 Structured error recovery', text: 'Explain errors and suggest one next step.' },
      { title: '07 Scoped permissions', text: 'State what the agent can and cannot do.' },
      { title: '08 Interruption and resumption', text: 'Pause, adjust and resume without losing work.' },
      { title: '09 Multi-agent coordination', text: 'Show roles and handoffs between agents.' },
      { title: '10 Audit trail', text: 'Keep a record of what was done, by whom, and why.' },
      { title: 'Use them twice', text: 'As a design checklist, then as a test checklist.' },
    ],
    notes: 'Patterns land on screens from the narrative, not from a component catalogue.',
  },
  // 25
  {
    chapter: 'Build',
    kind: 'list',
    kicker: 'Delight',
    title: 'Calm is the delight',
    items: [
      'Nobody re-explains context',
      'Fewer steps than today for the common case',
      'Detail on demand, not by default',
      'Motion only to confirm an action',
      'The AI mark on every model output',
    ],
    notes: 'Delight in enterprise agents comes from relief, not decoration.',
  },
  // 26
  {
    chapter: 'Build',
    kind: 'statement',
    tone: 'ink',
    kicker: 'Activity 1',
    title: 'Sketch the main screen and its agent panel.',
    body: 'Place three patterns from the narrative on it. Mark where the person approves, and where they can undo.',
    notes: 'Fifteen minutes in pairs. Share two sketches with the room.',
  },
  // 27
  {
    chapter: 'Build',
    kind: 'grid',
    kicker: 'Multimodal',
    title: 'Choose input and output by the moment of work',
    columns: 4,
    items: [
      { title: 'Text', text: 'Precise asks and edits at a desk.' },
      { title: 'Voice', text: 'Hands busy, out in the field.' },
      { title: 'Camera or image', text: 'Evidence is visual.' },
      { title: 'Selection', text: 'Act on what is already on screen.' },
    ],
    notes: 'Only add a mode when the work needs it.',
  },
  // 28
  {
    chapter: 'Build',
    kind: 'flow',
    kicker: 'Chapter 7 · Build the prototype',
    title: 'From blueprint to a running prototype',
    steps: [
      { label: 'Layouts', note: 'Type and regions per screen' },
      { label: 'UI elements', note: 'Everyday and AI' },
      { label: 'Patterns', note: 'Landed from the narrative' },
      { label: 'Multimodal', note: 'Only what the work needs' },
      { label: 'Build and wire', note: 'On real or synthetic data' },
    ],
    notes: 'The skill builds the prototype on the AI design system with a working agent panel.',
  },
  // 29
  {
    chapter: 'Build',
    kind: 'list',
    kicker: 'Prototype rules',
    title: 'Build it on the real foundation',
    items: [
      'Use the design system, not new components',
      'Run on real or labelled synthetic data',
      'Wire one golden path end to end',
      'Include one failure and one rejection',
      'Mark every AI output',
    ],
    notes: 'A prototype that only works on the happy path cannot be tested honestly.',
  },
  // 30
  {
    chapter: 'Build',
    kind: 'grid',
    kicker: 'Data',
    title: 'Ground the prototype in believable data',
    columns: 2,
    items: [
      { title: 'Public data', text: 'Real volumes and patterns, such as city service requests and tree registers.', meta: 'Public' },
      { title: 'Synthetic data', text: 'Fills the gaps so every screen has content. Always labelled as synthetic.', meta: 'Synthetic' },
    ],
    notes: 'The kit includes ready datasets for the practice challenges.',
  },
  // 31
  {
    chapter: 'Build',
    kind: 'statement',
    kicker: 'Done means',
    title: 'Someone outside the team can finish the main task.',
    body: 'Without help, on real data, with a failure along the way.',
    notes: 'That is the bar before validation.',
  },
  // 32
  {
    chapter: 'Build',
    kind: 'table',
    kicker: 'Chapter 8 · Validate and test',
    title: 'The pattern lens: guardrails with evidence',
    columns: ['Group', 'Asks', 'Example check'],
    rows: [
      ['Purpose', 'Are we building the right thing?', 'Can you state the problem without mentioning AI?'],
      ['Control', 'Are people in charge?', 'Can every agent action be undone or reviewed?'],
      ['Truth', 'Can people rely on it?', 'Does every answer show its source?'],
      ['Care', 'Is it safe and fair?', 'Did you test it with a hidden or missing field?'],
    ],
    notes: 'Every pass needs evidence. Test the risky ones for real.',
  },
  // 33
  {
    chapter: 'Build',
    kind: 'grid',
    kicker: 'The experience lens',
    title: 'Evaluate quality on four dimensions',
    columns: 4,
    items: [
      { title: 'Functional', text: 'Does it do the right things, correctly?' },
      { title: 'Technical', text: 'Is it fast, stable and grounded?' },
      { title: 'Behavioural', text: 'Does it act within its scope and autonomy?' },
      { title: 'Experience', text: 'Is it easy, calm and trusted?' },
    ],
    notes: 'Use the quality evaluation template and the experience bar tool.',
  },
  // 34
  {
    chapter: 'Build',
    kind: 'statement',
    tone: 'ink',
    kicker: 'Activity 2',
    title: 'Write one hypothesis and test it with three people.',
    body: 'We believe this agent will move this metric for this person. We will know when we see this.',
    notes: 'A short script, three people, one measurable result.',
  },
  // 35
  {
    chapter: 'Close',
    kind: 'list',
    kicker: 'Take away',
    title: 'What to do on Monday',
    items: [
      'Frame quickly: one problem, one baseline',
      'Pick the simplest AI per need',
      'Write the narrative before any screen',
      'Design failure as carefully as success',
      'Validate with evidence and people',
    ],
    notes: 'Point to the handbook and the Experience Kit for everything shown today.',
  },
  // 36
  {
    chapter: 'Close',
    kind: 'statement',
    tone: 'ink',
    kicker: 'Agent Experience Design Handbook',
    title: 'Agents people love and trust.',
    body: 'Every step, skill, prompt and template from today lives in the handbook.',
    notes: 'Thank the room and take questions.',
  },
]
