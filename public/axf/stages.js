/* The guide: nine stages, each turning one artefact into the next.
   Problem statement -> validated problem -> reframed problem -> scope, structure and flow -> challenges -> ideas -> one direction -> user stories -> designed stories -> built and tested. */
(function(){
const A=window.AXF;
A.STAGES=[
{id:'problem',sn:'Validate',ph:'frame',name:'Validate the problem',from:'The problem statement, as given',out:'A validated problem',w:3,
 msg:'Check the problem is real before you solve it.',why:'Separate what the brief says from what is true, find who struggles, and gather evidence even if you cannot meet anyone.',
 slides:['request','sort','evmap','lab','gaps'],moves:['people'],tool:'reframe',tool2:'research',
 fields:[['brief','The problem statement as given','Paste it word for word.'],['struggle','Who struggles today, and how do you know?','Name the person and the evidence.'],['evidence','What evidence do you have?','One line per finding, with its source: real, public or synthetic.'],['gaps','What still needs a real person to confirm?','']]},
{id:'reframe',sn:'Reframe',ph:'frame',name:'Reframe the problem',from:'A validated problem',out:'A reframed problem, and what done means',w:1,
 msg:'Say the problem in the person\'s words, with no technology in it.',why:'A reframe keeps the facts that shape the experience and parks the propositions for later.',
 slides:['whys','jtbd','hmw','done'],moves:['untangle','finish'],
 fields:[['job','The job','When ..., I want to ..., so I can ...'],['reframe','How might we ...','Who, the job, why it fails today, what it costs. No technology.'],['facts','Facts that shape the experience','Constraints people will see, wait for or decide around.'],['done','Done means ...','One sentence, then three measures: outcome, quality, trust.']]},
{id:'scope',sn:'Scope',ph:'frame',name:'Set scope, structure and flow',from:'A reframed problem',out:'A scope map: boundary, information architecture and end-to-end flow',w:2,
 msg:'Agree the boundary, the structure and the flow before you break anything down.',why:'Smaller challenges only make sense against one shared picture of what is in, what people work with, and how work moves.',
 slides:['scopebox','systems','iafig','flow'],moves:['rightsize'],
 fields:[['inout','In scope, out of scope, later',''],['systems','Existing systems and where the agent plugs in','What each does today; extend, never replace.'],['ia','Objects people work with, and where they see them','For example: tree, defect, work request; queue, detail, crew app.'],['flow','The end-to-end flow','From intent to outcome: who does what, where a person decides.']]},
{id:'challenges',sn:'Challenges',ph:'shape',name:'Break it into challenges',from:'A scope map',out:'A short list of challenges',w:4,
 msg:'Split the reframed problem into smaller challenges, each tied to a moment in the flow.',why:'Big problems cannot be designed; challenges can. Each one becomes its own How might we.',
 slides:['breakdown','moment','hmwlist'],moves:['untangle'],
 fields:[['challenges','Three to six challenges','One per line, each as How might we ..., with the moment in the flow it belongs to.']]},
{id:'ideas',sn:'Ideas',ph:'shape',name:'Ideate solutions',from:'A list of challenges',out:'Several ideas for every challenge',w:6,
 msg:'Find several ways to solve each challenge, including ones without AI.',why:'The first idea is rarely the best, and the simplest one that works often needs no agent at all.',
 slides:['diamond','crazy8','ladder'],moves:['rightsize'],tool:'agentcheck',
 fields:[['ideas','Ideas per challenge','For each challenge, at least three ideas. Mark the ones with no AI.']]},
{id:'direction',sn:'Direction',ph:'shape',name:'Choose one direction',from:'Ideas for every challenge',out:'One direction, with its autonomy line',w:1,
 msg:'Pick one direction that answers the challenges together, and decide what the agent may do alone.',why:'A direction is a set of compatible ideas, scored on four lenses, with every action given a level of autonomy.',
 slides:['lenses','assume','auto','router'],moves:['rightsize','autonomy'],tool:'bar',tool2:'autonomy',
 fields:[['direction','The direction, in one sentence',''],['why','Why this one','How it scores on works, worth it, usable, wanted.'],['autonomy','What the agent does alone, and what waits for a person','One line per action.'],['riskiest','The riskiest assumption, and how you will test it','']]},
{id:'stories',sn:'Stories',ph:'shape',name:'Write user stories',from:'One direction',out:'User stories for people and agent',w:3,
 msg:'Turn the direction into stories you can design and build against.',why:'Each story names the person, the agent\'s part, where a person decides, and what happens on a bad day.',
 slides:['story','storyagent','breaks'],moves:['failure'],
 fields:[['stories','User stories','As a ..., I want ..., so that ... The agent ... Done when ... If it fails ...']]},
{id:'design',sn:'Design',ph:'realise',name:'Design each story',from:'User stories',out:'Screens and interactions for every story',w:4,
 msg:'Each story becomes one design topic: the screen, the interaction and every state.',why:'This is where trust is designed: what people see, approve, undo and follow.',
 slides:['storyscreen','patterns','plan','states'],moves:['golden','failure'],proto:true,
 fields:[['screen','Story and its screen','Which story, which existing screen it lives in, what people see.'],['pattern','Interaction pattern','For example: plan preview, approval gate, show the why.'],['states','States','Working, needs you, done, paused, failed: what each shows.']]},
{id:'build',sn:'Build',ph:'realise',name:'Build, test and ship',from:'Designed stories',out:'A working slice, tested with people',w:2,
 msg:'Build one story end to end, test it with people, then widen.',why:'A thin slice through every layer proves the experience; tests and evals keep it honest as it grows.',
 slides:['fidelity','slice','three','evals','ship'],moves:['ground','slice','evals','redteam','ship'],tool:'fails',
 fields:[['slice','The thin slice','One person, one story, one path through interface, agent, tools and data.'],['tests','How you will test it','Usable, trusted, effective: with whom, which scenarios.'],['evals','Eval cases','Each failure you saw becomes a case with the expected behaviour.'],['pilot','Pilot and stop rule','Who, how long, what you watch, when you stop.']]}
];
A.STAGE_MOVE={untangle:'reframe',people:'problem',finish:'reframe',rightsize:'ideas',autonomy:'direction',golden:'design',failure:'design',ground:'build',slice:'build',evals:'build',redteam:'build',ship:'build'};
A.OLDSTEP={intro:'guide',reframe:'problem',evidence:'problem',opportunity:'scope',explore:'ideas',flow:'direction',interaction:'design',prototype:'build',test:'build',close:'card'};

/* ---------- worked artefacts for the stages ---------- */
A.CH={
 urban:[['Spot','Overnight run','How might we turn the overnight camera feed into defects coordinators can act on, without exposing anyone\'s privacy?'],['Prioritise','Defect queue','How might we rank defects by real risk, not by when they were reported, so the riskiest trees come first?'],['Prepare','Work request','How might we give crews complete, ready-to-dispatch jobs instead of inconsistent requests?'],['Dispatch','Crew schedule','How might we batch and route crews so less field time is lost to travel?'],['Verify','Closure and invoice','How might we prove work is done so finance can approve without a site visit?']],
 collections:[['Assemble','Overnight preparation','How might we gather each customer\'s context from the ERP, email and spreadsheets before a collector opens it?'],['Prioritise','Worklist','How might we show whom to contact first, organised by customer rather than by Company Code?'],['Decide','Customer view','How might we give one next best action with its reason, so collectors decide instead of investigate?'],['Communicate','Contact','How might we let a person send the right message quickly, within policy, without contacting anyone twice?'],['Follow through','After contact','How might we track promises and outcomes so the next decision starts from what happened?']],
 rca:[['Standardise','Issue intake','How might we give all four plants one digital 8D, including the plants on 4D?'],['Recall','New issue','How might we surface similar past cases from every plant when a new issue arrives?'],['Suppliers','Supplier report','How might we bring supplier 8Ds in any format into the standard without retyping them?'],['Root cause','D4','How might we help engineers reach a sound, evidenced root cause, with alternatives kept visible?'],['Prevent','D6 to D8','How might we track whether corrective actions worked, so problems do not repeat?']]
};
/* ideas per challenge: [idea, kind, picked]  kind: n = no AI, a = AI */
A.IDEAS={
 urban:[[['Redact faces and plates at the camera, then a vision model flags defects','a',1],['Crews tag defects on their own rounds','n'],['Citizens send photos through the existing portal','n']],
  [['Rules: risk zone, watch list and open requests raise priority','n',1],['A model predicts how fast a defect will get worse','a',1],['Sort by date reported, oldest first','n']],
  [['The agent fills location, species, history and skills from the asset record','a',1],['A mandatory form with required fields','n'],['Coordinators complete each request by hand','n']],
  [['Batch jobs by proximity, skills and SLA within rules','a',1],['Fixed weekly zones per crew','n'],['Crews pick jobs from a shared board','n']],
  [['Compare before and after images against the job; a person decides when unsure','a',1],['Crews upload a photo; finance checks it','n'],['Random site audits on one job in ten','n']]],
 collections:[[['An agent reads open items, disputes and the email trail overnight','a',1],['A shared spreadsheet per customer','n'],['One combined report from the ERP','n']],
  [['One row per customer, Company Codes inline, ranked by predicted arrears','a',1],['Sort by amount overdue','n'],['Fixed segments per collector','n']],
  [['One next best action with its reason, grounded in open items','a',1],['A playbook of standard actions per aging bucket','n'],['A checklist of what to look at','n']],
  [['Approve the intent first, then a draft from fresh data; the person sends','a',1],['Approved templates per situation','n',1],['Send from the person\'s own mailbox, as today','n']],
  [['A cooldown after contact and an activity log per customer','n',1],['The agent watches for a reply or payment and updates the row','a',1],['A weekly review meeting','n']]],
 rca:[[['A digital 8D form with a gate per step, shared by all plants','n',1],['Map 4D records into the 8D structure','a'],['Train every plant on the full 8D first','n',1]],
  [['Search past 8Ds by meaning, ranked by similarity','a',1],['Search by part number and defect code','n'],['Ask in a cross-plant chat','n']],
  [['Extract the supplier\'s 8D into the standard fields, gaps flagged','a',1],['A required supplier template','n',1],['Retype as today','n']],
  [['Gather evidence into a fishbone and 5-Why, keep a second hypothesis visible','a',1],['A facilitated root cause workshop','n',1],['Copy the root cause of the closest past case','n']],
  [['Actions with owners, dates and an effectiveness test, tracked by rules','n',1],['The agent proposes actions that worked before','a',1],['A monthly review of open actions','n']]]
};
A.DIR={
 urban:{d:'An overnight agent that turns the camera feed into ranked, evidenced work requests. A person approves high-impact work, and closure happens on evidence.',risk:'Finance accepts photo evidence instead of a site visit. Test it with three past invoices and their before and after images.',lens:[['Works','Uses the fleet the council already runs; privacy handled at the camera'],['Worth it','Targets the brief\'s travel and verification costs directly'],['Usable','Coordinators review a short list, not a feed'],['Wanted','Crews get complete jobs; finance gets evidence']]},
 collections:{d:'A ranked customer worklist with one evidenced next best action per customer. A person approves the intent, edits the draft and sends.',risk:'Collectors trust the ranking enough to start from it. Test it by comparing their own first five picks with the ranked list for a week.',lens:[['Works','Reads the systems collectors already use'],['Worth it','Moves time from rebuilding context to deciding'],['Usable','One row per customer, one action per row'],['Wanted','Nothing reaches a customer without a person']]},
 rca:{d:'Digitise and standardise the 8D first. Then a copilot drafts each D-step from similar cases and evidence, and a person approves every step.',risk:'Six months of history is clean enough for similar-case search. Test it on twenty closed 8Ds before building anything else.',lens:[['Works','Standard process first, AI second'],['Worth it','Targets search time, supplier retyping and repeat problems'],['Usable','Drafts to edit, not forms to fill'],['Wanted','Engineers keep the decision at every step']]}
};
/* stories: [role, want, so that, challenge index] ; agent part and acceptance come from the prototype beat with the same index */
A.STORIES={
 urban:[['maintenance coordinator','a short report of last night\'s scan','I start the day knowing what needs me',0],['maintenance coordinator','defects routed by severity and confidence','critical ones reach me at once and routine work does not pile up',1],['maintenance coordinator','the frame, history and reason for the severity in one place','I can trust the work request without a site visit',2],['maintenance coordinator','an exact preview of high-impact work before it is created','nothing big happens without me',2],['crew lead','the job, the evidence and a batched route on my phone','we arrive with the right crew and spend less time travelling',3],['contracts and finance officer','before and after evidence matched to the job','I can approve the invoice without a site visit',4]],
 collections:[['collection specialist','my worklist ranked by customer each morning','I start with the highest-risk customers',1],['collection specialist','to see why a customer is ranked high','I can trust the ranking or change it',1],['collection specialist','each customer\'s context and one recommended action','I decide instead of investigating',2],['collection specialist','to approve the intent before any message is drafted','nothing reaches a customer that I did not decide',3],['collection specialist','an editable draft from fresh data','I send the right message quickly',3],['collection specialist','a cooldown and an activity log after contact','no one contacts the customer twice',4]],
 rca:[['quality engineer','similar past cases when a new issue arrives','I start from what worked before',1],['quality engineer','D1 to D3 drafted for me to edit and approve','I contain the problem faster',0],['supplier quality engineer','supplier 8Ds mapped into the standard, with gaps flagged','I stop retyping reports',2],['quality engineer','a proposed root cause with evidence and a competing hypothesis','I decide on a sound cause',3],['quality engineer','actions with owners and an effectiveness test','I know whether the fix worked',4],['plant quality head','a record of what the AI drafted and what people changed','I can audit every 8D',0]]
};
})();
