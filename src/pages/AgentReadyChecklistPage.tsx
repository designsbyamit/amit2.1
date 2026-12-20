import { Section } from '../components/case/Chapter'

/** Resources · Designing for agents: the 8 part checklist promised in the Instagram reel of 21 Dec 2026. Example data is fictional. */
const parts: { t: string; rule: string; checks: string[]; ex: string }[] = [
  { t: 'What it can do', rule: 'Spell out every action. A button is not an action.', checks: ['Is every action named by what it does?', 'Does each action say what it needs, what it returns and its limits?', 'Can an agent find the full list of actions without clicking around?'], ex: 'Change booking. Needs new dates. Limit up to ₹9,000. Returns the new booking.' },
  { t: 'Shared meaning', rule: 'One word, one meaning, everywhere.', checks: ['Do key words like paid, booked or customer mean the same thing on every screen and in every system?', 'Are units, currencies and time zones written out?', 'Is there one place that defines your terms?'], ex: 'Paid means money received. Booked means room held and confirmed.' },
  { t: 'Who it acts for', rule: 'Know whose agent it is, and how far it may go.', checks: ['Does the product know which person the agent acts for?', 'Are permissions specific, like can book but cannot cancel?', 'Are there spend or volume limits the person set?'], ex: 'Acting for Priya. Can book. Cannot cancel. Spend limit ₹10,000.' },
  { t: 'Rules up front', rule: 'State the rules before it acts, not after it fails.', checks: ['Are policies, deadlines and approval steps readable before the action?', 'Are fees and penalties stated with amounts?', 'Does the agent know which steps need a human approval?'], ex: 'Free cancellation until 22 Dec, 6 PM. After that, a ₹1,500 fee.' },
  { t: 'Results it can use', rule: 'Every outcome and error says what happens next.', checks: ['Does every action return a clear result?', 'Does every error say what failed and how to recover?', 'Can the agent tell a temporary failure from a final one?'], ex: 'Card declined. Try another card, or pay at the hotel.' },
  { t: 'Safety', rule: 'Make mistakes cheap.', checks: ['Do risky or costly steps ask for confirmation?', 'Can actions be undone, and for how long?', 'Does sending the same request twice do the work only once?'], ex: 'Same request received twice. Booked once. Charged once.' },
  { t: 'Handoffs', rule: 'Know when to stop and bring the person in.', checks: ['Is it clear which changes need the person, like a price rise or a new policy?', 'Does the handoff carry enough context for the person to decide fast?', 'Can the person hand the task back to the agent?'], ex: 'Price went up by ₹2,000. Asking Priya before booking.' },
  { t: 'Trust', rule: 'Keep a record and show the person.', checks: ['Is every agent action logged with what, why and for whom?', 'Can the person see what their agent did, in plain words?', 'Is there an undo or a way to report a wrong action?'], ex: 'Moved your booking to 24 Dec. You saved ₹600. Undo.' },
]

export default function AgentReadyChecklistPage() {
  return (
    <div className="bg-surface-0 min-h-screen">
      <header style={{ paddingTop: 'var(--header-h)' }}>
        <div className="container-site relative pt-10 md:pt-14 pb-16 md:pb-24">
          <p className="text-label text-ink-3 mt-10">Resources · Designing for agents</p>
          <h1 className="text-display-xl text-white mt-5 max-w-5xl">Agents don't look at your screens.</h1>
          <p className="text-body-lg text-ink-2 mt-6 max-w-measure-xl">More and more, the first visitor to your product is an AI agent acting for a person. It can't see your layout, colours or pictures. Use these 8 checks to design for both users: the person and their agent.</p>
          <p className="text-body text-ink-2 mt-10 pt-6 hairline-top max-w-measure-xl"><s className="text-white">"Just add labels to the buttons."</s> Labels are only the surface. Agent-ready is a system.</p>
        </div>
      </header>

      {parts.map((p, i) => (
        <Section key={p.t} id={`check-${i + 1}`} raised={i % 2 === 0}>
          <div className="grid md:grid-cols-[1fr_2fr] gap-x-10 gap-y-6">
            <div>
              <p className="text-label text-signal-ink">Check {i + 1} of 8</p>
              <h2 className="text-display-l text-white mt-4">{p.t}</h2>
              <p className="text-body-lg text-ink-2 mt-4">{p.rule}</p>
            </div>
            <div>
              <p className="text-overline text-ink-3">Ask your team</p>
              <ul className="mt-2">
                {p.checks.map(c => <li key={c} className="hairline-top py-4 text-body text-ink">{c}</li>)}
              </ul>
              <p className="text-overline text-ink-3 mt-8">Example</p>
              <p className="text-body text-ink-2 mt-2 hairline-top pt-4">{p.ex}</p>
            </div>
          </div>
        </Section>
      ))}

      <Section id="next" raised>
        <p className="text-label text-ink-3">Try it this week</p>
        <h2 className="text-display-l text-white mt-4 max-w-4xl">Labels are the surface. Agent-ready is a system.</h2>
        <p className="text-body-lg text-ink-2 mt-6 max-w-measure-xl">Pick one flow in your product and run it through all 8 checks. Which one fails first? Tell me on Instagram at @amitatinsta. The hotel examples on this page are fictional.</p>
      </Section>
    </div>
  )
}
