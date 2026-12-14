import React, { useEffect, useState } from "react";
import { Footer, Slide, SlideHeader, rise, type SlideProps } from "./shared";
import { COMMANDMENTS, COMMANDMENT_CASES } from "./data";
import "./ui5";

/* ---------------------------------------------------------------------------
   Commandment cases: a screen where it fails, then (one click) the resolved
   screen and the fix. The mock screens are composed from deck tokens and
   UI5 buttons, tags and icons.
   --------------------------------------------------------------------------- */

function MockScreen({ title, resolved, visible, onToggle, children }: {
  title: string; resolved?: boolean; visible: boolean; onToggle: () => void; children: React.ReactNode;
}) {
  return (
    <div className={`mk ${visible ? "" : "mk-hidden"}`} aria-hidden={!visible} inert={!visible}>
      <div className="mk-bar">
        <span className="mk-dots" aria-hidden="true"><span /><span /><span /></span>
        <p className="mk-title">{title}</p>
        <ui5-tag design={resolved ? "Positive" : "Negative"}>{resolved ? "Resolved" : "Where it fails"}</ui5-tag>
      </div>
      <div className="mk-body">
        {children}
        <div className="mk-foot" data-deck-interactive>
          {resolved ? (
            <ui5-button design="Transparent" icon="undo" onClick={(e: React.MouseEvent) => { e.stopPropagation(); onToggle(); }}>Show the failure</ui5-button>
          ) : (
            <ui5-button design="Emphasized" endIcon="navigation-right-arrow" onClick={(e: React.MouseEvent) => { e.stopPropagation(); onToggle(); }}>Fix it</ui5-button>
          )}
        </div>
      </div>
    </div>
  );
}

// Static, non-interactive controls inside the mock screens
function MockActions({ children }: { children: React.ReactNode }) {
  return <div className="mk-row" inert>{children}</div>;
}

function Chip({ children, menu }: { children: React.ReactNode; menu?: boolean }) {
  return (
    <span className="mk-chip">
      {children}
      {menu && <ui5-icon name="slim-arrow-down" className="mk-chip-icon" />}
    </span>
  );
}

const CHART = [38, 62, 30, 80, 54, 92, 44, 70, 26, 58, 86, 40, 66, 34, 76, 50];

const CASES: { failure: React.ReactNode; resolved: React.ReactNode }[] = [
  {
    failure: (
      <>
        <div className="mk-chips">{["Region", "Category", "Movement", "Last 12 months"].map((c) => <Chip menu key={c}>{c}</Chip>)}</div>
        <div className="mk-stats four">
          {[["3,412", "fast-moving"], ["1,240", "slow-moving"], ["386", "non-moving"], ["920", "seasonal"]].map(([v, l]) => (
            <div key={l}><p className="mk-stat neutral">{v}</p><p className="mk-p">{l}</p></div>
          ))}
        </div>
        <div className="mk-chart" aria-hidden="true">{CHART.map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}</div>
        <p className="deck-label muted">Movement by category · 14,000 parts</p>
      </>
    ),
    resolved: (
      <>
        <p className="mk-h">3 decisions for today, Ravi, most urgent first</p>
        <div className="mk-list">
          {[
            ["Stock", "Positive", "400 shock absorbers, Pune", "monsoon in 3 weeks, 180 repairs at risk"],
            ["Relocate", "Information", "60 AC compressors, Nagpur to Mumbai", "idle 5 months there, short here"],
            ["Release", "Critical", "386 non-moving trim parts", "idle 14 months, frees working capital"],
          ].map(([act, design, what, why]) => (
            <div className="mk-li" key={act}>
              <span className="mk-act"><ui5-tag design={design}>{act}</ui5-tag></span>
              <div className="deck-grow"><p className="mk-p deck-strong">{what}</p><p className="mk-why">{why}</p></div>
              <span inert><ui5-button design="Default">Approve</ui5-button></span>
            </div>
          ))}
        </div>
      </>
    ),
  },
  {
    failure: (
      <>
        <div className="mk-card">
          <p className="deck-label muted">Recommendation</p>
          <p className="mk-h">Stock 400 shock absorbers</p>
        </div>
        <MockActions><ui5-button design="Emphasized">Approve</ui5-button></MockActions>
      </>
    ),
    resolved: (
      <>
        <div className="mk-card">
          <div className="deck-row spread">
            <p className="deck-label muted">Recommendation</p>
            <ui5-tag design="Critical">Confidence: medium</ui5-tag>
          </div>
          <p className="mk-h">Stock 400 shock absorbers by 12 Jun</p>
          <p className="mk-p"><span className="deck-strong">Why:</span> the monsoon starts in 3 weeks, and suspension repairs here doubled in each of the last 3 monsoons. Likely range: 320 to 460.</p>
          <div className="mk-chips">{["Vehicle age and mileage", "Failures, 3 monsoons", "Service orders"].map((c) => <Chip key={c}>{c}</Chip>)}</div>
          <p className="mk-note">I can’t see live stock in 40 of the 380 workshops here.</p>
        </div>
        <MockActions><ui5-button design="Emphasized">Approve 400</ui5-button><ui5-button design="Default">Adjust</ui5-button></MockActions>
      </>
    ),
  },
  {
    failure: (
      <div className="mk-center">
        <div className="mk-toast">
          <span className="mk-ok"><ui5-icon name="accept" /></span>
          <div>
            <p className="mk-h">Done. I raised orders for 12,000 parts across 380 workshops.</p>
            <p className="mk-p muted">Just now</p>
          </div>
        </div>
      </div>
    ),
    resolved: (
      <>
        <p className="mk-h">Monsoon plan ready for 380 workshops</p>
        <div className="mk-list">
          <div className="mk-li">
            <span className="mk-box on"><ui5-icon name="accept" /></span>
            <p className="mk-p deck-grow"><span className="deck-strong">2,100 parts moved between workshops</span> · within policy, can go now</p>
          </div>
          <div className="mk-li warn">
            <span className="mk-box" />
            <p className="mk-p deck-grow"><span className="deck-strong">9,900 parts on new orders</span> · commits working capital, needs approval</p>
          </div>
        </div>
        <MockActions><ui5-button design="Emphasized">Run the transfers</ui5-button><ui5-button design="Default">Review the orders</ui5-button></MockActions>
        <p className="mk-note">Transfers can be recalled until they are dispatched.</p>
      </>
    ),
  },
  {
    failure: (
      <>
        <div className="mk-chat">
          <p className="mk-wall">Availability results for your query: part 41601M68P00 (rear shock absorber assembly, LH) is not available at this location; alternative part 41601M68P10 may be compatible subject to variant; nearby stock was found at the following locations: Pune Central (quantity 4), Hadapsar (quantity 2), Chakan (quantity 0, in transit)…</p>
        </div>
        <p className="mk-input">Type your query…</p>
      </>
    ),
    resolved: (
      <>
        <div className="mk-row">
          <span className="mk-mic"><ui5-icon name="microphone" /></span>
          <p className="mk-p deck-strong">“Rear shock for a 2019 hatchback?”</p>
        </div>
        <div className="mk-card">
          <p className="mk-h">Not here. 4 at Pune Central, 6 km away.</p>
          <p className="mk-p">It can reach you by 4 pm today.</p>
        </div>
        <MockActions><ui5-button design="Emphasized">Reserve 1</ui5-button><ui5-button design="Default">Order for tomorrow</ui5-button></MockActions>
        <div className="mk-chips" inert>
          <ui5-button design="Transparent" icon="camera">Scan the old part</ui5-button>
          <ui5-button design="Transparent" icon="document-text">Read out the job card</ui5-button>
        </div>
      </>
    ),
  },
  {
    failure: (
      <>
        <p className="mk-h">To forecast the new model, tell me:</p>
        <div className="mk-form">
          {["Similar models", "Expected sales by city", "Failure rates", "Seasonal factors", "Launch date", "Workshops to cover"].map((f) => (
            <div key={f}><p className="deck-label muted">{f}</p><span className="mk-field" /></div>
          ))}
        </div>
      </>
    ),
    resolved: (
      <>
        <div className="mk-card">
          <p className="mk-h">Opening stock for 1,200 launch workshops</p>
          <p className="mk-p">With no failure history yet, I learned from the two closest platforms.</p>
        </div>
        <div className="mk-chips">{["2 similar platforms", "Launch cities from the sales plan", "Monsoon factor on"].map((c) => <Chip key={c}>{c} · <span className="accent">change</span></Chip>)}</div>
        <div className="mk-row">
          <p className="mk-p"><span className="deck-strong">One question:</span> does the launch include a CNG variant?</p>
          <span className="mk-row tight" inert><ui5-button design="Default">Yes</ui5-button><ui5-button design="Default">No</ui5-button></span>
        </div>
      </>
    ),
  },
  {
    failure: (
      <div className="mk-center">
        <div className="mk-error">
          <p className="mk-h"><ui5-icon name="message-warning" design="Critical" className="mk-inline-icon" />Forecast unavailable.</p>
          <p className="mk-p muted">Error 503. Please try again later.</p>
          <MockActions><ui5-button design="Default">Retry</ui5-button></MockActions>
        </div>
      </div>
    ),
    resolved: (
      <>
        <div className="mk-card warn">
          <p className="mk-h">The recall feed didn’t update last night.</p>
          <p className="mk-p">This week’s forecast leaves out the brake recall campaign, so brake pad demand may be too low in 12 clusters.</p>
        </div>
        <MockActions><ui5-button design="Emphasized">Retry the feed</ui5-button><ui5-button design="Default">Use last week’s recall data</ui5-button></MockActions>
        <p className="mk-note">Everything else is current as of 06:40 today.</p>
      </>
    ),
  },
  {
    failure: (
      <>
        <p className="mk-h">Plan executed.</p>
        <div className="mk-log">
          {[88213, 88214, 88215, 88216, 88217, 88218].map((n) => <p key={n}>PO-{n} · Order created</p>)}
        </div>
      </>
    ),
    resolved: (
      <>
        <div className="mk-row">
          <span className="mk-ok lg"><ui5-icon name="accept" /></span>
          <p className="mk-h">The West region is monsoon-ready, Ravi</p>
        </div>
        <div className="mk-stats">
          {[["94%", "workshops stocked"], ["1,240", "slow movers put to use"], ["0", "stock-outs this week"]].map(([v, l]) => (
            <div key={l}><p className="mk-stat">{v}</p><p className="mk-p">{l}</p></div>
          ))}
        </div>
        <p className="mk-p">Next: AC parts for summer. A draft plan will be ready in March.</p>
        <MockActions><ui5-button design="Default">See the summer plan</ui5-button></MockActions>
      </>
    ),
  },
];

function SlideCommandmentCase({ sn, total, active, step, index }: SlideProps & { index: number }) {
  // One click through the deck reveals the fix; the buttons inside the mock toggle it too
  const [override, setOverride] = useState<boolean | null>(null);
  useEffect(() => setOverride(null), [step, active]);
  const fixed = override ?? step >= 1;
  const info = COMMANDMENT_CASES[index];
  const screens = CASES[index];
  const toggle = () => setOverride(!fixed);
  return (
    <Slide active={active} className="slide-dense">
      <SlideHeader kicker={`${String(index + 1).padStart(2, "0")} of 07`} blue title={COMMANDMENTS[index].title} />
      <div className="content middle">
        <div className="case">
          <div className="case-host rise" style={rise(0)}>
            <MockScreen title={info.screen} visible={!fixed} onToggle={toggle}>{screens.failure}</MockScreen>
            <MockScreen title={info.resolved} resolved visible={fixed} onToggle={toggle}>{screens.resolved}</MockScreen>
          </div>
          <div className="case-side rise" style={rise(1)}>
            <p className="deck-label case-label-fail">The failure</p>
            <p className="case-why">{info.failure}</p>
            <div className={`case-fix ${fixed ? "shown" : ""}`} aria-hidden={!fixed}>
              <p className="deck-label accent">The fix</p>
              <p className="case-stmt">{info.fix}</p>
            </div>
          </div>
        </div>
      </div>
      <Footer slideNum={sn} total={total} />
    </Slide>
  );
}

export const SlideC1 = (p: SlideProps) => <SlideCommandmentCase {...p} index={0} />;
export const SlideC2 = (p: SlideProps) => <SlideCommandmentCase {...p} index={1} />;
export const SlideC3 = (p: SlideProps) => <SlideCommandmentCase {...p} index={2} />;
export const SlideC4 = (p: SlideProps) => <SlideCommandmentCase {...p} index={3} />;
export const SlideC5 = (p: SlideProps) => <SlideCommandmentCase {...p} index={4} />;
export const SlideC6 = (p: SlideProps) => <SlideCommandmentCase {...p} index={5} />;
export const SlideC7 = (p: SlideProps) => <SlideCommandmentCase {...p} index={6} />;
