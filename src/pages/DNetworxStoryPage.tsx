import CaseHero from '../components/case/CaseHero'
import { Section, Head, Fig, Metrics, Closing } from '../components/case/Chapter'
import { Sec } from '../components/case/engaze/Parts'
import { More, TwoSides, Streams, Persona, Voices, Journey, Matrix, Themes, Timeline, SprintDays, Team, Options, SpaceMap, Moves, UseCases, TLX, Expandable, Approach, type Stage, type Option, type UseCase } from '../components/case/dnm/Parts'
import { caseStudies } from '../data/work'

const cs = caseStudies.find(c => c.id === 'dnetworx')!
const B = import.meta.env.BASE_URL
const O = (n: string) => `${B}images/case-studies/${n}`
const S = (n: string) => `${B}images/short/${n}.webp`
const P = (n: string) => `${B}images/case-studies/dnm-proto/${n}.webp`

/* Everything below comes from Amit's curated case file and the usability test report in Figma. The client and people are not named. */

const STAGES: Stage[] = [
  { id: 'onboard', t: 'Onboarding', does: 'Gets a welcome email with a link to the portal, works through the training material, completes the initial setup and raises access requests.', feel: 'Is this setup complex? I hope it fits our systems.',
    pains: ['Cannot find the network tool inside the portal', 'No direct way to start activating circuits', 'Getting access is slow, and the help documents are hard to find'],
    opps: ['Better discoverability and navigation', 'Shortcuts to the most used tasks', 'Simpler sign-in and access'] },
  { id: 'activate', t: 'Activation', does: 'Connects the portal to the network devices, opens the tool, looks for pending circuits, configures router and devices, and confirms the activation.', feel: 'Why does it fail so often, and why do I have to start over? Can I carry on with my work while it runs?',
    pains: ['Deep navigation and complex steps', 'No visible status while activation runs', 'No recovery from an error', 'Stuck on one activation, unable to move to anything else'],
    opps: ['Redesign activation around how users think', 'Automate activation with little or no human help', 'Study failures and resolve them before users hit them'] },
  { id: 'monitor', t: 'Monitoring', does: 'Lands on the dashboard, opens bandwidth utilisation, and checks alerts or every circuit’s usage.', feel: 'Can I see everything clearly? I hope I don’t miss a critical issue.',
    pains: ['Alerts are watched by hand', 'Utilisation has to be tracked continuously'],
    opps: ['Automated alerts', 'Direct links to the change a circuit needs', 'Trend views to plan ahead'] },
  { id: 'modify', t: 'Modify and upgrade', does: 'Reviews utilisation, picks a circuit, sets the new port speed and EF real-time CAR, and submits the order.', feel: 'Will this work without disrupting anything?',
    pains: ['Redundant information', 'Technical steps that are hard to follow', 'No confirmation that the change went through'],
    opps: ['A shorter flow with less to read and fewer clicks', 'Order details shown up front', 'Changes applied straight away'] },
  { id: 'report', t: 'Order reporting', does: 'Opens reporting, looks for orders, exports them and analyses cost.', feel: 'Exporting, reviewing and analysing is too tedious.',
    pains: ['Even simple reports need manual work', 'No way to search for a specific order'],
    opps: ['Reports on order volumes', 'Better export options', 'Help optimising cost'] },
  { id: 'support', t: 'Support', does: 'Opens the portal’s help section for manuals, or asks the portal assistant, which hands over to a support executive.', feel: 'Will I get quick help from someone who understands my setup?',
    pains: ['Support is generic to the portal, with nothing specific to network tasks', 'An ocean of documents, hard to search', 'Slow to reach a resolution'],
    opps: ['Live chat whenever it is needed', 'Help in context, inside the network space', 'Common answers built into the conversation'] },
]

const OPTIONS: Option[] = [
  { t: 'A sticky button on the right edge that opens a panel of functions', works: 'Always visible and lists every function.', not: 'Breaks the portal’s pattern and competes with the buttons of other product tools.' , img: P('opt-1'), alt: 'The portal home with a sticky tab on the right edge that opens a panel of network functions' },
  { t: 'A menu of all product tools below the header', works: 'Visible up front, with links to every tool and a way to request access.', not: 'Breaks the pattern and would clash with the global navigation.' , img: P('opt-2'), alt: 'The portal home with a bar of all product tools below the header' },
  { t: 'Functions in the welcome banner', works: 'A direct way into the network dashboard and its functions.', not: 'Hard to build, and banner content only shows for a limited time.' , img: P('opt-3'), alt: 'The welcome banner with network functions added as buttons' },
  { t: 'A network tools banner with key functions', works: 'Names every function and offers the right calls to action.', not: 'Takes space above the fold and adds to what users must learn.' , img: P('opt-4'), alt: 'A network tools banner under the welcome banner, with four key functions' },
  { t: 'Recommendations below the welcome banner', works: 'Personal to how each customer uses the portal, with actions up front.', not: 'Needs behavioural analytics, repeats what alerts already do, and only helps frequent users.' , img: P('opt-5'), alt: 'Recommendation cards below the welcome banner, based on the customer’s circuits' },
  { t: 'A floating info button', works: 'Always visible and points straight to the dashboard.', not: 'A new pattern that competes with other product tools and has no good place on the page.' , img: P('opt-6'), alt: 'The portal home with a floating info button that points to the dashboard' },
  { t: 'The redesigned global navigation, with a guided “What’s New”', works: 'Matches what users already expect. Existing users have nothing new to learn, and the guide helps new users find the features.', not: 'The navigation was approved straight away; the “What’s New” guide went through one more review.', kept: true , img: P('opt-7'), alt: 'The portal’s global navigation with Dynamic Network Manager and its functions in the mega menu' },
]

const USE_CASES: UseCase[] = [
  { id: 'activate', t: 'Service activation', demo: 'activate', open: 'flow=activate', still: P('act-1'), stillAlt: 'The activation window for a circuit, with the network path and router details',
    why: 'Activation became one guided window: the network path at the top, every check in plain words, a failure you can recover from, and a run you can minimise while you keep working.',
    steps: [{ t: 'Start from the dashboard', x: 'Service activation sits at the top. The circuits waiting for activation are listed, each with one button.' }, { t: 'Configure the router', x: 'The activation window shows the network path and the details to put into the router.' }, { t: 'Every check, in plain words', x: 'Circuit, device and provider edge checks run one at a time, each with its own result.' }, { t: 'A failure you can recover from', x: 'The routing check fails once. The panel explains why, and offers a retest, live chat and the help documents.' }, { t: 'Retest, and the rest pass', x: 'After the retest the remaining checks run, and the window shows what was confirmed.' }, { t: 'Confirm, and the circuit is live', x: 'One confirmation activates the circuit. The dashboard shows it active at once.' }] },
  { id: 'bandwidth', t: 'Bandwidth upgrade', demo: 'modify', open: 'flow=modify', still: P('modify-1'), stillAlt: 'Circuit details with bandwidth utilisation and the Modify bandwidth drawer',
    why: 'Utilisation and the change sit side by side: see the circuit running hot, set the new port speed and EF real-time CAR on gauges, schedule it or apply it now, and get an order number at once.',
    steps: [{ t: 'See the circuit running hot', x: 'Bandwidth utilisation sits on the circuit, with the current speed beside it.' }, { t: 'Modify bandwidth', x: 'The drawer shows gauges for the new port speed and EF real-time CAR.' }, { t: 'Apply now or schedule it', x: 'The change can wait for a date and time, or go straight away.' }, { t: 'Confirm the order', x: 'The order and its effect are confirmed in one step.' }, { t: 'The new order, on top', x: 'The circuit’s orders show the new one with its number at once.' }] },
  { id: 'help', t: 'Help, support and chat', demo: 'help', open: 'view=help', still: P('help'), stillAlt: 'The help and support page of the network space',
    why: 'Help moved inside the tool: suggested questions as you type, quick guides for the common jobs, and live chat that already knows the circuit.',
    steps: [{ t: 'Help and support, in the space', x: 'Help sits in the same navigation as the work, not in a separate place.' }, { t: 'Suggested questions as you type', x: 'Typing offers the questions people ask most about the task they are on.' }, { t: 'Contextual results', x: 'The answer opens beside the task with the guide that fits.' }, { t: 'Live chat', x: 'When the answer is not enough, chat starts with the circuit already known.' }] },
]

const TASKS = [
  { t: 'Find a specific circuit’s details', d: 'From the portal home, find the status, PVC and VPN name of circuit C0008580.' },
  { t: 'Check notifications and alerts', d: 'Find notifications about your circuits, pending tasks, and any circuits over utilised recently.' },
  { t: 'Use the dashboard data and shortcuts', d: 'How many circuits are due for activation, how many are over utilised, and how many orders failed in February?' },
  { t: 'Activate a circuit', d: 'Start the activation for circuit C0008580.' },
  { t: 'Bandwidth utilisation and upgrade', d: 'View utilisation for a custom date range, then upgrade the bandwidth for a circuit.' },
  { t: 'View order details', d: 'See all recent orders in one view, then recheck an order that may have failed and resolve it.' },
]

/** Network Management, told as an agency case study in eight chapters, in the order of Amit’s curated Figma case. */
export default function DNetworxStoryPage() {
  return (
    <div className="bg-surface-0 min-h-screen">
      <CaseHero id={cs.id} crumb="Dynamic Network Manager" kicker={cs.category} tags={cs.tags} title={cs.title} strap={cs.tagline} facts={[['Role', cs.role ?? ''], ['Timeline', 'Jan to May'], ['Domain', cs.domain ?? ''], ['Saving, reported by the client', '$5M']]} figure={<figure className="m-0"><img className="ui-shot block w-full h-auto" src={`${B}images/case-studies/dnm-hero.webp`} alt="The Dynamic Network Manager portal with its What's New welcome, an orders chart and a bandwidth utilisation chart" width={2000} height={1292} fetchPriority="high" decoding="async" /></figure>} showPrototype={false} wide />

      {/* Chapter 1: the problem */}
      <Section id="brief" rail="The problem">
        <Head n={1} title="Customers kept calling support for what they could do themselves." intro="Vertex, one of the world’s largest telecom providers, asked us to fix how its enterprise customers manage their own networks. Self-serve existed, and most of the work still went through people." />
        <Sec n="01" name="The business" title="Business and government customers, running networks that cannot go down."
          paras={['Vertex’s enterprise portal is where these customers handle billing, orders and repairs. Inside it sat a tool for activating sites and changing bandwidth, and every change lands on live infrastructure that has to stay up around the clock.']}>
          <Metrics cols={4} items={[{ v: '12K', l: 'Log-ons a month, on average' }, { v: '900', l: 'Transactions a month, on average' }, { v: '33%', l: 'Of transactions are port bandwidth changes' }, { v: '39.9%', l: 'Of site activations done by customers. The rest went through people.' }]} />
        </Sec>
        <Sec n="02" name="What each side faced" title="Support calls and cost for the business, lost time and confusion for customers."
          paras={['The tool sat deep inside the portal and could do little on its own. Customers who could not find it, or got stuck, called support, so every routine change cost the business money and the customer time.']}>
          <TwoSides
            left={{ t: 'What the business faced', items: ['A high volume of support calls, at a heavy cost', 'A steep learning curve and no self-serve path', 'A dated look that hurt quality and trust', 'Poor experience in the two key features: looking glass and bandwidth changes'] }}
            right={{ t: 'What customers faced', items: ['Hard to find the tool at all', 'Slow, time-consuming processes', 'New products added without the support to match', 'Help from operations that did not join up'] }} />
        </Sec>
      </Section>

      {/* Chapter 2: approach */}
      <Section id="approach" raised rail="Our approach">
        <Head n={2} title="Five months, two teams, one plan." intro="A technical domain, a large existing platform and a client design system to respect. We planned the work so stakeholders saw decisions being made, every two weeks." />
        <Sec n="03" name="How we worked" title="Make sense of the problem, agree the scope, widen the ideas, then converge."
          paras={['Each idea then went through a loop of ideating, validating and refining before a formal usability test and release.']}>
          <Approach steps={[
            { t: 'Explore', d: 'A convoluted problem space, a technical domain and users’ challenges.' },
            { t: 'Define', d: 'A scope that serves both users’ and business goals.' },
            { t: 'Widen', d: 'Many directions of ideas and strategies.' },
            { t: 'Converge', d: 'What is feasible for engineering and viable for the business.' },
            { t: 'Ideate, validate, refine', d: 'Then a summative usability test, and release.', loop: true },
          ]} />
          <More id="plan-more" open="See the five-month plan and how each design sprint ran" close="Hide the plan">
            <Timeline cols={['Jan', '', 'Feb', '', 'Mar', '', 'Apr', '', 'May', '']} rows={[
              { phase: 'd', t: 'Business context', a: 0, b: 1.1 },
              { phase: 'd', t: 'User research', a: 1.45, b: 2.5 },
              { phase: 'd', t: 'Synthesis and validation', a: 2, b: 3 },
              { phase: 'd', t: 'Scoping', a: 3, b: 3.5 },
              { phase: 's', t: 'Idea generation', a: 3, b: 4 },
              { phase: 's', t: 'Prioritisation', a: 3.9, b: 5 },
              { phase: 'x', t: 'Sprint: use case 1', a: 5, b: 6, sprint: true },
              { phase: 'x', t: 'Sprint: use case 2', a: 6, b: 7, sprint: true },
              { phase: 'x', t: 'Sprint: use case 3', a: 7, b: 8, sprint: true },
              { phase: 'x', t: 'Sprint: use case 4', a: 8, b: 9, sprint: true },
              { phase: 'h', t: 'Usability testing', a: 8, b: 9.5 },
              { phase: 'h', t: 'Iterations and hand-off', a: 9, b: 10 },
            ]} />
            <p className="text-label text-ink-3 mt-s60 mb-s20">Every design sprint, two weeks</p>
            <SprintDays parts={[{ t: 'Explorations', days: 'Days 1 to 3' }, { t: 'Wireframes', days: 'Days 4 to 6' }, { t: 'Review and testing', days: 'Days 7 and 8' }, { t: 'Iterate and drop', days: 'Days 9 and 10' }]} />
          </More>
        </Sec>
        <Sec n="04" name="The team" title="Our designers, working beside Vertex’s own."
          paras={['We led design and ran the research, workshops and testing, with Vertex’s product owners, engineers and leads in the room throughout.']}>
          <Team groups={[{ t: 'Our delivery design team', n: 5, us: true }, { t: 'Vertex’s designers', n: 4 }]} note="Our delivery design team of five worked alongside Vertex’s four designers." />
        </Sec>
      </Section>

      {/* Chapter 3: research */}
      <Section id="research" rail="Research">
        <Head n={3} title="Meet Tim, and the day he has." intro="Before any screen, we went to the people who call support: three streams of research, a persona drawn from them, and the team’s storyboard of Tim’s day." />
        <Sec n="05" name="Research" title="Three ways in, each covering what the others could not.">
          <Metrics cols={4} items={[{ v: '8', l: 'Expert users interviewed' }, { v: '3', l: 'Executive working sessions' }, { v: '14', l: 'Usability showstoppers found' }, { v: '32', l: 'Papers referenced' }]} />
          <More id="research-more" open="See what each research stream covered">
            <Streams items={[
              { t: 'Secondary research', d: ['Data from the portal and current experience insights', 'Participatory design sessions with stakeholders', 'How dynamic bandwidth technology was advancing'] },
              { t: 'Primary research', d: ['One-on-one interviews with end users', 'A daily cadence with stakeholders', 'Observations and challenges captured as they came up'] },
              { t: 'Application evaluation', d: ['A UX audit of the existing tool', 'Navigation, content, presentation and interaction, layer by layer'] },
            ]} />
          </More>
        </Sec>
        <Sec n="06" name="The person we designed for" title="Tim keeps the network up, and he has no time to spare."
          paras={['A persona drawn from the interviews: the person who answers to the CIO when the network goes down.']}>
          <Persona name="Tim, technology director at RCB Bank" line="Ten years as a network administrator at RCB Bank, one of Vertex’s customers. Reports to the CIO and is in charge of IT strategy and the systems the business runs on."
            needs={['Simpler network tools that make the job easier', 'Reporting and alarms he can act on', 'Assurance the network works end to end', 'A secure environment that meets standards']}
            pains={['Extremely overworked', 'Little say in technology decisions', 'Knows the technology better than the business side', 'Worried about job security']} />
          <div className="grid md:grid-cols-2 gap-6 mt-s40">
            <div><p className="text-label text-ink-3">Motivators</p><p className="text-body text-ink-2 mt-2">Keep technical costs low, with diverse and redundant networks, delivery on time against SLAs, immediate response to problems, and frequent, accurate status updates.</p></div>
            <div><p className="text-label text-ink-3">Technology priorities</p><p className="text-body text-ink-2 mt-2">A cost-effective solution that justifies the IT budget, scales with the company, flexes with demand, integrates across platforms and runs in the cloud.</p></div>
          </div>
          <div className="mt-s60 max-w-xl"><Fig src={S('dnm-story')} alt="Storyboard: Tim cannot find where to activate his circuits, depends on technical support, and a site visit is expensive" caption="Tim’s story, as a four-panel comic." /></div>
        </Sec>
        <Sec n="07" name="What users told us" title="The same frustration, at every step.">
          <Voices items={[
            { stage: 'Finding the tool', q: 'I log in to activate the circuits, but I’m not sure where to go. Feels lost, overwhelmed. Can someone tell me where to go?' },
            { stage: 'When activation fails', q: 'Some circuits failed to activate. Where can I find support for this? Is anyone available to help?' },
          ]} />
          <More id="voices-more" open="Read what users said about monitoring and reports">
            <Voices items={[
              { stage: 'Monitoring and upgrading', q: 'Done with activation somehow, now I want to watch utilisation and upgrade speed if needed. Confused again. It’s a long way to go.' },
              { stage: 'Reports', q: 'I need past orders and some reports to analyse cost. They’re hidden so deep in the tool, and I can’t remember the long IDs.' },
            ]} />
          </More>
        </Sec>
        <Sec n="08" name="The journey" title="Six stages, and where each one breaks."
          paras={['Activation was the hardest stage. Pick any stage to see what Tim does, where it breaks and what it opens up.']}>
          <Journey stages={STAGES} />
        </Sec>
      </Section>

      {/* Chapter 4: definition */}
      <Section id="definition" raised rail="Definition">
        <Head n={4} title="From everything we heard to one question." intro="Research surfaced more than one release could hold. We sorted every opportunity by impact and effort, then wrote the question every idea would be tested against." />
        <Sec n="09" name="Synthesis" title="Quick wins first, big bets named, two ideas dropped."
          paras={['Holistic automation was dropped because it would steepen the learning curve, and a larger manual support centre because it scaled the cost instead of removing it. The big bets, such as an AI chat assistant and automated reporting, were kept for later releases.']}>
          <Matrix cells={[
            { t: 'Quick wins', note: 'High impact, low effort', tone: 'now', items: ['Better discoverability and navigation in the portal', 'Interactions and layout for activation', 'Open the tool from inside the portal', 'Training, support, recovery and resolution', 'A simpler bandwidth change flow', 'Order summary shown up front'] },
            { t: 'Big bets', note: 'High impact, high effort', tone: 'later', items: ['Circuits pre-activated at installation', 'Automated bandwidth monitoring and upgrades', 'An AI chat assistant for issue resolution', 'Automated reports on orders and utilisation'] },
            { t: 'Incremental', note: 'Lower impact, low effort', tone: 'next', items: ['A more prominent place on the dashboard', 'A new utilisation visualisation', 'Restructured help documentation', 'Instant hand-off to chat support'] },
            { t: 'Eliminate', note: 'Lower impact, high effort', tone: 'drop', items: ['Holistic automation', 'A scaled manual support centre', 'Rewriting all support documentation'] },
          ]} />
        </Sec>
        <Sec n="10" name="The problem to solve" title="How might we help customers activate sites, upgrade bandwidth and optimise cost, with ease?">
          <Themes items={[
            { t: 'Find it in the portal', d: 'Entry points where customers already look, a shallow structure, and direct calls to action.', parts: ['Entry points', 'Shallow IA', 'New navigation'] },
            { t: 'A space of its own', d: 'A dedicated network space with navigation, shortcuts, data views and functions, plus search that understands what users look for.', parts: ['Activation status', 'Shortcuts', 'Search'] },
            { t: 'Bandwidth and orders', d: 'Over and under used circuits made visible, orders and their status in one place, and reports to download.', parts: ['Utilisation', 'Orders', 'Reports'] },
            { t: 'Help that knows the context', d: 'Help topics restructured into tutorials, guides and contacts, with live chat a click away.', parts: ['Tutorials', 'Guides', 'Live chat'] },
          ]} />
          <More id="themes-more" open="See all nine solution ideas we weighed before these four">
            <ul className="list-none p-0 m-0 grid md:grid-cols-3 gap-x-8">
              {['A banner with network information and actions', 'A read-only space in the portal that needs no entitlement', 'A lightweight space for network functions inside the portal', 'Push notifications, with a split view for alerts you can act on', 'A dashboard with aggregated data and the top circuits', 'A pop-up at the bottom with product tool alerts and actions', 'A bar of key product tool functions below the banner', 'A menu icon listing every product tool', 'A single pane of glass with activations and utilisation'].map(t => <li key={t} className="hairline-top py-3 text-body text-ink-2">{t}</li>)}
            </ul>
          </More>
        </Sec>
        <Sec n="11" name="Information architecture" title="One space with four areas, and every task close to the surface.">
          <SpaceMap
            areas={[{ t: 'Navigation', d: 'Dashboard, network products, orders, reports, help and support.' }, { t: 'Shortcuts', d: 'The most frequent tasks, one click away.' }, { t: 'Data at a glance', d: 'Circuits by status, and utilisation over and under limit.' }, { t: 'Functions', d: 'Activate, modify bandwidth, download reports.' }]}
            tree={[{ t: 'All circuits', kids: ['Circuit overview', 'Activation', 'Modify bandwidth'] }, { t: 'Bandwidth utilisation', kids: ['Circuit utilisation'] }, { t: 'Orders', kids: ['Circuit orders', 'All orders'] }, { t: 'Reports', kids: ['Circuit reports', 'All reports'] }, { t: 'Help and documentation', kids: ['Portal chat', 'Alerts and notifications'] }]} />
        </Sec>
      </Section>

      {/* Chapter 5: the decision */}
      <Section id="decision" rail="The decision">
        <Head n={5} title="Where should the tool live?" intro="The decision that shaped adoption most. New users had to find it, expert users could not be slowed down, and the portal already had patterns people knew." />
        <Sec n="12" name="The options" title="Seven placements explored. Six set aside after review with Vertex’s digital UX team."
          paras={['Each one answered the same three questions: is it easy to find, does it stay out of the experts’ way, and is it consistent with the portal. Open any placement to see what worked and why it was set aside.']}>
          <Options items={OPTIONS} />
        </Sec>
        <Sec n="13" name="What we kept" title="The navigation people already use, with a guided tour for what is new.">
          <Fig src={O('dnetworx-06.png')} alt="The portal’s redesigned navigation showing the network tool’s functions in a mega menu, and a What’s New guide" caption="The mega menu shows the network functions; “What’s New” introduces them to new users." />
        </Sec>
      </Section>

      {/* Chapter 6: the design */}
      <Section id="design" raised rail="The design">
        <Head n={6} title="Use cases, designed one sprint at a time." intro="Each flow below is the working prototype playing on its own, with fictional data. Pick one to watch it, or open the prototype to use it." />
        <Sec n="14" name="Try the flows" title="Activate a circuit, upgrade its bandwidth, get help.">
          <UseCases items={USE_CASES} />
        </Sec>
        <Sec n="15" name="Before and after" title="Three moves, applied to every screen."
          paras={['Compared screen by screen against the tool that existed, in a detailed comparison document for the client.']}>
          <Moves items={[
            { t: 'Consistent interface', beforeImg: P('before-1'), draw: 'layout', before: 'Dense tables with every field shown at once, and a different layout on each page.', after: 'A list of circuits beside a details panel, tabs for overview, utilisation, orders and reports, and one layout across the space.', afterImg: P('circuits'), afterAlt: 'The circuits list beside a circuit’s overview and tabs' },
            { t: 'Usability', beforeImg: P('before-2'), draw: 'help', before: 'Documentation as a long list of links, separate from the task in hand.', after: 'Help and support beside the task: guides, important links and a way to reach a person.', afterImg: P('help'), afterAlt: 'The help and support page with suggested questions and guides' },
            { t: 'Capability', beforeImg: P('before-3'), draw: 'status', before: 'Activation status as raw system output that only a specialist could read.', after: 'Activation shown as a checklist of steps, each one clearly passed, running or still to do, with the system output one click away.', afterImg: `${B}images/case-studies/dnetworx-film/pr-checks.webp`, afterAlt: 'The activation window showing each check with its own result' },
          ]} />
        </Sec>
      </Section>

      {/* Chapter 7: validation */}
      <Section id="validation" rail="Validation">
        <Head n={7} title="Tested with the people who use it." intro="A formal summative usability test of the integrated prototype: real users, real tasks, two measures, and a list of fixes that went back into the design." />
        <Sec n="16" name="The usability test" title="Eight one-to-one sessions, six tasks, two measures."
          paras={['The usability testing exercise ran as remote, one-to-one sessions, each with a moderator, observers and one representative user who matched our target archetypes. Users thought aloud through six tasks, rated each task straight after, and gave summative feedback at the end.']}>
          <div className="grid md:grid-cols-3 gap-4">
            {[['Welcome and introduction', 'Part 1', 'Context, thinking aloud, permission to record, questions on their day-to-day use.'], ['Six tasks', 'Part 2', 'A scenario for each task, done without help, with questions straight after each one.'], ['Summative feedback', 'Part 3', 'A usability scale, what they liked most, what they did not, and anything else.']].map(([t, m, d]) => (
              <div key={t} className="rounded-3 border p-6 bg-surface-1" style={{ borderColor: 'var(--line-1)' }}><p className="text-label text-ink-3">{m}</p><p className="text-title text-white mt-2">{t}</p><p className="text-body-sm text-ink-2 mt-2">{d}</p></div>
            ))}
          </div>
          <More id="tasks-more" open="See the six tasks users performed" close="Hide the tasks">
            <Expandable items={TASKS.map((x, i) => ({ t: x.t, kicker: `Task ${i + 1}`, body: x.d }))} />
          </More>
        </Sec>
        <Sec n="17" name="How it scored" title="Low effort, low frustration, and nearly every task completed."
          paras={['After each task, users rated it on a task load index adapted from NASA’s, on a simple five-point scale. At the end they answered a shortened System Usability Scale. Both came back positive, and both pointed at the same two weak spots.']}>
          <TLX rows={[{ t: 'Mental demand', v: 1.2, best: 'low' }, { t: 'Effort', v: 1.6, best: 'low' }, { t: 'Frustration', v: 1.4, best: 'low' }, { t: 'Successful performance', v: 4.9, best: 'high' }]} />
          <p className="text-body-sm text-ink-3 mt-s30">Average across all participants and tasks.</p>
          <More id="scores-more" open="Compare the easiest task with the hardest" close="Hide the comparison">
            <div className="grid md:grid-cols-2 gap-10">
              <div><p className="text-title text-white mb-s30">Task 1: find a circuit’s details</p><TLX rows={[{ t: 'Mental demand', v: 1.5, best: 'low' }, { t: 'Effort', v: 1.8, best: 'low' }, { t: 'Frustration', v: 1.3, best: 'low' }, { t: 'Performance', v: 4.5, best: 'high' }]} /></div>
              <div><p className="text-title text-white mb-s30">Task 5: utilisation and upgrade</p><TLX rows={[{ t: 'Mental demand', v: 1.7, best: 'low' }, { t: 'Effort', v: 2.3, best: 'low' }, { t: 'Frustration', v: 2, best: 'low' }, { t: 'Performance', v: 3.7, best: 'high' }]} /></div>
            </div>
            <p className="text-body text-ink-2 mt-s40 max-w-measure-xl">The two hardest moments: a first-time user finding notifications and alerts, and the bandwidth upgrade flow, where users looked for ways to skip inputs they did not need.</p>
          </More>
        </Sec>
        <Sec n="18" name="What we changed" title="Eighteen insights went back into the design.">
          <Metrics cols={4} items={[{ v: '18', l: 'Feedback insights incorporated' }, { v: '3', l: 'Navigation issues fixed' }, { v: '11', l: 'Interaction issues fixed' }, { v: '5', l: 'Effectiveness issues resolved' }]} />
          <More id="fixes-more" open="See every fix, and the suggestions we chose not to take" close="Hide the fixes">
            <div className="grid md:grid-cols-2 gap-10">
              <div><p className="text-label text-signal-ink">Fixed after testing</p>
                <ul className="list-none p-0 m-0 mt-s20 flex flex-col">{['A shallower menu to reach the network tool, and the option to make its dashboard your home page', 'A guided tour of what is new, for first-time users', 'A more prominent alerts icon, with push notifications', 'Search on the dashboard to find a circuit by ID', 'Circuit cards with the address and VPN name users asked for', 'Status donuts you can click to filter', 'Filters on inner pages you can switch on and off', 'A clear, consistent call to action for bandwidth changes', 'Scheduling and EF real-time CAR made optional in the upgrade', 'Orders identified by service instance ID'].map(t => <li key={t} className="hairline-top py-3 text-body text-ink-2">{t}</li>)}</ul></div>
              <div><p className="text-label text-ink-3">Not taken, for consistency, scope or feasibility</p>
                <ul className="list-none p-0 m-0 mt-s20 flex flex-col">{['Other entry points for first-time users beyond the global menu', 'An even more prominent notification area', 'A highlighted secondary menu', 'A fully customisable dashboard', 'An entry from the portal’s Services section'].map(t => <li key={t} className="hairline-top py-3 text-body text-ink-2">{t}</li>)}</ul></div>
            </div>
          </More>
        </Sec>
      </Section>

      {/* Chapter 8: impact */}
      <Section id="impact" raised rail="The impact">
        <Head n={8} title="Customers started doing it themselves." />
        <Sec n="19" name="Outcome" title="More activations through self-serve, within two months of release.">
          <Metrics items={[{ v: '61.3%', l: 'Of site activations done in the tool two months after release, up from 39.9%' }, { v: '$446K', l: 'Saved through self-serve activation in those two months' }, { v: '$5M', l: 'Saving reported by the client' }]} />
        </Sec>
      </Section>

      <Closing id="reflection" label="Closing reflection" title="The best self-serve feature is the one customers can find."
        body="Most of what made dNetWorX work was decided before the screens: who Tim is, what to fix first, and where the tool should live. Then we tested it with the people who use it, and changed what they struggled with."
        quote="Right from day one, Amit established himself as an expert who understood the Customer Experience journey. This application is external client-facing, 70k+ customers, and customer experience is critical to the company brand, customer retention, and pivot to digital experience."
        cite="Mitesh S., Associate Director, Accenture CMT, US" />
    </div>
  )
}
