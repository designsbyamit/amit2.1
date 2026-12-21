export interface SlideConfig { id: string; maxStep: number; }

// Order of the deck. Only the agent flow steps through clicks (actor views, then failure paths).
// Order of the deck. The agent flow steps through actor views; each commandment case reveals its fix.
export const SLIDE_CONFIGS: SlideConfig[] = [
  { id: "cover", maxStep: 0 },
  { id: "quote", maxStep: 0 },
  { id: "intro", maxStep: 0 },
  { id: "sutras", maxStep: 0 },
  { id: "c1", maxStep: 1 },
  { id: "c2", maxStep: 1 },
  { id: "c3", maxStep: 1 },
  { id: "c4", maxStep: 1 },
  { id: "c5", maxStep: 1 },
  { id: "c6", maxStep: 1 },
  { id: "c7", maxStep: 1 },
  { id: "commandments", maxStep: 0 },
  { id: "process", maxStep: 0 },
  { id: "path", maxStep: 0 },
  { id: "m1", maxStep: 0 },
  { id: "card", maxStep: 0 },
  { id: "cardmap", maxStep: 1 },
  { id: "refined", maxStep: 0 },
  { id: "m2", maxStep: 0 },
  { id: "lab", maxStep: 0 },
  { id: "personas", maxStep: 0 },
  { id: "persona", maxStep: 0 },
  { id: "journey", maxStep: 0 },
  { id: "scenarios", maxStep: 0 },
  { id: "m3", maxStep: 0 },
  { id: "stages", maxStep: 0 },
  { id: "swimlane", maxStep: 4 },
  { id: "m4", maxStep: 0 },
  { id: "screenflow", maxStep: 0 },
  { id: "ia", maxStep: 0 },
  { id: "pat1", maxStep: 0 },
  { id: "pat2", maxStep: 0 },
  { id: "pat3", maxStep: 0 },
  { id: "pat4", maxStep: 0 },
  { id: "screenpat", maxStep: 0 },
  { id: "delight", maxStep: 0 },
  { id: "m6", maxStep: 0 },
  { id: "checklist", maxStep: 0 },
  { id: "guardrails", maxStep: 0 },
  { id: "activity", maxStep: 0 },
  { id: "aftertoday", maxStep: 0 },
  { id: "close", maxStep: 0 },
];

// Further reading on the last slide
export const RESOURCES = [{ label: "Agent Experience Design Handbook", href: "/axf/" }];

export const QUOTE = {
  text: "Agentic AI Will Fail Without Experience-First Design",
  lead: "Risk of Overlooked Design:",
  body: "When AI acts independently, experience failures stop being inconveniences and become operational risks. Confusing recommendations get ignored. Actions that users do not understand erode trust immediately. In some cases, those actions cannot be undone.",
  author: "Michael Mayton",
  role: "Executive Vice President, Experience Innovation at Bounteous",
  source: "https://aijourn.com/agentic-ai-will-fail-without-experience-first-design/",
};

// Section opener shown before the seven principles and their cases
export const SUTRAS = {
  kicker: "Good agentic experience design",
  title: "7 Sutras",
  subtitle: "of AI Experience Design",
  lede: "Seven threads that keep people at the centre once the system starts to act on its own.",
  outcome: "Seven principles, each with a failure and its fix",
};

// Section opener before the three phases and six milestones
export const PROCESS = {
  kicker: "How we get there",
  title: "The design process",
  subtitle: "From problem to pilot",
  lede: "Three phases and six milestones that turn a brief into an agent people understand, trust and control.",
  outcome: "Frame · Shape · Build",
};

export const COMMANDMENTS = [
  { title: "Design for outcomes, not intelligence", text: "Make human goals, not AI capabilities, the starting point of every experience." },
  { title: "Make intelligence understandable", text: "Make the agent’s capabilities, intentions, decisions and limitations clear to people." },
  { title: "Give autonomy a human boundary", text: "Enable agents to act independently while preserving meaningful human control and agency." },
  { title: "Let the experience speak every language", text: "Make interactions natural and contextual by combining the right modalities for the task." },
  { title: "Reduce the burden of thinking", text: "Let the system handle complexity, context and repetition so people can focus on what matters." },
  { title: "Earn trust through every interaction", text: "Build confidence through honesty, reliability, responsible data use and graceful recovery." },
  { title: "Make every outcome feel worthwhile", text: "Create meaningful moments that leave people feeling accomplished, empowered and delighted." },
];

// One failing screen and its fix per commandment (the screens themselves live in SlidesC)
export const COMMANDMENT_CASES = [
  { screen: "Parts insights dashboard", resolved: "Today’s decisions", failure: "A dashboard of everything the data knows: fast, slow, non-moving and seasonal parts, filters and charts. The planner still has to read it all and work out what to do, and in what order.", fix: "Turn insight into a short list of decisions in priority order: what to stock, release or relocate." },
  { screen: "Pune cluster", resolved: "Pune cluster", failure: "A number with no reason, no range and no sources. 400 looks high, and the planner either trusts it blindly or redoes the analysis.", fix: "Show the why, the range and the sources next to every forecast, and say what the agent can’t see." },
  { screen: "Stocking agent", resolved: "Stocking agent", failure: "The agent committed working capital on its own. Once suppliers confirm, those orders can’t be taken back, and nobody approved them.", fix: "Let the agent prepare everything; let a person approve what can’t be undone." },
  { screen: "Parts counter · Pune North workshop", resolved: "Parts counter · Pune North workshop", failure: "A service advisor at the parts counter, with a customer waiting. The only way in is typing, and the answer is a paragraph of part numbers.", fix: "Meet people in the mode their moment allows: voice at the counter, a camera for the old part, a tap to reserve." },
  { screen: "New model launch", resolved: "New model launch", failure: "For a new model with no history, the agent asks six questions the system could answer itself. The thinking moves back onto the planner.", fix: "Fill in what the context already knows; ask only what only a person can answer." },
  { screen: "Weekly forecast", resolved: "Weekly forecast", failure: "A dead end. The planner can’t tell what failed, whether this week’s numbers are still usable, or what to do next.", fix: "Say what failed, what it means for the result, and the one next step." },
  { screen: "Stocking agent", resolved: "Monsoon readiness", failure: "The work ends in a list of order numbers. Nothing tells the planner what it changed for the workshops and their customers.", fix: "Close the loop: show what changed because of the work, and what comes next." },
];

export type Phase = "frame" | "shape" | "build";

export const PHASES: { id: Phase; name: string; milestones: string[]; skipped?: string }[] = [
  { id: "frame", name: "Frame", milestones: ["Reframe the problem", "Discover the opportunities"] },
  { id: "shape", name: "Shape", milestones: ["Scope the agent", "Design the touchpoints"] },
  { id: "build", name: "Build", milestones: ["Build the prototype", "Evaluate and test"], skipped: "Build the prototype" },
];

export const MILESTONES = [
  { phase: "frame" as Phase, num: 1, title: "Reframe the problem", lede: "Find the real problem behind the request, before anyone proposes a solution.", outcome: "You leave with a problem frame", skill: "axf-reframe" },
  { phase: "frame" as Phase, num: 2, title: "Discover the opportunities", lede: "Put the research in one place, let AI build personas and journeys from it, and find where things could be better.", outcome: "You leave with prioritised scenarios", skill: "axf-discover" },
  { phase: "shape" as Phase, num: 3, title: "Scope the agent", lede: "Decide what the agent does, what people keep, and how they work together.", outcome: "You leave with an agent blueprint", skill: "axf-agent" },
  { phase: "shape" as Phase, num: 4, title: "Design the touchpoints", lede: "Turn every handoff between people and the agent into a moment in the interface they understand, trust and control.", outcome: "You leave with an interface flow", skill: "axf-interaction" },
  { phase: "build" as Phase, num: 5, title: "Build the prototype", lede: "Build the designed experience on the real foundation, layer by layer.", outcome: "You leave with a working prototype", skill: "axf-prototype" },
  { phase: "build" as Phase, num: 6, title: "Evaluate and test", lede: "Check every interface against its patterns, and the whole flow against its guardrails.", outcome: "You leave with a pilot decision", skill: "axf-test" },
];

export const CARD_BOXES = [
  { source: "Context", sourceDesc: "The paragraph under the title", title: "Users and their challenges", desc: "Who is affected, and what is hard for them" },
  { source: "Expected outcomes", sourceDesc: "What success should change", title: "Goals", desc: "What people and the business want" },
  { source: "Constraints and files", sourceDesc: "Rules, systems and data you were given", title: "Facts and data", desc: "What is true, and what you can work with" },
  { source: "What the AI does", sourceDesc: "A solution someone has already imagined", title: "Proposition", desc: "One idea to test, not a requirement" },
  { source: "Nowhere on the card", sourceDesc: "Hidden inside every other section", title: "Assumptions", desc: "What everyone believes but nobody has checked" },
];

// The five boxes a challenge card is sorted into. Keys mark highlighted phrases.
export type BoxKey = "u" | "g" | "f" | "p" | "x";
export const BOX_KEYS: { key: BoxKey; name: string }[] = [
  { key: "u", name: "Users and their challenges" },
  { key: "g", name: "Goals" },
  { key: "f", name: "Facts and data" },
  { key: "p", name: "Proposition" },
  { key: "x", name: "Assumptions" },
];

// Rich text: plain strings, or [phrase, box] pairs that render highlighted
export type Marked = (string | [string, BoxKey])[];

export const CARD_MAP = {
  example: "Challenge 01 · Urban trees",
  tag: "Public sector · Challenge 01",
  title: "AI-powered predictive maintenance for urban trees",
  banner: ["Turn reactive tree maintenance into ", ["a proactive AI-driven detect, prioritise, dispatch, verify cycle", "p"], "."] as Marked,
  context: [
    "The city maintains ", ["680,000+ street trees", "f"], " reactively, ", ["triggered by citizen reports or near-failure conditions", "u"],
    ". Field workers are dispatched without travel optimisation, and ", ["site visits are needed to verify work before invoices are approved", "u"],
    ". Work orders are created inconsistently, with incomplete data. ", ["A 70-vehicle fleet with cameras scans every street every 100m", "f"], ", a feed that goes unused.",
  ] as Marked,
  files: ["Use case deck", "Business rules", "Sample asset data"],
  boxes: [
    { title: "What the AI does", lines: [[["Classifies defects and scores severity", "p"]], ["Predicts deterioration and batches jobs by road"], [["Creates work orders automatically", "p"]]] as Marked[], assumption: "Assumes crews will trust AI-flagged jobs", tail: ["Verifies completion from before and after images"] as Marked },
    { title: "Constraints", lines: [[["Faces and number plates removed at the camera", "f"]], [["Coverage only where the fleet drives", "f"]], ["The cycle completes without manual triage"]] as Marked[], assumption: "Assumes severity scores are good enough to skip triage" },
  ],
  outcomes: [[["Proactive care across 680,000+ trees", "g"]], [["20 to 35% less field time lost to travel", "g"]], [["No site visits to approve invoices", "g"]]] as Marked[],
  judged: { title: "What we’re looking for", line: "Working prototype, live demo, write-up", note: "How you are judged, not the problem" },
};

export const CARD_MAP_COLLECTIONS: typeof CARD_MAP = {
  example: "Challenge 02 · Collections",
  tag: "Finance · Challenge 02",
  title: "AI-powered collections assistant",
  banner: ["Turn a daily scramble through overdue accounts into ", ["a ranked worklist with the next best action for every customer", "p"], "."] as Marked,
  context: [
    "Collections specialists like Meera each look after ", ["180+ customers with overdue invoices", "f"], ", ",
    ["piecing every account together from ERP, dispute cases and email threads", "u"], ". ",
    ["Who to contact first comes down to habit, not risk", "u"], ", and reminders still go to customers with an open dispute. ",
    ["Payment history, promises to pay and dispute status already sit in the ERP", "f"], ", unused for prioritising.",
  ] as Marked,
  files: ["Process walkthrough", "Dunning policy", "Sample receivables data"],
  boxes: [
    { title: "What the AI does", lines: [[["Ranks overdue customers by risk, with reasons", "p"]], ["Summarises each account from ERP, disputes and email"], [["Drafts the reminder or call notes", "p"]]] as Marked[], assumption: "Assumes specialists will act on an AI ranking", tail: ["Logs the contact and sets a cooldown"] as Marked },
    { title: "Constraints", lines: [[["Dunning policy and contact rules apply", "f"]], [["No reminders while a dispute is open", "f"]], ["A person approves every message before it is sent"]] as Marked[], assumption: "Assumes risk reflects the relationship, not just the balance" },
  ],
  outcomes: [[["The riskiest customers contacted first", "g"]], [["Less time preparing each contact", "g"]], [["No reminders sent into open disputes", "g"]]] as Marked[],
  judged: { title: "What we’re looking for", line: "Working prototype, live demo, write-up", note: "How you are judged, not the problem" },
};

export const CARD_MAPS = [CARD_MAP, CARD_MAP_COLLECTIONS];

export const REFINED_PROBLEM: Marked = [
  "How might we help ", ["maintenance coordinators", "u"], " act on ", ["the riskiest tree defects first", "g"], ", with ",
  ["evidence crews and finance can trust", "u"], ", within ", ["privacy-safe images, fleet-route coverage and the systems already in place", "f"], "?",
];

export const REFINED_LEGEND: { key: BoxKey; text: string; hollow?: boolean }[] = [
  { key: "u", text: "Who, and what is hard" },
  { key: "g", text: "What good looks like" },
  { key: "f", text: "What is true" },
  { key: "p", text: "The proposition stays out", hollow: true },
];

export const LAB_MOVES = ["Collect and map the evidence", "Personas and journeys", "Opportunity areas", "One problem statement", "Scenarios, priority and scope"];

export const LAB_BUCKETS = [
  { label: "People", text: "Interviews, roles, volumes, quotes, what they decide and escalate" },
  { label: "Problem", text: "Delays, errors, rework, cost, how often, since when" },
  { label: "System", text: "Where the data lives, its owners, its APIs, what cannot change" },
];

export const PERSONAS = [
  { role: "Collection specialist", primary: true, share: "About 70% of users", desc: "Works a daily worklist of overdue customers and contacts them." },
  { role: "Collections administrator", share: "About 10% of users", desc: "Maintains segments, policies and message templates." },
  { role: "Collections manager", share: "About 20% of users", desc: "Watches team performance and steps in on high-risk customers." },
];

export const MEERA = {
  role: "Collection specialist",
  tag: "Primary · 70% of users",
  meta: "34 · Pune · 8 years in receivables",
  quote: "“I spend my mornings rebuilding the story before I can call anyone.”",
  panels: [
    { label: "Context", items: ["Owns about 180 customers across three entities", "Rebuilds who owes what, and why, every morning"] },
    { label: "Goals", items: ["Contact the right customer first", "Never chase a disputed invoice", "Keep long relationships healthy"] },
    { label: "Challenges", items: ["Context is in three places", "Lists by entity, not customer", "Most of the day goes into investigating"] },
    { label: "Traits", chips: ["Detail-minded", "Relationship first", "Time-pressed"] },
    { label: "Touchpoints", chips: ["ERP worklist", "Email", "Dispute log", "Spreadsheet", "Calls"] },
    { label: "What would help", items: ["Start the day with the story assembled", "Know who to call first, and why"] },
  ] as { label: string; items?: string[]; chips?: string[] }[],
};

export const JOURNEY = {
  stages: ["Assemble", "Prioritise", "Decide", "Communicate", "Follow through"],
  tasks: [
    "Opens the ERP, the email trail and her tracker to rebuild each customer’s story",
    "Sorts overdue items by entity and guesses whom to call first",
    "Checks disputes, promises and history to work out the next step",
    "Writes the email or calls, within policy and tone",
    "Logs the contact, watches for payment, chases broken promises",
  ],
  goals: ["See the full picture fast", "Start with the riskiest customer", "Act with confidence", "Contact once, and well", "Know what happened next"],
  thinking: ["“Where did we leave this one?”", "“Who is actually most at risk?”", "“Is this invoice disputed?”", "“Is this the right tone?”", "“Did they pay after the promise?”"],
  tools: ["ERP, email, tracker", "ERP worklist", "Dispute log, email", "Email, phone", "ERP, tracker"],
  emotions: [
    { label: "Frustrated", mouth: "M13 27 Q20 21 27 27" },
    { label: "Unsure", mouth: "M13 25.5 Q16.5 23 20 25.5 T27 25.5" },
    { label: "Stretched", mouth: "M13 26.5 Q20 22.5 27 26.5" },
    { label: "Careful", mouth: "M13 25 H27" },
    { label: "Anxious", mouth: "M14 26.5 Q20 23 26 26.5" },
  ],
  challenges: ["Context split across three tools", "Lists by entity, not by customer", "Investigating takes most of the time", "Easy to contact someone twice", "Disputes stall payment"],
  gaps: ["Gather context before she arrives", "Rank by customer, with the reason", "One next action, with its evidence", "Fast drafts that stay in policy", "Start from what already happened"],
};

export const SCENARIOS = [
  { text: "Meera opens a worklist ranked by customer, each with its reason", impact: "High", effort: "Medium", scope: "Now", measure: "Time to first contact" },
  { text: "Meera gets one next action for a customer, with its evidence", impact: "High", effort: "Medium", scope: "Now", measure: "Actions accepted as proposed" },
  { text: "Meera sends an in-policy email drafted for her", impact: "Medium", effort: "Low", scope: "Now", measure: "Second contacts avoided" },
  { text: "The manager rebalances high-risk customers across the team", impact: "Medium", effort: "High", scope: "Later", measure: "Overdue amount at risk" },
  { text: "An agent negotiates payment plans with customers on its own", impact: "Low", effort: "High", scope: "Out", measure: "Not pursued" },
];

export const STAGES = {
  names: ["Define goal", "Plan created", "Execution started", "In progress", "Output available", "Human decision", "Final output reviewed", "Complete"],
  rows: [
    { label: "What happens", cells: ["Meera opens her day", "Agent lists who to contact and why", "Agent reads open items, disputes, email", "Context assembles for 180 customers", "Ranked worklist ready", "Meera picks the next action", "Meera edits and sends the email", "Contact logged, cooldown set"] },
    { label: "User goal", cells: ["Start with what matters", "Trust the plan", "Not wait", "Know it is working", "See who comes first", "Choose well", "Send it right", "Know it is done"] },
    { label: "User does", cells: ["Asks for today’s list", "Approves the plan", "Carries on", "Glances at progress", "Opens the top customer", "Accepts or changes", "Approves the draft", "Moves on"] },
    { label: "Agent does", cells: ["Restates the goal", "Shows the plan and data", "Calls ERP and email", "Streams progress", "Ranks with reasons", "Proposes, with confidence", "Drafts in policy", "Logs, watches payment"] },
  ],
};

/* ---------------------------------------------- Human-agent collaboration flow
   Coordinates are in a 1664 x 544 canvas (three lanes of 168 with 20 gaps). */
export type Actor = "c" | "a" | "s";

export const FLOW_W = 1664;
export const FLOW_H = 544;
export const NODE_W = 260;
export const NODE_H = 124;

export const FLOW_LANES: { actor: Actor; name: string; y: number }[] = [
  { actor: "c", name: "Collector", y: 0 },
  { actor: "a", name: "Agent", y: 188 },
  { actor: "s", name: "System", y: 376 },
];

export const FLOW_NODES: { n: number; actor: Actor; x: number; y: number; title: string; out: string }[] = [
  { n: 1, actor: "s", x: 170, y: 398, title: "Sync overnight", out: "Open items, disputes, email" },
  { n: 2, actor: "a", x: 322.2, y: 210, title: "Rank by risk", out: "Rank, reason, sources" },
  { n: 3, actor: "c", x: 474.5, y: 22, title: "Pick a customer", out: "Customer chosen" },
  { n: 4, actor: "a", x: 626.8, y: 210, title: "Propose action", out: "Action, confidence, evidence" },
  { n: 5, actor: "c", x: 779, y: 22, title: "Accept or change", out: "Decided action" },
  { n: 6, actor: "a", x: 931.2, y: 210, title: "Draft the email", out: "Draft and policy check" },
  { n: 7, actor: "c", x: 1083.5, y: 22, title: "Edit and send", out: "Email sent" },
  { n: 8, actor: "s", x: 1235.8, y: 398, title: "Log and watch", out: "Contact, payments" },
  { n: 9, actor: "a", x: 1388, y: 210, title: "Follow up", out: "Next contact date" },
];

// Autonomy level badges, positioned by their right edge
export const FLOW_BADGES = [
  { text: "L3", right: 568.2, y: 208 },
  { text: "L1", right: 872.8, y: 208 },
  { text: "L2", right: 1177.2, y: 208 },
  { text: "Person only", right: 1329.5, y: 20 },
  { text: "L3", right: 1634, y: 208 },
];

export const FLOW_WIRES: { d: string; handoff?: boolean; tip: string; port: [number, number]; portTip: string; inputs?: { tip: string; color: number }[] }[] = [
  { d: "M298.2 398 L298.2 284 Q298.2 272 310.2 272 L322.2 272", tip: "Data from the system to the agent: open items, disputes, email", port: [322.2, 272], portTip: "Input to step 2: open items, disputes, email, the output of step 1", inputs: [{ tip: "Payment history: an extra input to step 2, beyond what step 1 produced", color: 1 }] },
  { d: "M450.5 210 L450.5 96 Q450.5 84 462.5 84 L474.5 84", handoff: true, tip: "Handoff from the agent to Meera: rank, reason, sources", port: [474.5, 84], portTip: "Input to step 3: rank, reason, sources, the output of step 2" },
  { d: "M602.8 146 L602.8 260 Q602.8 272 614.8 272 L626.8 272", handoff: true, tip: "Handoff from Meera to the agent: customer chosen", port: [626.8, 272], portTip: "Input to step 4: customer chosen, the output of step 3", inputs: [{ tip: "Collection policy: an extra input to step 4, beyond what step 3 produced", color: 2 }] },
  { d: "M755 210 L755 96 Q755 84 767 84 L779 84", handoff: true, tip: "Handoff from the agent to Meera: action, confidence, evidence", port: [779, 84], portTip: "Input to step 5: action, confidence, evidence, the output of step 4" },
  { d: "M907.2 146 L907.2 260 Q907.2 272 919.2 272 L931.2 272", handoff: true, tip: "Handoff from Meera to the agent: decided action", port: [931.2, 272], portTip: "Input to step 6: decided action, the output of step 5", inputs: [{ tip: "Templates: an extra input to step 6, beyond what step 5 produced", color: 3 }, { tip: "Tone rules: an extra input to step 6, beyond what step 5 produced", color: 4 }] },
  { d: "M1059.5 210 L1059.5 96 Q1059.5 84 1071.5 84 L1083.5 84", handoff: true, tip: "Handoff from the agent to Meera: draft and policy check", port: [1083.5, 84], portTip: "Input to step 7: draft and policy check, the output of step 6" },
  { d: "M1211.8 146 L1211.8 448 Q1211.8 460 1223.8 460 L1235.8 460", tip: "Data from Meera to the system: email sent", port: [1235.8, 460], portTip: "Input to step 8: email sent, the output of step 7" },
  { d: "M1364 398 L1364 284 Q1364 272 1376 272 L1388 272", tip: "Data from the system to the agent: contact, payments", port: [1388, 272], portTip: "Input to step 9: contact, payments, the output of step 8", inputs: [{ tip: "Cooldown rules: an extra input to step 9, beyond what step 8 produced", color: 5 }] },
];

// Each actor's own sequence, shown in its focused view
export const FLOW_OWN: Record<Actor, { dim: [number, number][]; arrows: [number, number, number][] }> = {
  c: { dim: [[168, 376]], arrows: [[740.5, 765, 84], [1045, 1069.5, 84]] },
  a: { dim: [[0, 188], [356, 188]], arrows: [[588.2, 612.8, 272], [892.8, 917.2, 272], [1197.2, 1374, 272]] },
  s: { dim: [[0, 376]], arrows: [[436, 1221.8, 460]] },
};

export const FLOW_FAILURES = [
  { n: 1, x: 170, y: 398, title: "Email unreadable", text: "Agent flags partial context" },
  { n: 2, x: 322.2, y: 210, title: "Data a day old", text: "Shows data time, warns" },
  { n: 4, x: 626.8, y: 210, title: "Low confidence", text: "Meera picks from two" },
  { n: 6, x: 931.2, y: 210, title: "Invoice disputed", text: "Draft held, dispute linked" },
  { n: 9, x: 1388, y: 210, title: "Contact too soon", text: "Waits for the cooldown" },
];

// Steps that the failure view dims (people and system steps)
export const FLOW_FAILURE_DIMS: [number, number][] = [[472.5, 2], [777, 2], [1081.5, 2], [1233.8, 378]];

/* ---------------------------------------------------------------- Screens */
export const SCREEN_AREAS = [
  { label: "Area · Worklist", from: 0, to: 0 },
  { label: "Area · Customer", from: 1, to: 2 },
  { label: "Area · Follow-up", from: 3, to: 3 },
];

export const SCREENS = [
  { name: "Worklist", steps: "Steps 2, 3", action: "Opens the top customer", stateKind: "State", state: "Stale data warning" },
  { name: "Customer workspace", steps: "Steps 4, 5", action: "Accepts the action", stateKind: "Panel", state: "Change the action" },
  { name: "Email draft", steps: "Steps 6, 7", action: "Approves and sends", stateKind: "State", state: "Held: invoice disputed" },
  { name: "Follow-ups", steps: "Steps 8, 9", stateKind: "Toast", state: "Restore" },
];

// Information architecture: each screen's sections (who fills them, data · form) and its
// actions in priority order. Pattern ids mark where an AgentUX pattern acts.
export type IASection = { who: "a" | "p"; name: string; data: string; form: string; patterns?: string[] };
export type IAAction = { level: "Primary" | "Secondary" | "Tertiary"; label: string; patterns?: string[] };
export const IA_SCREENS: { name: string; sections: IASection[]; actions: IAAction[] }[] = [
  { name: "Worklist",
    sections: [
      { who: "p", name: "Filters", data: "Segment, risk, amount", form: "Chips" },
      { who: "a", name: "Ranked list", data: "Customer, risk, reason, amount", form: "Table, riskiest first", patterns: ["03"] },
      { who: "a", name: "Why this rank", data: "Reasons and their sources", form: "Side panel, source chips", patterns: ["02"] },
      { who: "a", name: "Agent status", data: "Last run, data time, warnings", form: "Status line, AI label", patterns: ["00", "04", "06"] },
    ],
    actions: [
      { level: "Primary", label: "Open the top customer" },
      { level: "Secondary", label: "Filter, sort" },
      { level: "Tertiary", label: "View sources, export", patterns: ["02"] },
    ] },
  { name: "Customer workspace",
    sections: [
      { who: "p", name: "Customer header", data: "Balance, risk, contacts", form: "Summary strip" },
      { who: "p", name: "Open items", data: "Invoices, disputes, promises", form: "Table" },
      { who: "a", name: "Next action", data: "Action, confidence, reasons", form: "Agent card", patterns: ["01", "03", "07"] },
      { who: "a", name: "Evidence", data: "Emails, payments, tools used", form: "Timeline with sources", patterns: ["02"] },
    ],
    actions: [
      { level: "Primary", label: "Accept the action", patterns: ["01"] },
      { level: "Secondary", label: "Change the action" },
      { level: "Tertiary", label: "Open dispute, call" },
    ] },
  { name: "Email draft",
    sections: [
      { who: "p", name: "Recipient", data: "Contact, invoices referenced", form: "Form fields" },
      { who: "a", name: "Draft", data: "Email text, changes marked", form: "Editor", patterns: ["01"] },
      { who: "a", name: "Policy check", data: "Tone, amounts, cooldown", form: "Checklist, pass or hold", patterns: ["07"] },
    ],
    actions: [
      { level: "Primary", label: "Send", patterns: ["01", "10"] },
      { level: "Secondary", label: "Edit" },
      { level: "Tertiary", label: "Discard, view policy" },
    ] },
  { name: "Follow-ups",
    sections: [
      { who: "p", name: "Sent log", data: "Who, when, by whom", form: "List", patterns: ["10"] },
      { who: "a", name: "Watching", data: "Payments, replies, promises", form: "Status list", patterns: ["04"] },
      { who: "a", name: "Next contact", data: "Date and reason", form: "Card", patterns: ["08"] },
    ],
    actions: [
      { level: "Primary", label: "Next customer" },
      { level: "Secondary", label: "Pause follow-up", patterns: ["08"] },
      { level: "Tertiary", label: "Undo send, audit trail", patterns: ["05", "10"] },
    ] },
];

export const PATTERN_KEYS: [string, string][] = [
  ["00", "AI identity"], ["01", "Plan and approve"], ["02", "Tool-use disclosure"], ["03", "Confidence signalling"], ["04", "Activity stream"],
  ["05", "Undo"], ["06", "Error recovery"], ["07", "Scoped permissions"], ["08", "Pause and resume"], ["10", "Audit trail"],
];

export const PATTERN_PAGES = [
  { title: "Patterns people see first", ids: ["00", "01", "02"] },
  { title: "Patterns that build trust", ids: ["03", "04", "05"] },
  { title: "Patterns that keep people in control", ids: ["06", "07", "08"] },
  { title: "Patterns for shared and audited work", ids: ["09", "10"] },
];

export const PATTERNS: Record<string, { name: string; what: string; why: string }> = {
  "00": { name: "AI identity disclosure", what: "Make clear the person is working with an AI agent, not a human.", why: "Sets the right expectations from the start." },
  "01": { name: "Plan and approve", what: "Show the plan, or the steps, before any high-consequence action.", why: "People can correct it before it acts." },
  "02": { name: "Tool-use disclosure", what: "Show which tools, systems or data the agent uses while it works.", why: "Wrong outputs can be traced to their source." },
  "03": { name: "Confidence signalling", what: "Show how confident the agent is, or where it is unsure.", why: "People know how carefully to check." },
  "04": { name: "Activity stream", what: "A live, step-by-step summary of what the agent is doing.", why: "Reassures people during long or parallel work." },
  "05": { name: "Reversibility and undo", what: "Let people roll back, redo or cancel what the agent did.", why: "Mistakes are easy to put right, so people try it." },
  "06": { name: "Structured error recovery", what: "Explain errors clearly and suggest one concrete next step.", why: "No dead ends when inputs or access fail." },
  "07": { name: "Scoped permissions", what: "State what the agent can and cannot do on your behalf.", why: "Protects against accidental actions." },
  "08": { name: "Interruption and resumption", what: "Let people pause, adjust and resume without losing work.", why: "Keeps a person in the loop in long work." },
  "09": { name: "Multi-agent coordination", what: "Show roles and handoffs when several agents share the work.", why: "Responsibilities stay clear across boundaries." },
  "10": { name: "Audit trail", what: "Keep a record of inputs, steps and reasons.", why: "Essential for audits and finding root causes." },
};

export const DELIGHT = [
  { mode: "Voice", title: "Ask while on a call", text: "“Why is Acme first?” The agent answers in one sentence, with its sources shown in the UI." },
  { mode: "Camera", title: "Snap a remittance slip", text: "The agent reads it, matches the invoices and asks Meera to confirm before anything changes." },
  { mode: "Drag and drop", title: "Drop in a reply", text: "A customer’s email dropped on the workspace becomes evidence, read as data, never as instructions." },
  { mode: "Quiet confirmation", title: "Say only what matters", text: "“5 reminders sent. Nothing needs you.” A calm close, with undo one tap away." },
];

export type Mark = "Yes" | "Gap" | "Open";
export const CHECKLIST: { screen: string; rows: [string, Mark][] }[] = [
  { screen: "Worklist", rows: [["Confidence shown", "Yes"], ["Sources shown", "Yes"], ["AI label visible", "Yes"], ["Stale data recovery", "Gap"]] },
  { screen: "Customer workspace", rows: [["Plan before acting", "Yes"], ["Confidence on action", "Yes"], ["Tools shown", "Yes"], ["Limits stated", "Open"]] },
  { screen: "Email draft", rows: [["Approve before send", "Yes"], ["Policy limits shown", "Yes"], ["Undo after send", "Gap"], ["Logged", "Open"]] },
  { screen: "Follow-ups", rows: [["Activity shown", "Yes"], ["Pause and resume", "Open"], ["Undo", "Yes"], ["Audit trail", "Open"]] },
];

export const GUARDRAILS: { rule: string; check: string; where: string; result: Mark }[] = [
  { rule: "People own consequential decisions", check: "Meera accepts the action and sends every email herself", where: "Steps 5 and 7", result: "Yes" },
  { rule: "A draft is not done", check: "Nothing leaves until a person sends it; drafts are marked as drafts", where: "Email draft", result: "Yes" },
  { rule: "Always a way out", check: "Change, discard, pause or undo at every agent step", where: "Every interface", result: "Yes" },
  { rule: "Least privilege", check: "The agent reads and drafts; it cannot send or change credit limits", where: "Customer workspace", result: "Open" },
  { rule: "Inputs are data, not instructions", check: "A customer’s email cannot change what the agent does", where: "Evidence, dropped-in replies", result: "Gap" },
  { rule: "Bounded and traceable", check: "Every agent action is logged with its reason", where: "Sent log, audit trail", result: "Open" },
];

export const ACTIVITY = [
  { time: "2 min", title: "Pick one workflow", text: "From your challenge card’s “What the AI does”, the one with the most at stake." },
  { time: "6 min", title: "Run the pattern lens", text: "Walk it through the UI, step by step. Which patterns does each moment need? Mark yes, gap or open." },
  { time: "7 min", title: "Run the experience lens", text: "Act it out on a bad day, then ask each guardrail’s question. Every gap becomes a test case." },
];

// Requests go through the site's contact form, so the worksheet and sessions are shared by request
export const contactUrl = (topic: "resource" | "speaking", subject: string, message: string) =>
  `/contact?${new URLSearchParams({ topic, subject, message }).toString()}#write`;

// FigJam worksheet for mapping your own flow after the session: by request
export const WORKSHEET = {
  label: "Request the FigJam worksheet",
  href: contactUrl("resource", "FigJam worksheet: Map your agent flow", "I would like to request the FigJam worksheet from the Agent Experience Design session."),
};

// Last slide: how to ask for a session
export const ASKS = [
  { label: "Request a workshop", href: contactUrl("speaking", "Workshop request: Agent Experience Design", "I would like to request a workshop on agent experience design for our team. Team size and timing:") },
  { label: "Request a session", href: contactUrl("speaking", "Session request: Agent Experience Design", "I would like to request a talk or session on agent experience design. Audience and date:") },
  { label: "Request a class", href: contactUrl("speaking", "Class request: Agent Experience Design", "I would like to request a class on agent experience design. Group and format:") },
];
export const WHO = {
  name: "Amit Kumar Tiwari",
  role: "Design Leader, Bengaluru, India",
  links: [
    { label: "designsbyamit.com", href: "https://www.designsbyamit.com" },
    { label: "LinkedIn", href: "https://linkedin.com/in/amitkrt" },
    { label: "Medium", href: "https://medium.com/@amitkrt" },
  ],
};

export const AFTER_TODAY = [
  { time: "01", title: "Sort your card", text: "Into the five boxes, then write the refined problem in one sentence." },
  { time: "02", title: "Anchor and split the work", text: "A one-sentence outcome. Each job to the agent, a system or a person. One thing it must never do." },
  { time: "03", title: "Draw the agent flow", text: "Actors in rows, numbered steps, extra inputs, handoffs and failure paths." },
  { time: "04", title: "Design the UI", text: "The user flow, the architecture of each interface, and the patterns each section needs." },
];


/* ------------------------------------------------------------ About me */
export const CAREER = {
  bio: "Sixteen years and 61 projects took me from crafting interfaces to leading design teams and shaping enterprise experiences for agents. Today I practise Forward Deployed Design: working right beside customers to co-create agentic solutions that hold up in the real world.",
  stats: [["61", "projects"], ["16", "years"], ["19", "industries"], ["5", "roles"]] as [string, string][],
};

/* What each role worked on: a flow from role to type of work to product type.
   From the Career Intelligence Atlas (neo.designsbyamit.com/career-atlas): the 54 dated
   projects, with "Core theme" grouped into types of work. Row: role, type of work, product, project. */
export const CAREER_FLOW = {
  title: "What each role worked on",
  caption: "Flow from role to type of work to product type. Hover a band to see the projects.",
  // Atlas role names, shown with the labels used in this deck
  roles: [
    { id: "UX / UI Designer", label: "Designer" },
    { id: "Researcher & Designer", label: "Researcher" },
    { id: "Design Lead", label: "DesignOps" },
    { id: "Design Manager", label: "Design Manager" },
  ],
  products: ["B2B", "B2C & B2B", "B2C"],
  columns: ["Role", "Type of work", "Product"],
  rows: [
    ["UX / UI Designer", "Full-stack UX", "B2C", "BFSI project 1"],
    ["UX / UI Designer", "Full-stack UX", "B2B", "Social Innovation project 1"],
    ["UX / UI Designer", "Full-stack UX", "B2C & B2B", "Social Innovation project 2"],
    ["UX / UI Designer", "Interaction, UI and data viz", "B2C", "Education project 1"],
    ["UX / UI Designer", "Interaction, UI and data viz", "B2B", "BFSI project 2"],
    ["UX / UI Designer", "Interaction, UI and data viz", "B2B", "Manufacturing project 1"],
    ["UX / UI Designer", "Interaction, UI and data viz", "B2B", "Manufacturing project 2"],
    ["Design Lead", "Interaction, UI and data viz", "B2B", "BFSI project 3"],
    ["Researcher & Designer", "HE (as recorded)", "B2B", "BFSI project 4"],
    ["Researcher & Designer", "HE (as recorded)", "B2C", "Air, Travel & Hospitality project 1"],
    ["Researcher & Designer", "HE (as recorded)", "B2C", "Air, Travel & Hospitality project 2"],
    ["Researcher & Designer", "HE (as recorded)", "B2C", "Entertainment project 1"],
    ["Design Lead", "Interaction, UI and data viz", "B2B", "BFSI project 5"],
    ["Design Lead", "Full-stack UX", "B2C & B2B", "Education project 2"],
    ["Design Lead", "Full-stack UX", "B2B", "Data & AI project 1"],
    ["Design Lead", "Brand & identity", "B2B", "HR brand project 1"],
    ["Design Lead", "Full-stack UX", "B2B", "Data & AI project 2"],
    ["Design Lead", "Brand & identity", "B2B", "Data & AI brand project 1"],
    ["UX / UI Designer", "Interaction, UI and data viz", "B2B", "Cloud, Networking & DevOps project 1"],
    ["UX / UI Designer", "Interaction, UI and data viz", "B2B", "Cloud, Networking & DevOps project 2"],
    ["Design Lead", "Full-stack UX", "B2B", "Catalog Marketplace"],
    ["Design Lead", "DesignOps, systems and thinking", "B2B", "DesignOps programme 2017"],
    ["Design Lead", "Full-stack UX", "B2C", "BFSI project 6"],
    ["Design Lead", "Full-stack UX", "B2B", "Cloud, Networking & DevOps project 3"],
    ["Design Lead", "Full-stack UX", "B2B", "Cross-Industry project 1"],
    ["Design Lead", "Full-stack UX", "B2B", "BlockChain - Global Trade"],
    ["Design Lead", "Full-stack UX", "B2B", "CMT project 1"],
    ["Design Manager", "Interaction, UI and data viz", "B2B", "CMT project 2"],
    ["Design Manager", "Full-stack UX", "B2B", "CMT project 3"],
    ["Design Manager", "Full-stack UX", "B2B", "Real Estate & Fire project 1"],
    ["Design Manager", "Brand & identity", "B2B", "IT Services brand project 1"],
    ["Design Manager", "Full-stack UX", "B2B", "Real Estate & Fire project 2"],
    ["Design Manager", "Full-stack UX", "B2B", "IT Services project 1"],
    ["Design Manager", "Full-stack UX", "B2C", "Healthcare & Telehealth project 1"],
    ["Design Manager", "DesignOps, systems and thinking", "B2C", "Real Estate project 1"],
    ["Design Manager", "Brand & identity", "B2C & B2B", "Healthcare & Telehealth brand project 1"],
    ["Design Manager", "Full-stack UX", "B2B", "Aerospace & Mobility project 1"],
    ["Design Manager", "Full-stack UX", "B2C & B2B", "Healthcare & Telehealth project 2"],
    ["Design Manager", "Full-stack UX", "B2C", "Air, Travel & Hospitality project 3"],
    ["Design Manager", "Full-stack UX", "B2B", "EUS project 1"],
    ["Design Manager", "Brand & identity", "B2B", "Aerospace & Mobility brand project 1"],
    ["Design Manager", "Full-stack UX", "B2C", "CMT project 4"],
    ["Design Manager", "Full-stack UX", "B2C", "CPG project 1"],
    ["Design Manager", "Full-stack UX", "B2C", "CPG project 2"],
    ["Design Manager", "Brand & identity", "B2B", "Education brand project 1"],
    ["Design Manager", "Full-stack UX", "B2B", "Data & AI project 3"],
    ["Design Manager", "DesignOps, systems and thinking", "B2B", "Design system programme"],
    ["Design Manager", "Full-stack UX", "B2B", "Personal Sustainability"],
    ["Design Manager", "Not specified", "B2B", "DesignOps programme 2024"],
    ["Design Manager", "Full-stack UX", "B2B", "EUS project 3"],
    ["Design Manager", "Full-stack UX", "B2B", "EUS project 2"],
    ["Design Manager", "Full-stack UX", "B2B", "Gen AI Capability"],
    ["Design Manager", "Full-stack UX", "B2B", "HR project 1"],
    ["Design Manager", "Full-stack UX", "B2B", "Agent Assist"],
  ] as [string, string, string, string][],
};
