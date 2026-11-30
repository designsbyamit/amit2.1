/* The guide: an opener, eight steps that follow the session flow, and a close.
   One message per slide. f = figure key in index.html. deep = shown only in Deep (Go deeper). only:'d' = slide shown only in Deep. */
(function(){
const A=window.AXF;
A.INTRO={id:'intro',name:'What makes it agentic',q:'Why the experience matters beyond the agent',slides:[
 {k:'Start here',h:'An agent acts. The experience decides whether people let it.',p:'Building the agent is half the work. The other half is what people see, decide and control while it works for them.',f:'shift',deep:'Task automation runs a fixed script and stops. An agentic experience pursues an outcome: it plans, uses tools, asks when unsure and hands back when it should. That is why it needs design, not only engineering.'},
 {k:'The spectrum',h:'Agency is a dial, not a switch.',p:'Most good agents sit in the middle: they prepare the work and a person decides. Set the dial per action, not per agent.',f:'spectrum'},
 {k:'The goal',h:'People love an agent that is easy and worth using. They trust one that works and keeps them in control.',p:'Four lenses keep you honest: does it work, is it worth it, can people use it, do they want to.',f:'lenses'},
 {k:'The path',h:'Three moves, eight steps.',p:'Frame the problem, Shape the experience, Realise it with people. Start anywhere; each step stands on its own.',f:'path'}
]};
A.STEPS=[
{id:'reframe',w:2,out:'A reframed problem, with the facts that shape it',ph:'frame',name:'Reframe the problem',q:'What is the real problem behind the request?',moves:['untangle'],tool:'reframe',fw:['Problem framing','5 Whys','Jobs to be done','How might we'],ex:['frame'],slides:[
 {k:'Problem first',h:'A request for an agent is a proposition, not a problem.',p:'Before anything is built, find the struggle the request is trying to solve.',f:'request'},
 {k:'Sort the brief',h:'Sort every line of the brief.',p:'Briefs mix struggles, goals, facts, propositions and assumptions in one breath. Separate them, or you will design for the constraint instead of the person.',f:'sort',deep:'For every fact, ask: does it change what a person sees, waits for or decides? If yes, it stays in the reframe. If no, note it for Realise.'},
 {k:'5 Whys',h:'Ask why until you reach a person.',p:'Each answer moves you from the technology towards someone who struggles today.',f:'whys'},
 {k:'Jobs to be done',h:'Name the job, not the feature.',p:'When this happens, people want to get something done, so they can reach an outcome. The job outlives any solution.',f:'jtbd'},
 {k:'How might we',h:'Write the problem as a question, with no technology in it.',p:'Who, the job, why it fails today and what it costs. Keep the facts that shape the experience.',f:'hmw'}
]},
{id:'evidence',w:4,out:'An evidence map, and the gaps that need real people',ph:'frame',name:'Gather evidence',q:'What do we actually know, and what do we only believe?',moves:['people'],tool:'research',fw:['Research planning','Evidence mapping','Assumption mapping','Synthetic user evaluation'],ex:['evidence','personas'],slides:[
 {k:'Research questions',h:'Write the questions before you collect anything.',p:'Three to five questions that would change what you build. Everything you gather should answer one.',f:'rq'},
 {k:'Evidence map',h:'Separate what you know from what you believe.',p:'Known has a source. Believed is a hunch to test. Unknown is a gap to close or to design around.',f:'evmap'},
 {k:'The living research lab',h:'Use AI as a research lab, not an oracle.',p:'Mine the real traces first, then interview synthetic users, then simulate the hard cases, then confirm with people.',f:'lab'},
 {k:'Synthetic users',h:'Synthetic users find hypotheses. Real people confirm them.',p:'Build them only from real material, label everything they say, and never let them be the last word.',f:'synth',deep:'Good for: preparing interviews, walking a prototype, finding questions you forgot. Not for: proving demand, setting targets, replacing the people who will carry the consequences.'},
 {k:'Evidence gaps',h:'Keep a list of what still needs a real person.',p:'When you cannot meet users, the list is the honest part of your research. It travels with the work until someone confirms it.',f:'gaps'}
]},
{id:'opportunity',w:1,out:'One opportunity, who owns what, and what done means',ph:'frame',name:'Choose the opportunity',q:'Where can an agent create value, and where must people stay?',moves:['finish'],tool:null,fw:['Affinity mapping','Opportunity mapping','Impact and effort','Human and agent responsibilities'],ex:['outcome','approach'],slides:[
 {k:'Synthesis',h:'Turn observations into insights.',p:'Cluster what you found. An insight says why something happens, not only that it happens.',f:'affinity'},
 {k:'Prioritise',h:'Pick by impact and effort.',p:'Start where value is high and effort is low. Park the big bets until the first one earns trust.',f:'impact'},
 {k:'Who owns what',h:'Decide which steps stay with people.',p:'Judgment, consequences and accountability stay human. Gathering, preparing and checking can go to the agent.',f:'resp'},
 {k:'Define success',h:'Define done before you design.',p:'One sentence for the outcome, then three numbers: did it work, was it good, did people trust it.',f:'done'}
]},
{id:'explore',w:6,out:'One direction, chosen from many ideas',ph:'shape',name:'Explore, then choose',q:'Which direction is worth building?',moves:['rightsize'],tool:'agentcheck',tool2:'bar',fw:['How might we','Crazy 8s','Brainwriting','Desirability, feasibility, viability','Assumption mapping'],ex:['approach'],slides:[
 {k:'Diverge',h:'Go wide before you go agentic.',p:'Generate many directions, including ones with no AI at all. Then converge on one.',f:'diamond'},
 {k:'Crazy 8s',h:'Eight ideas in eight minutes.',p:'Fold a sheet into eight, sketch one idea per minute. Then ask an AI for ten more, and keep the two you did not expect.',f:'crazy8',deep:'Brainwriting works better in mixed groups: everyone writes three ideas, passes the sheet on and builds on what they receive. Quiet people get heard and the loudest idea does not win by default.'},
 {k:'Right-size',h:'Not every problem needs an agent.',p:'Use the simplest thing that works: a form, a rule, an automation, an assistant, then an agent.',f:'ladder'},
 {k:'Converge',h:'Score each direction on four lenses.',p:'Works, worth it, usable, wanted. A direction that fails one lens fails.',f:'lenses'},
 {k:'Assumptions',h:'Test the riskiest assumption first.',p:'Plot what must be true by how important it is and how little you know. Start top right.',f:'assume'},
 {k:'MVP boundary',h:'Draw the line around the first version.',p:'In, out and later. A short "out" list is a sign you have not decided yet.',f:'mvp'}
]},
{id:'flow',w:3,out:'The agent flow, its autonomy and its exceptions',ph:'shape',name:'Map the agent flow',q:'What happens, step by step, including when it goes wrong?',moves:['autonomy','failure','ground'],tool:'autonomy',tool2:'router',fw:['Agentic workflow mapping','Service blueprint','Decision trees'],ex:['autonomy','ia','failure','spec'],slides:[
 {k:'End to end',h:'Map one use case, from intent to outcome.',p:'What the person wants, what the agent understands, what it plans, which tools it uses, where it decides, and where a person steps in.',f:'flow'},
 {k:'Autonomy',h:'Set autonomy per action, not per agent.',p:'Reading can run on its own. Anything costly or hard to undo waits for a person.',f:'auto'},
 {k:'Confidence',h:'Route by severity and confidence.',p:'High risk always reaches a person. Low confidence goes to review. Only safe and certain work runs on its own.',f:'router'},
 {k:'Exceptions',h:'Break it on purpose.',p:'Walk the map again with low confidence, missing information, data that is not there, a tool that fails, and a person who says no.',f:'breaks'},
 {k:'Dependencies',h:'List every tool, API and data source it touches.',p:'For each: what it reads, what it writes, and with whose permission. This becomes the agent spec.',f:'deps'}
]},
{id:'interaction',w:4,out:'Patterns, plan, control and every state',ph:'shape',name:'Design the interaction',q:'How does it feel understandable, trustworthy and controllable?',moves:['golden'],tool:null,fw:['Agentic UX patterns','Human and AI interaction principles'],ex:['golden','design'],proto:true,slides:[
 {k:'Patterns',h:'Pick patterns by risk, not by fashion.',p:'Low risk needs little ceremony. High risk needs a plan, a gate and a way back.',f:'patterns'},
 {k:'Plan and approve',h:'Show the plan before it acts.',p:'People approve what they can see: the steps, the tools it will use, and what will change.',f:'plan'},
 {k:'Confidence',h:'Say how sure it is, and why.',p:'Show the evidence next to the claim. Uncertainty shown honestly builds more trust than confidence faked.',f:'conf'},
 {k:'Control',h:'Every action can be undone, or it asks first.',p:'Undo, pause, stop and take over. People relax when they know the way out.',f:'control'},
 {k:'States',h:'Design every state, not only the happy one.',p:'Working, needs you, done, paused, failed. Each one tells people what is happening and what they can do.',f:'states'},
 {k:'Audit trail',h:'Leave a trail people can follow.',p:'What it did, when, why, with what data, and who approved. The trail is how trust survives a mistake.',f:'trail',only:'d'}
]},
{id:'prototype',w:2,out:'A thin slice, and a list of what you faked',ph:'realise',name:'Prototype a thin slice',q:'What is the smallest thing that proves the experience?',moves:['slice'],tool:null,fw:['Rapid prototyping','Wizard of Oz','Thin-slice MVP'],ex:['slice'],proto:true,slides:[
 {k:'Fidelity',h:'Choose the lowest fidelity that answers your question.',p:'Sketch to test the idea, clickable to test the flow, Wizard of Oz to test the behaviour, a thin slice to test the build.',f:'fidelity'},
 {k:'Wizard of Oz',h:'Fake the agent before you build it.',p:'A person plays the agent behind the screen. You learn what people expect from it in a day, not a sprint.',f:'woz'},
 {k:'Thin slice',h:'Build one path through every layer.',p:'Interface, agent, tools and data, end to end, for one person and one scenario. Include one approval and one failure.',f:'slice'},
 {k:'Build notes',h:'Write down what you faked.',p:'Every shortcut is an assumption. List them so the test results are read honestly.',f:'faked'}
]},
{id:'test',w:3,out:'Evidence it works for people, and fails well',ph:'realise',name:'Test with people',q:'Does it work for people, and does it fail well?',moves:['evals','redteam','ship'],tool:'fails',tool2:'bar',fw:['Usability testing','Scenario testing','Experience quality review'],ex:['evals','redteam','pilot'],slides:[
 {k:'What to validate',h:'Test three things, not one.',p:'Can people use it, do they trust it, and does it actually get the job done.',f:'three'},
 {k:'Scenarios',h:'Test with scenarios, including bad days.',p:'Give people a situation, not a task list. Include low confidence, missing data and a wrong answer.',f:'scen'},
 {k:'Evals',h:'Turn every failure into an eval.',p:'Each breakdown you observe becomes a test case with the expected behaviour, run on every change.',f:'evals'},
 {k:'Red team',h:'Try to break it before others do.',p:'Hidden instructions in documents, requests beyond its permissions, runaway loops, leaks between customers.',f:'red',deep:'Prompt injection is the most common: an email, PDF or web page that says "ignore your instructions". Treat every input as data, never as an instruction.'},
 {k:'Ship small',h:'Ship small, watch, learn.',p:'A small group, the old way still available, a weekly look at real runs, and a rule for when to stop.',f:'ship'}
]}
];
A.CLOSE={id:'close',name:'Take it to work',q:'From building agents to building experiences',slides:[
 {k:'What changed',h:'You were never just building an agent.',p:'You were designing how people and an agent get something done together, and how that holds up on a bad day.',f:'shift'},
 {k:'Your card',h:'Everything you wrote becomes one card.',p:'Your worksheets fill an agent card you can copy, share with your team and bring to the next review.',f:'card'},
 {k:'One action',h:'Pick one thing to do this week.',p:'Reframe one brief, map one flow, or test one prototype with one person. Small and real beats complete and imagined.',f:'commit'}
]};
/* skills: which steps they serve */
const SKM={'agent-framer':'Frame and Shape, steps 1 to 4','agent-spec':'Shape, steps 5 and 6','agent-evals':'Realise, steps 7 and 8','agent-redteam':'Realise, step 8'};A.SKILLS.forEach(s=>{if(SKM[s.name])s.moves=SKM[s.name]});
A.LEVELS[0].time='A few minutes a step';A.LEVELS[0].d='One message per slide, then something to do. Enough to build well.';A.LEVELS[1].time='Longer';A.LEVELS[1].d='Adds Go deeper notes, extra slides, the full method, red flags and guardrails.';
/* move id -> step id */
A.MOVE2STEP={};A.STEPS.forEach(s=>s.moves.forEach(m=>A.MOVE2STEP[m]=s.id));
})();
