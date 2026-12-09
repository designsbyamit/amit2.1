// Grow · Grow Your AI Acumen. Twelve challenges in four connected flows.
// One running case, a people-operations assistant at a company of 6,000 people, carries through all four flows,
// so each flow builds on the last: frame the problem, shape the architecture, design the behaviour, run it as a system.
// Each challenge trains one kind of thinking, so the ladder is not only about interfaces.

export interface Approach { name: string; how: string; tradeoff: string }
export type Skill = 'Problem solving' | 'Critical thinking' | 'Architecture' | 'Systems thinking' | 'Interaction craft'
export interface Challenge {
  id: string
  title: string
  level: 'Warm-up' | 'Core' | 'Stretch'
  skill: Skill
  minutes: number
  /** What to bring from the previous challenge. */
  carry?: string
  scenario: string
  task: string[]
  constraints: string[]
  reflect: string[]
  approaches: Approach[]
}
export interface ToolkitRef { title: string; note: string; to: string; external?: boolean }
export interface Topic { id: string; step: string; title: string; kicker: string; blurb: string; thinking: string; toolkits: ToolkitRef[]; challenges: Challenge[] }

const CX: ToolkitRef = { title: 'Conversational Design Playbook', note: '', to: '/resources/conversation-experience' }
const AIN: ToolkitRef = { title: 'AI-Native Experience Framework', note: '', to: '/resources/ai-native-patterns' }
const DF: ToolkitRef = { title: 'Dual Fluency', note: '', to: '/resources/dual-fluency' }
const AXF: ToolkitRef = { title: 'Agentic Experience Playbook', note: '', to: '/axf/', external: true }
const AAI: ToolkitRef = { title: 'Agent-Agent Interaction (AAI) Toolkit', note: '', to: '/aai-toolkit/', external: true }

export const topics: Topic[] = [
  {
    id: 'frame', step: '01', title: 'Frame the problem', kicker: 'BEFORE ANY SCREEN',
    thinking: 'Problem solving and critical thinking',
    blurb: 'A company of 6,000 people wants an AI assistant for its people team. Before you design anything, decide what problem is worth solving, whether AI is the right answer, and how you would know it worked.',
    toolkits: [{ ...DF, note: 'For writing the problem in the language of the business, and mapping design measures to business ones.' }],
    challenges: [
      {
        id: 'whose-problem', title: 'Write the problem, not the solution', level: 'Warm-up', skill: 'Problem solving', minutes: 25,
        scenario: 'The people team gets about 4,000 questions a month about leave, payslips and policy. Leadership says: “Build us a chatbot.” That is a solution. Find the problem inside it.',
        task: ['Write the problem three ways: for the employee, for the people team and for the business.', 'Rewrite each until it contains no solution, and no word like “chatbot” or “AI”.', 'List three things you would need to find out before you could trust your own problem statement.'],
        constraints: ['Each statement fits in two sentences.', 'Each names a person, a situation and a cost.'],
        reflect: ['Which statement did you rewrite the most, and what was hiding in it?', 'Whose problem is it, really, and who was not in your list?', 'What would change if the real problem were trust, not speed?'],
        approaches: [
          { name: 'Five whys', how: 'Ask why the question is asked, five times, until you reach a cause you could act on.', tradeoff: 'Gets to root causes quickly; can follow one chain and miss others.' },
          { name: 'Jobs to be done', how: 'Describe the job the person is trying to get done and the situation that triggers it.', tradeoff: 'Keeps the person at the centre; less direct about cost to the business.' },
          { name: 'Problem tree', how: 'Map causes and effects as a tree, then choose the branch worth solving.', tradeoff: 'Shows the system around the problem; takes longer and can become a wall of boxes.' },
        ],
      },
      {
        id: 'is-ai-the-answer', title: 'Is AI the answer?', level: 'Core', skill: 'Critical thinking', minutes: 35,
        carry: 'Your problem statements from the last challenge.',
        scenario: 'You have a problem statement. Four options are on the table: a better FAQ page, a redesigned request form, a human triage desk and an AI assistant.',
        task: ['Choose the criteria you will judge the four options by, and say why those criteria.', 'Rate each option against them, and write the evidence you would need to be sure.', 'Write the conditions under which AI would not be the right answer.'],
        constraints: ['At least one criterion must be about cost of being wrong.', 'You must argue for the option you like least.'],
        reflect: ['Which of your ratings rests on an assumption, not evidence?', 'Did the AI option win because it was best, or because it was the brief?', 'What is the cheapest way to test your top choice this month?'],
        approaches: [
          { name: 'Weighted criteria', how: 'Score each option against weighted criteria and compare totals.', tradeoff: 'Makes trade-offs visible; the weights can be tuned to get the answer you wanted.' },
          { name: 'Pre-mortem', how: 'Assume each option failed a year from now and write why.', tradeoff: 'Surfaces risks early; pessimism can hide what each option does well.' },
          { name: 'Smallest test', how: 'For each option, design the smallest experiment that would prove it wrong.', tradeoff: 'Replaces debate with evidence; some options are hard to test small.' },
        ],
      },
      {
        id: 'success-and-harm', title: 'Define success, and how it could harm', level: 'Stretch', skill: 'Critical thinking', minutes: 40,
        carry: 'The option you chose last time.',
        scenario: 'Leadership will fund the option you chose if you show how you will know it worked. Someone on the team asks quietly: “Who could this make worse off?”',
        task: ['Write three measures: one for the person, one for the people team and one for the business.', 'For each, name how it could be met while the real goal is missed.', 'List who could be harmed or left out, and what you would watch for.'],
        constraints: ['No measure may be “usage” on its own.', 'Each measure names how it will be collected.'],
        reflect: ['Which measure would be easiest to game, and by whom?', 'What did you add to protect people the data does not show?', 'What would make you stop, or change course?'],
        approaches: [
          { name: 'Outcome tree', how: 'Link each business measure down to a behaviour you can observe in the product.', tradeoff: 'Connects design to business language; the links are assumptions until tested.' },
          { name: 'Counter-metrics', how: 'Pair every measure with one that would reveal harm, such as speed with error rate.', tradeoff: 'Guards against gaming; doubles the measuring effort.' },
          { name: 'Stakeholder walk', how: 'Walk each affected group through the system and note where they win and lose.', tradeoff: 'Finds the people the numbers miss; subjective unless you speak to them.' },
        ],
      },
    ],
  },
  {
    id: 'architect', step: '02', title: 'Shape the architecture', kicker: 'WHAT SITS BEHIND THE CHAT',
    thinking: 'Architecture and critical thinking',
    blurb: 'A good answer depends on decisions you cannot see on screen: what the system understands, what it needs to know, what it remembers, which sources it trusts and what it must never see.',
    toolkits: [
      { ...CX, note: 'Intent Design, and Trust & Safety, for what the system understands and how it earns trust.' },
      { ...AIN, note: 'Context Engineering, for deciding what the AI needs to know to do its job.' },
    ],
    challenges: [
      {
        id: 'map-the-intents', title: 'Map the intents', level: 'Warm-up', skill: 'Architecture', minutes: 30,
        carry: 'The problem you chose to solve in flow 01.',
        scenario: 'You have the old help desk logs: what 4,000 people actually typed. Turn raw requests into the structure the system will understand.',
        task: ['Write eight realistic requests in people’s own words, not yours.', 'Group them into the smallest sensible set of intents.', 'For each, note what the person says and what they actually need.'],
        constraints: ['No more than six intents to start.', 'One intent must be “out of scope”, with what happens to it.'],
        reflect: ['Which request fitted two intents, and how did you decide?', 'What did you leave out of scope, and who handles it?', 'How would the map change after a month of real use?'],
        approaches: [
          { name: 'Bottom-up clustering', how: 'Group real messages by similarity, then name the groups.', tradeoff: 'Reflects how people really speak; names can lag behind the business’s own terms.' },
          { name: 'Top-down taxonomy', how: 'Start from the business’s own categories and fit requests into them.', tradeoff: 'Fits existing processes; can force people’s words into categories that are not theirs.' },
          { name: 'Task-first', how: 'Define the handful of tasks people finish with the system, then map requests to them.', tradeoff: 'Ties intents to outcomes; hides questions that are only informational.' },
        ],
      },
      {
        id: 'context-and-memory', title: 'Decide what it knows, remembers and must never see', level: 'Core', skill: 'Architecture', minutes: 40,
        carry: 'Your intent map.',
        scenario: 'To answer “How many sick days do I have left?” the system needs data about the person. It could remember across conversations, within one, or not at all. Some data it should never touch.',
        task: ['For each intent, list what the system needs to know and where each piece comes from.', 'Decide what is remembered within a conversation, across conversations and not at all.', 'Draw the boundary: what the system must never see, and how the person can check and correct what it knows.'],
        constraints: ['Every remembered item has a stated reason and an expiry.', 'The person must be able to see and delete what is remembered.'],
        reflect: ['Which piece of data was the most useful and the riskiest at once?', 'Where does your design depend on a system you do not control?', 'What would you change for the most privacy-conscious employee?'],
        approaches: [
          { name: 'Minimal context', how: 'Fetch only what the intent needs, at the moment it is needed, and forget it.', tradeoff: 'Safest and simplest to explain; every request starts cold.' },
          { name: 'Session memory', how: 'Remember within a conversation so people do not repeat themselves.', tradeoff: 'Feels attentive; risks stale or wrongly carried context inside a long session.' },
          { name: 'Profile memory', how: 'Keep a visible profile of preferences and history that the person can edit.', tradeoff: 'Personal over time; needs clear controls and a reason for each item.' },
        ],
      },
      {
        id: 'sources-and-uncertainty', title: 'Sources, confidence and “I don’t know”', level: 'Stretch', skill: 'Critical thinking', minutes: 45,
        carry: 'Your list of what the system knows.',
        scenario: 'The assistant answers policy questions from company documents. Sometimes two documents conflict, one is out of date, or none covers the question.',
        task: ['Decide which source wins when two disagree, and how the system and the person can tell.', 'Design how confidence shows: what it says when sure, unsure and out of its depth.', 'Design the route to a person when it cannot answer, including what travels with the question.'],
        constraints: ['Every policy answer shows where it came from.', '“I don’t know” must lead somewhere useful.'],
        reflect: ['What happens if the system is confidently wrong about a policy?', 'Who owns the documents, and what happens when they change?', 'How would you find out that it was wrong?'],
        approaches: [
          { name: 'Cite and link', how: 'Show the source and the passage next to every answer.', tradeoff: 'Builds trust and lets people check; needs clean, current sources.' },
          { name: 'Confidence bands', how: 'Change the wording and actions with how sure the system is.', tradeoff: 'Honest about limits; people may read the wording as a number.' },
          { name: 'Handoff first', how: 'When unsure, route to a person with the context attached, rather than guess.', tradeoff: 'Protects against bad answers; costs people-team time and can feel like a failure.' },
        ],
      },
    ],
  },
  {
    id: 'behave', step: '03', title: 'Design the behaviour', kicker: 'WHEN THE AI ACTS FOR YOU',
    thinking: 'Problem solving, interaction craft and critical thinking',
    blurb: 'The assistant will now act, not only answer: apply for leave, update details, start a request. Decide what it may do, how it presents itself and answers, and where a person must decide.',
    toolkits: [
      { ...AXF, note: 'Frame, shape and build an agentic experience, from brief to validated prototype.' },
      { ...AIN, note: 'Autonomy and trust patterns for agents that act.' },
    ],
    challenges: [
      {
        id: 'job-description', title: 'Write the agent’s job description', level: 'Warm-up', skill: 'Problem solving', minutes: 25,
        carry: 'Your intent map and your data boundaries.',
        scenario: 'The assistant will handle leave requests end to end. Define the role before you design any screen, as you would for a new hire.',
        task: ['Write what it is responsible for, and what it is explicitly not.', 'List what it may do alone, what it must ask about and what it may never do.', 'Write how it behaves when a request is outside its job.'],
        constraints: ['No more than ten lines.', 'Every “never” has a reason a person could read.'],
        reflect: ['Which line was the hardest to commit to?', 'What would a new person on the people team expect it to do that it will not?', 'Who is accountable when it does something wrong?'],
        approaches: [
          { name: 'Role card', how: 'A one-page card: purpose, can do, must ask, never do, hands off to.', tradeoff: 'Short and shareable; leaves out how the role changes over time.' },
          { name: 'Permissions table', how: 'A table of actions against allowed, ask first and never.', tradeoff: 'Precise and testable; reads like a policy, not a character.' },
          { name: 'Story-led', how: 'Write three short scenes showing it doing the job well, and badly.', tradeoff: 'Brings the role to life for non-designers; less precise as a spec.' },
        ],
      },
      {
        id: 'first-message-and-shape', title: 'Design the first message and the shape of answers', level: 'Core', skill: 'Interaction craft', minutes: 40,
        carry: 'The agent’s job description.',
        scenario: 'A person opens the assistant for the first time. Then they ask three kinds of question: “How many sick days do I have left?”, “Apply for leave tomorrow” and “What is the policy on carrying leave forward?”',
        task: ['Design what the person sees and is told before they type anything.', 'Design one response each for the informational, transactional and policy questions: what is text, what is a card and what is a button.', 'Show what the transactional response says will happen, before it happens.'],
        constraints: ['No more than three suggestions on screen, and no wall of text.', 'It is clear in one glance that this is an AI and what it can see.'],
        reflect: ['What did you assume the person already knows?', 'Which answer were you tempted to write as a paragraph, and why?', 'What would let a returning person skip all of this?'],
        approaches: [
          { name: 'Suggested prompts', how: 'Offer a few tappable, real questions drawn from what people actually ask.', tradeoff: 'Teaches by example and cuts effort; can narrow how people think they may use it.' },
          { name: 'Structured cards', how: 'Use cards for facts and actions, with prose only for explanation.', tradeoff: 'Scannable and actionable; costs more to design and build per response type.' },
          { name: 'Conversational prose', how: 'Reply in natural sentences with the action inline.', tradeoff: 'Feels human; harder to scan and easy to ramble.' },
        ],
      },
      {
        id: 'autonomy-and-gates', title: 'Choose the autonomy and place the gates', level: 'Stretch', skill: 'Critical thinking', minutes: 50,
        carry: 'Your job description and your answer designs.',
        scenario: 'The agent could only recommend, act on routine requests and ask about exceptions, or act freely within set limits. A person must decide at a few points, and you choose where.',
        task: ['Choose a level of autonomy for each action in the job description, and say why.', 'Place the human gates: what the person sees, what they can change and what the agent does without them.', 'Write what must be true before you would raise or lower the autonomy.'],
        constraints: ['No more than three gates in the main path.', 'Every gate shows what the agent recommends and why.'],
        reflect: ['Which gate would people click through without reading, and what would you change?', 'What does a wrong action cost, and who pays?', 'How do you earn the right to give it more autonomy?'],
        approaches: [
          { name: 'Assist', how: 'The agent prepares and recommends; the person always acts.', tradeoff: 'Lowest risk and builds trust; the person does the work the agent could do.' },
          { name: 'Guided autonomy', how: 'The agent acts on routine requests and asks about exceptions.', tradeoff: 'Saves time where it counts; needs a clear definition of routine.' },
          { name: 'Bounded autonomy', how: 'The agent acts inside set limits and reports afterwards.', tradeoff: 'Fastest; needs strong limits, logging and a simple undo.' },
        ],
      },
    ],
  },
  {
    id: 'system', step: '04', title: 'Run it as a system', kicker: 'MANY AGENTS, ONE OUTCOME',
    thinking: 'Systems thinking and critical thinking',
    blurb: 'A new joiner’s first week touches payroll, equipment, access and a buddy. No single agent does it all. Decide how several agents work together, how the whole behaves when one fails, and how you will keep it healthy over time.',
    toolkits: [{ ...AAI, note: 'Guidelines and patterns for how agents hand over to each other, and how a person oversees them.' }],
    challenges: [
      {
        id: 'map-the-agents', title: 'Map the agents', level: 'Warm-up', skill: 'Systems thinking', minutes: 30,
        carry: 'The job description and gates of your leave agent.',
        scenario: 'Onboarding a new joiner involves payroll set-up, equipment, system access and matching a buddy. You can use several agents, each with its own job.',
        task: ['Decide how many agents there are and what each is responsible for.', 'Draw how work and information move between them and the people involved.', 'Mark where one agent’s output becomes another’s input, and what could go wrong there.'],
        constraints: ['Each agent has a one-line job.', 'Every connection says what travels along it.'],
        reflect: ['Which agent did you split in two, or merge, and why?', 'Where does the whole depend on one agent being right?', 'Where would a person want to step in?'],
        approaches: [
          { name: 'One per function', how: 'An agent for each team’s job: payroll, equipment, access, buddy.', tradeoff: 'Mirrors how people work today; copies existing silos.' },
          { name: 'One per stage', how: 'An agent for each stage of the journey: before day one, day one, first week.', tradeoff: 'Follows the person’s experience; the stages overlap and share data.' },
          { name: 'Coordinator plus specialists', how: 'One agent plans and tracks, and specialists do the jobs.', tradeoff: 'A single point of oversight; the coordinator becomes a bottleneck.' },
        ],
      },
      {
        id: 'handoffs-and-repair', title: 'Design the hand-off and the repair', level: 'Core', skill: 'Systems thinking', minutes: 45,
        carry: 'Your map of agents.',
        scenario: 'The access agent has read a request and must pass the case to the equipment agent, then to a person. Midway, the equipment agent picks the wrong laptop for the role.',
        task: ['Define what travels in a hand-off: the facts, the reasoning, the open questions and the state.', 'Design what the person sees the moment they realise the wrong laptop was chosen, and how they fix it.', 'Design how the system stops the same mistake spreading to other joiners.'],
        constraints: ['Repair takes no more than two actions.', 'The system never blames the person.'],
        reflect: ['What gets lost in a hand-off between agents that would not be lost between people?', 'How early could the system have known it was unsure?', 'Who is told, and when, when something goes wrong?'],
        approaches: [
          { name: 'Structured hand-off', how: 'Pass a fixed set of fields: facts, decision made, confidence and open questions.', tradeoff: 'Predictable and testable; rigid when a case does not fit the fields.' },
          { name: 'Confirm at the seam', how: 'A person or agent confirms the hand-off before the next one acts.', tradeoff: 'Catches mistakes at the join; adds a delay at every join.' },
          { name: 'Act, then undo', how: 'Let work flow and make every step easy to see and reverse.', tradeoff: 'Fast and calm; needs reliable undo and low stakes.' },
        ],
      },
      {
        id: 'conductors-view-and-loops', title: 'Design the conductor’s view and the loops that keep it healthy', level: 'Stretch', skill: 'Systems thinking', minutes: 55,
        carry: 'Your hand-offs and your measures from flow 01.',
        scenario: 'A person supervises five agents across dozens of joiners at once. They need to know what is happening without reading every message, and in six months the system must not have drifted from what you designed.',
        task: ['Design the supervisor’s view: what is shown by default, what needs attention and how they drill down.', 'Draw the feedback loops that would tell you the system is drifting: what is measured, by whom and how often.', 'Write what would make you pause the whole system, and who may do it.'],
        constraints: ['The default view answers “Is anything on fire?” in five seconds.', 'Every loop names who acts on what it finds.'],
        reflect: ['Which loop would you most likely neglect, and what would it cost?', 'What changes in the system when people learn how to game it?', 'How do your measures from flow 01 show up here?'],
        approaches: [
          { name: 'Exceptions first', how: 'Show only what needs attention, with everything else a click away.', tradeoff: 'Calm and fast to scan; can hide slow problems that never trip an alert.' },
          { name: 'Pipeline view', how: 'Show every case as it moves through the stages and agents.', tradeoff: 'Gives a full picture; gets noisy as the volume grows.' },
          { name: 'Health scorecard', how: 'Track a few measures over time, with thresholds that trigger a review.', tradeoff: 'Catches drift; the measures need regular review or they go stale.' },
        ],
      },
    ],
  },
]

export const findChallenge = (topicId?: string, id?: string) => {
  const topic = topics.find(t => t.id === topicId)
  const idx = topic ? topic.challenges.findIndex(c => c.id === id) : -1
  return topic && idx >= 0 ? { topic, challenge: topic.challenges[idx], index: idx } : null
}
export const totalChallenges = topics.reduce((a, t) => a + t.challenges.length, 0)
