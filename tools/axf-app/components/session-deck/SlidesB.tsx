import React, { useEffect, useRef, useState } from "react";
import { Kicker, Footer, Slide, SlideHeader, StepDots, rise, useUI5Event, type SlideProps } from "./shared";
import { SlideMilestone } from "./SlidesA";
import {
  RESOURCES, STAGES, ASKS, WHO,
  FLOW_W, FLOW_H, NODE_W, NODE_H, FLOW_LANES, FLOW_NODES, FLOW_BADGES, FLOW_WIRES,
  FLOW_OWN, FLOW_FAILURES, FLOW_FAILURE_DIMS, SCREENS, SCREEN_AREAS, IA_SCREENS, PATTERN_KEYS, PATTERN_PAGES, PATTERNS,
  DELIGHT, CHECKLIST, GUARDRAILS, ACTIVITY, AFTER_TODAY, WORKSHEET,
  type Actor, type Mark, type IAAction,
} from "./data";
import { CoverMark, VoicePicto, CameraPicto, DropPicto, ConfirmPicto, Dot, Pulse } from "./pictograms";
import "./ui5";

const pct = (v: number) => `${(v * 100).toFixed(3)}%`;

// Absolute placement inside a fixed-aspect diagram canvas
function at(x: number, y: number, w: number, h: number, W = FLOW_W, H = FLOW_H): React.CSSProperties {
  return { left: pct(x / W), top: pct(y / H), width: w ? pct(w / W) : undefined, height: h ? pct(h / H) : undefined };
}

export const SlideM3 = (p: SlideProps) => <SlideMilestone {...p} index={2} />;
export const SlideM4 = (p: SlideProps) => <SlideMilestone {...p} index={3} />;
export const SlideM6 = (p: SlideProps) => <SlideMilestone {...p} index={5} />;

/* --------------------------------------------------------- Eight stages */
export function SlideStages({ sn, total, active }: SlideProps) {
  return (
    <Slide active={active} phase="shape">
      <SlideHeader kicker="Narrative across the agent journey" title="Eight stages, from goal to complete" />
      <div className="content middle">
        <table className="deck-table rise" style={rise(0)}>
          <colgroup><col className="col-label-sm" /></colgroup>
          <thead>
            <tr><th />{STAGES.names.map((n, i) => <th key={n}><span className="th-num">{String(i + 1).padStart(2, "0")}</span>{n}</th>)}</tr>
          </thead>
          <tbody>
            {STAGES.rows.map((r) => (
              <tr key={r.label} className={r.label === "Agent does" ? "table-highlight" : undefined}>
                <td>{r.label}</td>{r.cells.map((c, i) => <td key={`${r.label}-${i}`}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Footer slideNum={sn} total={total} />
    </Slide>
  );
}

/* ---------------------------------------- Human-agent collaboration flow */
const STEP_FOCUS: (Actor | null)[] = [null, "c", "a", "s", null];

type FlowView = { focus: Actor | null; fail: boolean };

export function SlideSwimlane({ sn, total, active, step }: SlideProps) {
  // Clicks through the deck step the views (Collector, Agent, System, Failure paths);
  // the controls let the presenter jump to any view.
  const [override, setOverride] = useState<FlowView | null>(null);
  useEffect(() => setOverride(null), [step, active]);
  const view: FlowView = override ?? { focus: STEP_FOCUS[Math.min(step, 4)], fail: step >= 4 };

  const segRef = useUI5Event<HTMLElement>("selection-change", (e) => {
    const item = (e as CustomEvent<{ selectedItems: HTMLElement[] }>).detail.selectedItems?.[0];
    const focus = (item?.dataset.focus || null) as Actor | null;
    setOverride({ focus, fail: view.fail });
  });
  const switchRef = useUI5Event<HTMLElement & { checked: boolean }>("change", (e) => {
    setOverride({ focus: view.focus, fail: (e.target as HTMLElement & { checked: boolean }).checked });
  });

  const segments: { id: Actor | null; label: string }[] = [{ id: null, label: "All" }, { id: "c", label: "Collector" }, { id: "a", label: "Agent" }, { id: "s", label: "System" }];

  return (
    <Slide active={active} phase="shape" className="slide-flow">
      <SlideHeader kicker="Human-Agent Collaboration Flow · Outcome: the right customer, the right thing, once" title="Every actor, every step, one view" />
      <div className="flow-controls" data-deck-interactive onClick={(e) => e.stopPropagation()}>
        <p className="deck-label">View</p>
        <ui5-segmented-button ref={segRef} accessibleName="Flow view">
          {segments.map((s) => (
            <ui5-segmented-button-item key={s.label} data-focus={s.id ?? ""} selected={view.focus === s.id}>{s.label}</ui5-segmented-button-item>
          ))}
        </ui5-segmented-button>
        <span className="flow-switch">
          <ui5-switch ref={switchRef} checked={view.fail} accessibleName="Failure paths" />
          Failure paths
        </span>
      </div>
      <div className="content flow-content">
        <div className="flow-canvas lanes">
          <svg viewBox={`0 0 ${FLOW_W} ${FLOW_H}`} aria-hidden="true">
            {FLOW_LANES.map((l) => (
              <rect key={l.actor} className={`flow-lane actor-${l.actor}`} x={0.5} y={l.y + 0.5} width={FLOW_W - 1} height={167} rx={10} />
            ))}
          </svg>
          {FLOW_LANES.map((l) => (
            <p key={l.actor} className={`flow-lane-label actor-${l.actor}`} style={at(20, l.y + 68, 0, 0)}>
              <span className="lane-dot" />{l.name}
            </p>
          ))}
          {FLOW_NODES.map((n, i) => (
            <div key={n.n} className={`flow-node actor-${n.actor} rise`} style={{ ...at(n.x, n.y, NODE_W, NODE_H), ...rise(i) }}>
              <p className="flow-node-title"><span className="flow-step">{n.n}</span>{n.title}</p>
              <p className="flow-node-out">{n.out}</p>
            </div>
          ))}
          {FLOW_BADGES.map((b) => (
            <p key={`${b.text}-${b.right}`} className="flow-badge" style={{ right: pct(1 - b.right / FLOW_W), top: pct(b.y / FLOW_H) }}>{b.text}</p>
          ))}
          <svg viewBox={`0 0 ${FLOW_W} ${FLOW_H}`} role="img" aria-label="Connectors between the steps">
            {FLOW_WIRES.map((w) => (
              <g key={w.d}>
                <path d={w.d} className={`flow-wire ${w.handoff ? "handoff" : ""}`} />
                <path d={w.d} className="flow-wire-hit"><title>{w.tip}</title></path>
                <circle cx={w.port[0]} cy={w.port[1]} r={7} className={`flow-port ${w.handoff ? "handoff" : ""}`}><title>{w.portTip}</title></circle>
                {w.inputs?.map((inp, k) => (
                  <circle key={inp.tip} cx={w.port[0]} cy={w.port[1] + 26 + k * 20} r={6.5} className="flow-input" style={{ fill: `var(--deck-input-${inp.color})` }}><title>{inp.tip}</title></circle>
                ))}
              </g>
            ))}
            <g>
              <Dot cx={170} cy={460} r={7} delay={0.2} />
              <Pulse cx={170} cy={460} r={7} delay={1.4} />
              <title>Start: the overnight sync begins the flow</title>
            </g>
          </svg>

          {(Object.keys(FLOW_OWN) as Actor[]).map((actor) => (
            <svg key={actor} viewBox={`0 0 ${FLOW_W} ${FLOW_H}`} className={`flow-layer actor-${actor} ${view.focus === actor && !view.fail ? "" : "flow-hidden"}`} aria-hidden="true">
              {FLOW_OWN[actor].dim.map(([y, h]) => <rect key={y} x={0} y={y} width={FLOW_W} height={h} className="flow-dim" />)}
              {FLOW_OWN[actor].arrows.map(([x1, x2, y]) => (
                <g key={x1}>
                  <path d={`M${x1} ${y} L${x2} ${y}`} className="flow-own" />
                  <path d={`M${x2 - 6} ${y - 6} L${x2 + 1} ${y} L${x2 - 6} ${y + 6}`} className="flow-own-head" />
                </g>
              ))}
            </svg>
          ))}

          <div className={`flow-layer flow-fail-layer ${view.fail ? "" : "flow-hidden"}`} aria-hidden={!view.fail}>
            <svg viewBox={`0 0 ${FLOW_W} ${FLOW_H}`} aria-hidden="true">
              {FLOW_FAILURE_DIMS.map(([x, y]) => <rect key={x} x={x} y={y} width={264} height={146} rx={8} className="flow-dim" />)}
            </svg>
            {FLOW_FAILURES.map((f) => (
              <div key={f.n} className="flow-node fail" style={at(f.x, f.y, NODE_W, NODE_H)}>
                <p className="flow-node-title"><span className="flow-step">{f.n}</span>{f.title}</p>
                <p className="flow-node-out">{f.text}</p>
              </div>
            ))}
            {FLOW_BADGES.filter((b) => b.text !== "Person only").map((b) => (
              <p key={`f-${b.right}`} className="flow-badge" style={{ right: pct(1 - b.right / FLOW_W), top: pct(b.y / FLOW_H) }}>{b.text}</p>
            ))}
          </div>
        </div>
        <div className="flow-legend">
          <p><span className="legend-swatch accent-swatch" />Handoff between Meera and the agent</p>
          <p><span className="legend-swatch neutral-swatch" />Data between a step and a system</p>
          <p><span className="flow-badge static">L1 to L3</span>How much the agent does alone</p>
        </div>
        <StepDots total={4} current={step} />
      </div>
      <Footer slideNum={sn} total={total} />
    </Slide>
  );
}

/* ------------------------------------------------------------ Screen flow */
const SF_H = 510;
const SCREEN_X = [0.5, 465.2, 929.8, 1394.5];

function MiniScreen({ x, children }: { x: number; children: React.ReactNode }) {
  return (
    <g>
      <rect x={x} y={40.5} width={270} height={180} rx={10} className="sf-screen" />
      <path d={`M${x} 66.5 H${x + 270}`} className="sf-bar" />
      {[14, 26, 38].map((dx) => <circle key={dx} cx={x + dx} cy={53.5} r={3} className="sf-light" />)}
      {children}
    </g>
  );
}

export function SlideScreenFlow({ sn, total, active }: SlideProps) {
  const [w, c, e, f] = SCREEN_X;
  return (
    <Slide active={active} phase="shape">
      <SlideHeader kicker="User flow · Scenario: clear the top customer" title="How Meera moves through the UI" />
      <div className="content middle">
        <div className="flow-canvas screens">
          <svg viewBox={`0 0 ${FLOW_W} ${SF_H}`} role="img" aria-label="User flow: worklist, customer workspace, email draft, follow-ups">
            <MiniScreen x={w}>
              <circle cx={22.5} cy={88.5} r={4} className="sf-agent-dot" />
              <path d="M36.5 88.5 H150.5" className="sf-text" />
              {[118.5, 148.5, 178.5].map((y) => (
                <g key={y}><circle cx={22.5} cy={y} r={4} className="sf-muted-dot" /><path d={`M36.5 ${y} H150.5`} className="sf-text-faint" /></g>
              ))}
              <rect x={172.5} y={78.5} width={84} height={118} rx={6} className="sf-agent-outline" />
            </MiniScreen>
            <MiniScreen x={c}>
              <path d="M481.2 88.5 H585.2" className="sf-text-strong" />
              <path d="M481.2 108.5 H555.2" className="sf-text" />
              {[136.5, 158.5, 180.5].map((y) => <path key={y} d={`M481.2 ${y} H595.2`} className="sf-text" />)}
              <rect x={613.2} y={80.5} width={108} height={122} rx={6} className="sf-agent-zone" />
              <path d="M625.2 100.5 H701.2" className="sf-text-strong" />
              <path d="M625.2 120.5 H685.2" className="sf-text" />
              <rect x={625.2} y={166.5} width={44} height={20} rx={4} className="sf-cta" />
              <rect x={675.2} y={166.5} width={36} height={20} rx={4} className="sf-ghost" />
            </MiniScreen>
            <MiniScreen x={e}>
              <path d="M945.8 86.5 H1079.8" className="sf-text-strong" />
              {[[112.5, 1159.8], [130.5, 1179.8], [148.5, 1139.8], [166.5, 1089.8]].map(([y, x2]) => <path key={y} d={`M945.8 ${y} H${x2}`} className="sf-text" />)}
              <rect x={945.8} y={188.5} width={120} height={20} rx={10} className="sf-agent-outline solid" />
              <rect x={1115.8} y={186.5} width={70} height={24} rx={4} className="sf-cta" />
            </MiniScreen>
            <MiniScreen x={f}>
              <path d="M1424.5 86.5 V194.5" className="sf-text-faint" />
              {[[88.5, 1584.5], [122.5, 1614.5], [156.5, 1564.5], [190.5, 1594.5]].map(([y, x2], i) => (
                <g key={y}>
                  <circle cx={1424.5} cy={y} r={5} className={i === 1 ? "sf-cta" : "sf-muted-dot"} />
                  <path d={`M1440.5 ${y} H${x2}`} className="sf-text" />
                </g>
              ))}
              <rect x={1580.5} y={184.5} width={70} height={24} rx={4} className="sf-ghost" />
            </MiniScreen>
            {[[282, 452.7], [746.7, 917.3], [1211.3, 1382]].map(([x1, x2]) => (
              <g key={x1} className="sf-main">
                <path d={`M${x1} 170 H${x2}`} />
                <path d={`M${x2 - 9} 162 L${x2} 170 L${x2 - 9} 178`} />
              </g>
            ))}
            <path d="M1529 40 V26 Q1529 16 1519 16 H262 Q252 16 252 26 V38" className="sf-loop" />
            <path d="M246 31 L252 39 L258 31" className="sf-loop" />
            <circle cx={60} cy={18} r={6} className="sf-cta sf-start" />
            <path d="M60 26 V38" className="sf-main-line" />
            {SCREEN_X.map((x) => <path key={x} d={`M${x + 19.5} 310 V330`} className="sf-state-link" />)}
            {SCREEN_AREAS.map((a) => {
              const x1 = SCREEN_X[a.from] + 1.5;
              const x2 = SCREEN_X[a.to] + 268.5;
              return <path key={a.label} d={`M${x1} 446 V462 M${x1} 454 H${x2} M${x2} 446 V462`} className="sf-area" />;
            })}
          </svg>
          {SCREENS.map((s, i) => (
            <React.Fragment key={s.name}>
              <p className="sf-name" style={at(SCREEN_X[i], 234, 0, 0, FLOW_W, SF_H)}>{s.name}</p>
              <p className="sf-steps" style={at(SCREEN_X[i], 274, 0, 0, FLOW_W, SF_H)}>{s.steps.toUpperCase()}</p>
              {s.action && <p className="sf-action" style={at(SCREEN_X[i] + 284, 112, 167, 0, FLOW_W, SF_H)}>{s.action}</p>}
              <div className="sf-state rise" style={{ ...at(SCREEN_X[i], 330, 270, 0, FLOW_W, SF_H), ...rise(i) }}>
                <p className="deck-label">{s.stateKind}</p>
                <p>{s.state}</p>
              </div>
            </React.Fragment>
          ))}
          {SCREEN_AREAS.map((a) => {
            const x1 = SCREEN_X[a.from];
            const x2 = SCREEN_X[a.to] + 270;
            return <p key={a.label} className="sf-area-label" style={at(x1, 472, x2 - x1, 0, FLOW_W, SF_H)}>{a.label.toUpperCase()}</p>;
          })}
          <p className="sf-loop-label" style={at(884, 16, 0, 0, FLOW_W, SF_H)}>Next customer</p>
          <p className="sf-action start" style={at(76, 0, 150, 0, FLOW_W, SF_H)}>Morning alert</p>
        </div>
      </div>
      <Footer slideNum={sn} total={total} />
    </Slide>
  );
}

/* -------------------------------------------------- Information architecture */
const ACTION_DESIGN: Record<IAAction["level"], string> = { Primary: "Emphasized", Secondary: "Default", Tertiary: "Transparent" };

function PatternNums({ ids }: { ids?: string[] }) {
  if (!ids?.length) return null;
  return <span className="ia-patterns">{ids.map((id) => <span key={id} className="pattern-num">{id}</span>)}</span>;
}

// Each screen as sections (who fills it, what data, in what form) and its actions in priority order
function IAColumns({ withPatterns }: { withPatterns?: boolean }) {
  return (
    <div className="wf-row ia-row">
      {IA_SCREENS.map((scr, i) => (
        <div className="wf-col rise" style={rise(i)} key={scr.name}>
          <p className="deck-label">Interface {i + 1}</p>
          <h3>{scr.name}</h3>
          <div className="ia-tree">
            {scr.sections.map((sec) => (
              <div key={sec.name} className={`zone inline ${sec.who === "a" ? "agent" : "person"} ${withPatterns && !sec.patterns ? "quiet" : ""}`}>
                <div className="deck-grow">
                  <p className="zone-title">{sec.name}</p>
                  <p className="zone-note">{sec.data} · <span className="deck-ink">{sec.form}</span></p>
                </div>
                {withPatterns && <PatternNums ids={sec.patterns} />}
              </div>
            ))}
          </div>
          <div className="ia-actions" inert>
            {scr.actions.map((a) => (
              <div className="ia-action" key={a.level}>
                <p className="ia-level">{a.level}</p>
                <ui5-button design={ACTION_DESIGN[a.level]}>{a.label}</ui5-button>
                {withPatterns && <PatternNums ids={a.patterns} />}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function SlideIA({ sn, total, active }: SlideProps) {
  return (
    <Slide active={active} phase="shape" className="slide-dense">
      <SlideHeader kicker="Information architecture" title="What each interface holds, and what it asks" />
      <div className="content">
        <IAColumns />
        <div className="flow-legend">
          <p><span className="legend-swatch box agent-swatch" />Written by the agent</p>
          <p><span className="legend-swatch box person-swatch" />Meera reads or acts here</p>
        </div>
      </div>
      <Footer slideNum={sn} total={total} />
    </Slide>
  );
}

/* --------------------------------------------------------------- Patterns */
function PatternExample({ id }: { id: string }) {
  switch (id) {
    case "00":
      return (
        <>
          <div className="mock-row"><span className="mock-ai">AI</span><p>Collections assistant</p></div>
          <p>Hi, I’m an AI assistant. I can help with your worklist.</p>
        </>
      );
    case "01":
      return (
        <>
          <p className="deck-strong">Plan · 3 steps</p>
          <p>1 Read open items · 2 Draft reminder · 3 Send after you approve</p>
          <div className="mock-row"><ui5-button design="Emphasized">Approve</ui5-button><ui5-button design="Transparent">Edit</ui5-button></div>
        </>
      );
    case "02":
      return (
        <>
          <p>Used to rank this customer</p>
          <div className="mock-row">{["ERP open items", "Email", "Disputes"].map((t) => <ui5-tag key={t} design="Neutral">{t}</ui5-tag>)}</div>
        </>
      );
    case "03":
      return (
        <>
          <p>3 exact and 2 possible matches. How would you like to proceed?</p>
          <div className="mock-row"><ui5-tag design="Positive">Exact 3</ui5-tag><ui5-tag design="Critical">Possible 2</ui5-tag></div>
        </>
      );
    case "04":
      return (
        <>
          <div className="mock-row"><span className="mock-dot" /><p>Read 48 open items</p></div>
          <div className="mock-row"><span className="mock-dot" /><p>Checked disputes</p></div>
          <div className="mock-row"><span className="mock-dot live" /><p>Drafting 2 of 5</p></div>
        </>
      );
    case "05":
      return (
        <>
          <p>Reminder scheduled for 10:00.</p>
          <div className="mock-row"><ui5-button design="Default">Undo</ui5-button></div>
        </>
      );
    case "06":
      return (
        <>
          <p>I couldn’t read the email trail. Reason: access expired.</p>
          <div className="mock-row"><ui5-button design="Emphasized">Refresh access</ui5-button></div>
        </>
      );
    case "07":
      return <p>I can view and draft. I cannot send or change credit limits.</p>;
    case "08":
      return (
        <>
          <p>Paused · 4 of 7 customers done</p>
          <ui5-progress-indicator value={57} hideValue accessibleName="4 of 7 customers done" />
          <div className="mock-row"><ui5-button design="Emphasized">Resume</ui5-button></div>
        </>
      );
    case "09":
      return <p>Dispute agent handed the task to the Collections agent. Credit note confirmed.</p>;
    case "10":
      return (
        <>
          <p><span className="deck-strong">10:44</span> Ranked worklist</p>
          <p><span className="deck-strong">10:46</span> Draft approved by you</p>
          <p><span className="deck-strong">10:47</span> Sent by you</p>
        </>
      );
    default:
      return null;
  }
}

function SlidePatterns({ sn, total, active, index }: SlideProps & { index: number }) {
  const page = PATTERN_PAGES[index];
  return (
    <Slide active={active} phase="shape">
      <SlideHeader kicker={`AgentUX patterns · ${index + 1} of ${PATTERN_PAGES.length}`} title={page.title} />
      <div className="content middle">
        <div className="deck-grid g3 stretch">
          {page.ids.map((id, i) => {
            const p = PATTERNS[id];
            return (
              <div className="deck-card pattern-card rise" style={rise(i)} key={id}>
                <p className="deck-num phase">{id}</p>
                <h3>{p.name}</h3>
                <p className="deck-label muted">What it is</p>
                <p>{p.what}</p>
                <p className="deck-label muted">Why it matters</p>
                <p>{p.why}</p>
                <div className="pattern-example">
                  <p className="deck-label muted">Example</p>
                  <div className="mock" inert>
                    <PatternExample id={id} />
                  </div>
                </div>
              </div>
            );
          })}
          {page.ids.length < 3 && (
            <div className="deck-card filled rise" style={rise(3)}>
              <p className="deck-label">Pick by risk</p>
              <h3>Choose what your use case needs</h3>
              <p>Low risk needs little ceremony. High risk needs a plan, a gate and a way back.</p>
            </div>
          )}
        </div>
      </div>
      <Footer slideNum={sn} total={total} />
    </Slide>
  );
}
export const SlidePat1 = (p: SlideProps) => <SlidePatterns {...p} index={0} />;
export const SlidePat2 = (p: SlideProps) => <SlidePatterns {...p} index={1} />;
export const SlidePat3 = (p: SlideProps) => <SlidePatterns {...p} index={2} />;
export const SlidePat4 = (p: SlideProps) => <SlidePatterns {...p} index={3} />;

/* --------------------------------------------- Patterns on the architecture */
export function SlideScreenPatterns({ sn, total, active }: SlideProps) {
  return (
    <Slide active={active} phase="shape" className="slide-dense">
      <SlideHeader kicker="Patterns on the architecture" title="Each section gets the patterns it needs" />
      <div className="content">
        <IAColumns withPatterns />
        <div className="pattern-keys">
          {PATTERN_KEYS.map(([id, name]) => <p key={id}><span>{id}</span>{name}</p>)}
        </div>
      </div>
      <Footer slideNum={sn} total={total} />
    </Slide>
  );
}

/* --------------------------------------------------------------- Delight */
const DELIGHT_PICTOS = [VoicePicto, CameraPicto, DropPicto, ConfirmPicto];

export function SlideDelight({ sn, total, active }: SlideProps) {
  return (
    <Slide active={active} phase="shape">
      <SlideHeader kicker="Delightful interactions" title="Beyond the click" />
      <div className="content middle">
        <div className="deck-grid g4 stretch">
          {DELIGHT.map((d, i) => {
            const P = DELIGHT_PICTOS[i];
            return (
              <div className="deck-card rise" style={rise(i)} key={d.mode}>
                <P />
                <p className="deck-label">{d.mode}</p>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </div>
            );
          })}
        </div>
        <p className="deck-note mt-3 rise" style={rise(4)}>Delight comes last: once the flow is clear and safe, meet people in the mode their moment needs.</p>
      </div>
      <Footer slideNum={sn} total={total} />
    </Slide>
  );
}

/* ------------------------------------------------------------- Activities */
function ActivitySlide({ sn, total, active, phase, kicker, title, where, link, steps }: SlideProps & {
  phase: "shape" | "build"; kicker: string; title: string; where?: string; link?: { label: string; href: string };
  steps: { time: string; title: string; text: string }[];
}) {
  const aside = where ? (
    <p className="deck-pill lg">{where}</p>
  ) : link ? (
    <p className="activity-link" data-deck-interactive onClick={(e) => e.stopPropagation()}>
      <a className="deck-action primary" href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
    </p>
  ) : undefined;
  return (
    <Slide active={active} phase={phase}>
      <SlideHeader kicker={kicker} title={title} aside={aside} />
      <div className="content middle">
        <div>
          {steps.map((s, i) => (
            <div className="deck-step rise" style={rise(i)} key={s.title}>
              <p className="deck-step-time">{s.time}</p>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer slideNum={sn} total={total} />
    </Slide>
  );
}

export const SlideActivity = (p: SlideProps) => (
  <ActivitySlide {...p} phase="build" kicker="Activity · 15 minutes" title="Evaluate one workflow" steps={ACTIVITY} />
);
export const SlideAfterToday = (p: SlideProps) => (
  <ActivitySlide {...p} phase="shape" kicker="After today" title="Map your own agent flow" link={WORKSHEET} steps={AFTER_TODAY} />
);

/* -------------------------------------------------------------- Checklist */
const MARK_DESIGN: Record<Mark, string> = { Yes: "Positive", Gap: "Negative", Open: "Neutral" };

export function SlideChecklist({ sn, total, active }: SlideProps) {
  return (
    <Slide active={active} phase="build">
      <SlideHeader kicker="Test 1 · The AgentUX pattern lens" title="Does every interface keep its promises?" />
      <div className="content middle">
        <div className="deck-grid g4">
          {CHECKLIST.map((c, i) => (
            <div className="deck-card rise" style={rise(i)} key={c.screen}>
              <p className="deck-label">{c.screen}</p>
              {c.rows.map(([label, mark]) => (
                <div className="check-row" key={label}>
                  <p>{label}</p>
                  <ui5-tag design={MARK_DESIGN[mark]}>{mark}</ui5-tag>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <Footer slideNum={sn} total={total} />
    </Slide>
  );
}

/* ------------------------------------------------------------- Guardrails */
export function SlideGuardrails({ sn, total, active }: SlideProps) {
  return (
    <Slide active={active} phase="build">
      <SlideHeader kicker="Test 2 · The experience lens" title="Does the flow keep its guardrails?" />
      <div className="content middle">
        <table className="deck-table lg rise" style={rise(0)}>
          <colgroup><col className="col-rule" /><col /><col className="col-where" /><col className="col-result" /></colgroup>
          <thead>
            <tr><th>Guardrail</th><th>What to check in the flow</th><th>Where</th><th>Result</th></tr>
          </thead>
          <tbody>
            {GUARDRAILS.map((g) => (
              <tr key={g.rule}>
                <td>{g.rule}</td><td>{g.check}</td><td>{g.where}</td>
                <td><ui5-tag design={MARK_DESIGN[g.result]}>{g.result}</ui5-tag></td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="deck-note mt-2 rise" style={rise(1)}>Act it out on a bad day: stale data, a dispute, low confidence. Every gap becomes a fix or a test case.</p>
      </div>
      <Footer slideNum={sn} total={total} />
    </Slide>
  );
}

/* ------------------------------------------------------------------ Close */
export function SlideClose({ sn, total, active }: SlideProps) {
  return (
    <Slide active={active}>
      <div className="content middle">
        <div className="cover-layout">
          <div className="deck-grow">
            <div className="kicker-sentence rise" style={rise(0)}><Kicker blue>Thank you</Kicker></div>
            <h1 className="close-title rise" style={rise(1)}>
              <span className="close-line">Don&rsquo;t just humanise AI.</span>
              <span className="close-line accent">Humanise the future we&rsquo;re building with it.</span>
            </h1>
            <div className="close-who rise" style={rise(2)}>
              <p className="close-name">{WHO.name}</p>
              <p className="close-role">{WHO.role}</p>
              <div className="close-links" data-deck-interactive onClick={(e) => e.stopPropagation()}>
                {WHO.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
                ))}
                {RESOURCES.map((r) => (
                  <a key={r.href} href={r.href} target="_blank" rel="noopener noreferrer">{r.label}</a>
                ))}
              </div>
            </div>
            <div className="close-actions rise" style={rise(3)} data-deck-interactive onClick={(e) => e.stopPropagation()}>
              {ASKS.map((a, i) => (
                <a key={a.label} className={`deck-action${i === 0 ? " primary" : ""}`} href={a.href} target="_blank" rel="noopener noreferrer">{a.label}</a>
              ))}
            </div>
          </div>
          <CoverMark withSignal={false} />
        </div>
      </div>
      <Footer slideNum={sn} total={total} />
    </Slide>
  );
}
