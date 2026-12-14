import React, { useEffect, useState } from "react";
import { Kicker, Footer, Slide, SlideHeader, rise, useUI5Event, type SlideProps } from "./shared";
import {
  QUOTE, CAREER, CAREER_FLOW, SUTRAS, PROCESS, COMMANDMENTS, PHASES, MILESTONES, CARD_BOXES, BOX_KEYS,
  CARD_MAPS, REFINED_PROBLEM, REFINED_LEGEND, LAB_MOVES, LAB_BUCKETS, PERSONAS, MEERA, JOURNEY, SCENARIOS,
  type Marked, type BoxKey,
} from "./data";
import {
  CoverMark, UsersPicto, GoalsPicto, FactsPicto, PropositionPicto, AssumptionPicto, SortArrow,
  ReframePicto, DiscoverPicto, ScopePicto, TouchpointsPicto, LayersPicto, EvaluatePicto,
  PersonaMark, PersonaPortrait, Face,
  SutrasPicto, ProcessPicto,
} from "./pictograms";
import "./ui5";


/* ------------------------------------------------------------------ Cover */
export function SlideCover({ sn, total, active }: SlideProps) {
  return (
    <Slide active={active} className="cover">
      <div className="content middle">
        <div className="cover-layout">
          <div className="deck-grow deck-stack gap-lg">
            <h1 className="cover-title rise" style={rise(1)}>Designing Agentic Experiences</h1>
            <p className="deck-lede rise" style={rise(2)}>How to design agents that people love and trust</p>
            <p className="cover-meta mt-2 rise" style={rise(3)}>Amit Kumar Tiwari · December 1, 2026</p>
          </div>
          <CoverMark withSignal={false} cropped className="picto-cover-lg" />
        </div>
      </div>
      <Footer slideNum={sn} total={total} />
    </Slide>
  );
}

/* ------------------------------------------------------------------ Quote */
export function SlideQuote({ sn, total, active }: SlideProps) {
  return (
    <Slide active={active}>
      <div className="content middle quote-layout">
        <p className="quote-mark rise" style={rise(0)} aria-hidden="true">“</p>
        <p className="quote-text rise" style={rise(1)}>{QUOTE.text}</p>
        <p className="quote-takeaway rise" style={rise(2)}><span className="deck-strong">{QUOTE.lead}</span> {QUOTE.body}</p>
        <p className="quote-author rise" style={rise(3)}>{QUOTE.author}</p>
        <p className="quote-role rise" style={rise(3)}>{QUOTE.role}</p>
        <p className="quote-source rise" style={rise(4)} data-deck-interactive onClick={(e) => e.stopPropagation()}>
          <ui5-link href={QUOTE.source} target="_blank">{QUOTE.source}</ui5-link>
        </p>
      </div>
      <Footer slideNum={sn} total={total} />
    </Slide>
  );
}

/* --------------------------------------------------------------- About me */
// Sankey layout for "What each role worked on", computed once from the project rows
const FLOW_SVG_W = 1000;
const FLOW_SVG_H = 300;
const FLOW_PAD = 8;
const FLOW_GAP = 8;
const FLOW_NODE_W = 12;
const FLOW_COL_X = [200, 500, 800];

type FlowNode = { col: number; name: string; label: string; n: number; y: number; h: number; role?: number };
type FlowLink = { col: number; a: string; b: string; n: number; projects: string[]; d: string; w: number; role?: number };

const careerFlow = (() => {
  const rows = CAREER_FLOW.rows;
  const roleIndex = new Map(CAREER_FLOW.roles.map((r, i) => [r.id, i]));
  const count = (col: number) => {
    const c = new Map<string, number>();
    rows.forEach((r) => c.set(r[col], (c.get(r[col]) ?? 0) + 1));
    return c;
  };
  const counts = [count(0), count(1), count(2)];
  const order = [
    CAREER_FLOW.roles.map((r) => r.id).filter((id) => counts[0].has(id)),
    [...counts[1].keys()].sort((a, b) => counts[1].get(b)! - counts[1].get(a)!),
    [...CAREER_FLOW.products.filter((p) => counts[2].has(p)), ...[...counts[2].keys()].filter((k) => !CAREER_FLOW.products.includes(k))],
  ];
  const most = Math.max(...order.map((o) => o.length));
  const scale = (FLOW_SVG_H - FLOW_PAD * 2 - FLOW_GAP * (most - 1)) / rows.length;

  const nodes: FlowNode[] = [];
  const at = new Map<string, FlowNode & { out: number; in: number }>();
  order.forEach((names, col) => {
    let y = FLOW_PAD;
    names.forEach((name) => {
      const n = counts[col].get(name)!;
      const ri = col === 0 ? roleIndex.get(name) : undefined;
      const node = { col, name, n, y, h: n * scale, out: 0, in: 0, role: ri,
        label: col === 0 ? CAREER_FLOW.roles[ri!].label : name };
      nodes.push(node);
      at.set(`${col}|${name}`, node);
      y += node.h + FLOW_GAP;
    });
  });

  const grouped = new Map<string, Omit<FlowLink, "d" | "w">>();
  rows.forEach((r) => {
    for (let col = 0; col < 2; col++) {
      const id = `${col}|${r[col]}|${r[col + 1]}`;
      const l = grouped.get(id) ?? { col, a: r[col], b: r[col + 1], n: 0, projects: [], role: col === 0 ? roleIndex.get(r[0]) : undefined };
      l.n++;
      l.projects.push(r[3]);
      grouped.set(id, l);
    }
  });
  const links: FlowLink[] = [...grouped.values()]
    .sort((p, q) => at.get(`${p.col}|${p.a}`)!.y - at.get(`${q.col}|${q.a}`)!.y || at.get(`${p.col + 1}|${p.b}`)!.y - at.get(`${q.col + 1}|${q.b}`)!.y)
    .map((l) => {
      const from = at.get(`${l.col}|${l.a}`)!;
      const to = at.get(`${l.col + 1}|${l.b}`)!;
      const w = l.n * scale;
      const y1 = from.y + from.out + w / 2;
      const y2 = to.y + to.in + w / 2;
      from.out += w;
      to.in += w;
      const x1 = FLOW_COL_X[l.col] + FLOW_NODE_W;
      const x2 = FLOW_COL_X[l.col + 1];
      const mx = (x1 + x2) / 2;
      return { ...l, w, d: `M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}` };
    });
  return { nodes, links };
})();

const fx = (x: number) => `${(x / FLOW_SVG_W) * 100}%`;
const fy = (y: number) => `${(y / FLOW_SVG_H) * 100}%`;
const roleLabel = (id: string) => CAREER_FLOW.roles.find((r) => r.id === id)?.label ?? id;

export function SlideIntro({ sn, total, active }: SlideProps) {
  // Hover a band to highlight it and list its projects underneath
  const [hover, setHover] = useState<number | null>(null);
  useEffect(() => { if (!active) setHover(null); }, [active]);
  const link = hover === null ? null : careerFlow.links[hover];

  return (
    <Slide active={active} phase="frame" className="slide-dense">
      <div className="intro-head">
        <div className="intro-id">
          <div className="rise" style={rise(0)}><Kicker>About me</Kicker></div>
          <h2 className="intro-name rise" style={rise(1)}>Amit Kumar Tiwari</h2>
          <p className="intro-role rise" style={rise(2)}>Core Design</p>
        </div>
        <div className="intro-stats rise" style={rise(2)}>
          {CAREER.stats.map(([v, l]) => (
            <div className="deck-card intro-stat" key={l}>
              <p className="intro-stat-value">{v}</p>
              <p className="intro-stat-label">{l}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="content middle">
        <div className="career-flow-head rise" style={rise(3)}>
          <p className="career-flow-title">{CAREER_FLOW.title}</p>
          <p className="career-flow-caption">{CAREER_FLOW.caption}</p>
        </div>
        <div className={`career-flow rise ${link ? "focused" : ""}`} style={rise(4)}>
          <svg viewBox={`0 0 ${FLOW_SVG_W} ${FLOW_SVG_H}`} role="img" aria-label="Flow from role to type of work to product type" onMouseLeave={() => setHover(null)}>
            {careerFlow.links.map((l, i) => (
              <path
                key={`${l.col}-${l.a}-${l.b}`}
                d={l.d}
                className={`career-flow-band ${l.role !== undefined ? `role-${l.role}` : ""} ${hover === i ? "on" : ""}`}
                strokeWidth={Math.max(1.5, l.w)}
                onMouseEnter={() => setHover(i)}
              />
            ))}
            {careerFlow.nodes.map((n) => (
              <rect key={`${n.col}-${n.name}`} className={`career-flow-node ${n.role !== undefined ? `role-${n.role}` : ""}`} x={FLOW_COL_X[n.col]} y={n.y} width={FLOW_NODE_W} height={Math.max(2, n.h)} rx={3} />
            ))}
          </svg>
          {careerFlow.nodes.map((n) => (
            <p
              key={`${n.col}-${n.name}-label`}
              className={`career-flow-label col-${n.col}`}
              style={n.col === 0
                ? { right: fx(FLOW_SVG_W - FLOW_COL_X[0] + 10), top: fy(n.y + n.h / 2) }
                : { left: fx(FLOW_COL_X[n.col] + FLOW_NODE_W + 8), top: fy(n.y + n.h / 2) }}
            >
              {n.label} · {n.n}
            </p>
          ))}
        </div>
        <div className="career-flow-columns">
          {CAREER_FLOW.columns.map((c, i) => <p key={c} style={{ left: fx(FLOW_COL_X[i]) }}>{c}</p>)}
        </div>
        <p className="career-flow-readout">
          {link ? (
            <><span className="deck-strong">{l2(link)}</span> · {link.n} project{link.n === 1 ? "" : "s"}: {link.projects.slice(0, 6).join(", ")}{link.n > 6 ? "…" : ""}</>
          ) : (
            "Hover a band to see the projects"
          )}
        </p>
        <p className="intro-bio rise" style={rise(5)}>{CAREER.bio}</p>
      </div>
      <Footer slideNum={sn} total={total} />
    </Slide>
  );
}

// "Role → type of work" or "type of work → product", using the deck's role labels
const l2 = (l: FlowLink) => `${l.col === 0 ? roleLabel(l.a) : l.a} → ${l.b}`;

/* ------------------------------------------------------- Section openers */
type Opener = { kicker: string; title: string; subtitle: string; lede: string; outcome: string };

function SectionOpener({ sn, total, active, data, Picto }: SlideProps & { data: Opener; Picto: () => React.ReactElement }) {
  return (
    <Slide active={active} field>
      <div className="content middle">
        <div className="cover-layout">
          <div className="deck-grow">
            <div className="rise" style={rise(0)}><Kicker blue>{data.kicker}</Kicker></div>
            <h1 className="milestone-title sutras-title rise" style={rise(1)}>
              {data.title}
              <span className="sutras-subtitle">{data.subtitle}</span>
            </h1>
            <p className="deck-lede milestone-lede rise" style={rise(2)}>{data.lede}</p>
            <div className="deck-row mt-3 rise" style={rise(3)}>
              <p className="deck-pill lg">{data.outcome}</p>
            </div>
          </div>
          <Picto />
        </div>
      </div>
      <Footer slideNum={sn} total={total} />
    </Slide>
  );
}

export const SlideSutras = (p: SlideProps) => <SectionOpener {...p} data={SUTRAS} Picto={SutrasPicto} />;
export const SlideProcess = (p: SlideProps) => <SectionOpener {...p} data={PROCESS} Picto={ProcessPicto} />;

export function SlideCommandments({ sn, total, active }: SlideProps) {
  const rows = [COMMANDMENTS.slice(0, 4), COMMANDMENTS.slice(4)];
  return (
    <Slide active={active}>
      <SlideHeader kicker="Good agentic experience design" blue title="Seven sutras" />
      <div className="content middle">
        {rows.map((row, r) => (
          <div className={`deck-grid ${r === 0 ? "g4" : "g3 mt-1"}`} key={r}>
            {row.map((c, i) => {
              const n = r * 4 + i;
              return (
                <div className="deck-card commandment rise" style={rise(n)} key={c.title}>
                  <p className="deck-num accent">{String(n + 1).padStart(2, "0")}</p>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <Footer slideNum={sn} total={total} />
    </Slide>
  );
}

/* --------------------------------------------------------- Non-negotiables */
/* -------------------------------------------------------------------- Path */
export function SlidePath({ sn, total, active }: SlideProps) {
  let n = 0;
  return (
    <Slide active={active}>
      <SlideHeader kicker="How to get there" blue title="Three phases, six milestones" />
      <div className="content middle">
        <div className="path-grid">
          {PHASES.map((ph, i) => (
            <div className={`phase-band span-2 rise phase-${ph.id}`} style={rise(i)} key={ph.id}>
              <p className="deck-label">{ph.name}</p>
            </div>
          ))}
          {PHASES.map((ph, i) => (
            <div className={`phase-block block-${i + 1} phase-${ph.id}`} key={`block-${ph.id}`}>
              <div className="phase-bracket" />
            </div>
          ))}
          <div className="timeline-track">
            <div className="timeline-line" />
            <div className="timeline-start" />
            <div className="timeline-runner" />
          </div>
          {PHASES.flatMap((ph) => ph.milestones.map((m) => {
            n += 1;
            return (
              <div className={`path-stop c${n} phase-${ph.id} rise ${ph.skipped === m ? "skipped" : ""}`} style={rise(n + 2)} key={m}>
                <div className="timeline-node" />
                <div className="timeline-label">
                  <p className="deck-num">{String(n).padStart(2, "0")}</p>
                  <p>{m}</p>
                </div>
              </div>
            );
          }))}
        </div>
      </div>
      <Footer slideNum={sn} total={total} />
    </Slide>
  );
}

/* --------------------------------------------------------------- Milestones */
const MILESTONE_PICTOS = [ReframePicto, DiscoverPicto, ScopePicto, TouchpointsPicto, LayersPicto, EvaluatePicto];

export function SlideMilestone({ sn, total, active, index }: SlideProps & { index: number }) {
  const m = MILESTONES[index];
  const P = MILESTONE_PICTOS[index];
  const phaseName = m.phase[0].toUpperCase() + m.phase.slice(1);
  return (
    <Slide active={active} phase={m.phase} field>
      <div className="content middle">
        <div className="cover-layout">
          <div className="deck-grow">
            <div className="rise" style={rise(0)}><Kicker>{phaseName} · Milestone {m.num}</Kicker></div>
            <h1 className="milestone-title rise" style={rise(1)}>{m.title}</h1>
            <p className="deck-lede milestone-lede rise" style={rise(2)}>{m.lede}</p>
            <div className="deck-row mt-3 rise" style={rise(3)}>
              <p className="deck-pill lg">{m.outcome}</p>
            </div>
          </div>
          <P />
        </div>
      </div>
      <Footer slideNum={sn} total={total} />
    </Slide>
  );
}
export const SlideM1 = (p: SlideProps) => <SlideMilestone {...p} index={0} />;
export const SlideM2 = (p: SlideProps) => <SlideMilestone {...p} index={1} />;

/* --------------------------------------------------------- Challenge card */
const BOX_PICTOS = [UsersPicto, GoalsPicto, FactsPicto, PropositionPicto, AssumptionPicto];

export function SlideCard({ sn, total, active }: SlideProps) {
  return (
    <Slide active={active} phase="frame">
      <SlideHeader kicker="Read your challenge card" title="Every section of the card goes into one of five boxes" />
      <div className="content middle">
        <div className="deck-stack">
          {CARD_BOXES.map((b, i) => {
            const P = BOX_PICTOS[i];
            return (
              <div className="sorter-row" key={b.title}>
                <div className="deck-card tinted sorter-source">
                  <p className="deck-label">{b.source}</p>
                  <p>{b.sourceDesc}</p>
                </div>
                <SortArrow />
                <div className="deck-card sorter-target rise" style={rise(i)}>
                  <P />
                  <div className="deck-stack">
                    <h3>{b.title}</h3>
                    <p>{b.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <Footer slideNum={sn} total={total} />
    </Slide>
  );
}

// Text with phrases highlighted in the colour of the box they belong to
export function MarkedText({ parts }: { parts: Marked }) {
  return (
    <>
      {parts.map((part, i) =>
        typeof part === "string" ? (
          <React.Fragment key={i}>{part}</React.Fragment>
        ) : (
          <span key={i} className={`mark box-${part[1]}`}>{part[0]}</span>
        ),
      )}
    </>
  );
}

function BoxKeyDot({ k, hollow }: { k: BoxKey; hollow?: boolean }) {
  return <span className={`box-dot box-${k} ${hollow ? "hollow" : ""}`} aria-hidden="true" />;
}

export function SlideCardMap({ sn, total, active, step }: SlideProps) {
  // A click moves to the second example; the switch lets the presenter pick either
  const [override, setOverride] = useState<number | null>(null);
  useEffect(() => setOverride(null), [step, active]);
  const idx = override ?? Math.min(step, CARD_MAPS.length - 1);
  const c = CARD_MAPS[idx];
  const segRef = useUI5Event<HTMLElement>("selection-change", (e) => {
    const item = (e as CustomEvent<{ selectedItems: HTMLElement[] }>).detail.selectedItems?.[0];
    setOverride(Number(item?.dataset.idx ?? 0));
  });
  return (
    <Slide active={active} phase="frame" className="slide-dense">
      <SlideHeader
        kicker={`Example · ${c.example}`}
        title="The same card, sorted where it stands"
        aside={
          <div className="card-map-switch" data-deck-interactive onClick={(e) => e.stopPropagation()}>
            <ui5-segmented-button ref={segRef} accessibleName="Example challenge">
              {CARD_MAPS.map((m, i) => (
                <ui5-segmented-button-item key={m.example} data-idx={i} selected={idx === i}>{m.example}</ui5-segmented-button-item>
              ))}
            </ui5-segmented-button>
          </div>
        }
      />
      <div className="deck-row box-keys">
        {BOX_KEYS.map((b) => <p className={`box-key box-${b.key}`} key={b.key}><BoxKeyDot k={b.key} />{b.name}</p>)}
      </div>
      <div className="content">
        <div className="card-map rise" style={rise(0)} key={c.example}>
          <div className="deck-stack card-map-col wide">
            <p className="deck-label">{c.tag}</p>
            <h3>{c.title}</h3>
            <p className="card-map-banner"><MarkedText parts={c.banner} /></p>
            <p className="card-map-text"><MarkedText parts={c.context} /></p>
            <div className="card-map-files">{c.files.map((f) => <p key={f}>{f}</p>)}</div>
          </div>
          <div className="deck-stack card-map-col">
            {c.boxes.map((b) => (
              <div className="card-map-box" key={b.title}>
                <p className="deck-label muted">{b.title}</p>
                {b.lines.map((l, i) => <p key={i}><MarkedText parts={l} /></p>)}
                <p className="card-map-assumption">{b.assumption}</p>
                {b.tail && <p><MarkedText parts={b.tail} /></p>}
              </div>
            ))}
          </div>
          <div className="deck-stack card-map-col">
            <div className="card-map-box">
              <p className="deck-label muted">Expected outcomes</p>
              {c.outcomes.map((l, i) => <p key={i}><MarkedText parts={l} /></p>)}
            </div>
            <div className="card-map-box dim">
              <p className="deck-label muted">{c.judged.title}</p>
              <p>{c.judged.line}</p>
              <p className="deck-small">{c.judged.note}</p>
            </div>
          </div>
        </div>
      </div>
      <Footer slideNum={sn} total={total} />
    </Slide>
  );
}

export function SlideRefined({ sn, total, active }: SlideProps) {
  return (
    <Slide active={active} phase="frame">
      <div className="content middle">
        <div className="rise" style={rise(0)}><Kicker>The problem, refined</Kicker></div>
        <p className="refined-quote mt-2 rise" style={rise(1)}><MarkedText parts={REFINED_PROBLEM} /></p>
        <div className="deck-row refined-legend mt-3 rise" style={rise(2)}>
          {REFINED_LEGEND.map((l) => <p key={l.key}><BoxKeyDot k={l.key} hollow={l.hollow} />{l.text}</p>)}
        </div>
      </div>
      <Footer slideNum={sn} total={total} />
    </Slide>
  );
}

/* --------------------------------------------------------- Research lab */
export function SlideLab({ sn, total, active }: SlideProps) {
  return (
    <Slide active={active} phase="frame">
      <SlideHeader kicker="The research lab" title="Five moves from evidence to scope" />
      <div className="content middle">
        <div className="path-grid five">
          <div className="timeline-track">
            <div className="timeline-line inset" />
            <div className="timeline-runner inset" />
          </div>
          {LAB_MOVES.map((m, i) => (
            <div className={`path-stop c${i + 1} rise ${i === LAB_MOVES.length - 1 ? "last" : ""}`} style={rise(i)} key={m}>
              <div className="timeline-node" />
              <div className="timeline-label">
                <p className="deck-num">{String(i + 1).padStart(2, "0")}</p>
                <p>{m}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="deck-grid g3 mt-3">
          {LAB_BUCKETS.map((b, i) => (
            <div className="deck-card rise" style={rise(i + 5)} key={b.label}>
              <p className="deck-label">{b.label}</p>
              <p>{b.text}</p>
            </div>
          ))}
        </div>
      </div>
      <Footer slideNum={sn} total={total} />
    </Slide>
  );
}

/* --------------------------------------------------------------- Personas */
export function SlidePersonas({ sn, total, active }: SlideProps) {
  return (
    <Slide active={active} phase="frame">
      <SlideHeader kicker="Personas" title="A persona for each role, then choose one" />
      <div className="content middle">
        <div className="deck-grid g3">
          {PERSONAS.map((p, i) => (
            <div className={`deck-card rise ${p.primary ? "selected" : ""}`} style={rise(i)} key={p.role}>
              <PersonaMark primary={p.primary} />
              <h3>{p.role}</h3>
              <p className={`deck-pill sm ${p.primary ? "" : "outline"}`}>{p.primary ? "Primary" : "Secondary"}</p>
              <p className="deck-small">{p.share}</p>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <Footer slideNum={sn} total={total} />
    </Slide>
  );
}

export function SlidePersona({ sn, total, active }: SlideProps) {
  return (
    <Slide active={active} phase="frame">
      <div className="topbar"><Kicker>Sample persona · The deliverable</Kicker></div>
      <div className="content middle">
        <div className="deck-card persona-doc rise" style={rise(0)}>
          <div className="persona-head">
            <PersonaPortrait />
            <div className="deck-grow">
              <p className="persona-name">Meera</p>
              <p className="deck-ink persona-role">{MEERA.role}<span className="deck-label accent">{MEERA.tag}</span></p>
              <p className="deck-small">{MEERA.meta}</p>
            </div>
            <p className="persona-quote">{MEERA.quote}</p>
          </div>
          <div className="deck-grid g3">
            {MEERA.panels.map((pn, i) => (
              <div className="persona-panel rise" style={rise(i + 1)} key={pn.label}>
                <p className="deck-label">{pn.label}</p>
                {pn.items?.map((it) => <p key={it}>{it}</p>)}
                {pn.chips && <div className="deck-row">{pn.chips.map((c) => <span className="deck-chip" key={c}>{c}</span>)}</div>}
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer slideNum={sn} total={total} />
    </Slide>
  );
}

/* ---------------------------------------------------------------- Journey */
export function SlideJourney({ sn, total, active }: SlideProps) {
  const before: [string, string[]][] = [["Key tasks", JOURNEY.tasks], ["Goals", JOURNEY.goals], ["Thinking", JOURNEY.thinking]];
  const after: [string, string[]][] = [["Tools", JOURNEY.tools], ["Challenges", JOURNEY.challenges]];
  return (
    <Slide active={active} phase="frame" className="slide-dense">
      <SlideHeader kicker="Current-state journey · Meera" title="Where the day goes today" />
      <div className="content middle">
        <table className="deck-table dense rise" style={rise(0)}>
          <colgroup><col className="col-label" /></colgroup>
          <thead>
            <tr><th />{JOURNEY.stages.map((s, i) => <th key={s}><span className="th-num">{String(i + 1).padStart(2, "0")}</span>{s}</th>)}</tr>
          </thead>
          <tbody>
            {before.map(([label, cells]) => (
              <tr key={label} className={label === "Thinking" ? "row-quote" : undefined}><td>{label}</td>{cells.map((c) => <td key={c}>{c}</td>)}</tr>
            ))}
            <tr>
              <td>Emotion</td>
              {JOURNEY.emotions.map((e) => (
                <td key={e.label}><span className="emotion"><Face mouth={e.mouth} label={e.label} />{e.label}</span></td>
              ))}
            </tr>
            {after.map(([label, cells]) => (
              <tr key={label}><td>{label}</td>{cells.map((c) => <td key={c}>{c}</td>)}</tr>
            ))}
            <tr className="table-highlight"><td>Opportunity gap</td>{JOURNEY.gaps.map((c) => <td key={c}>{c}</td>)}</tr>
          </tbody>
        </table>
      </div>
      <Footer slideNum={sn} total={total} />
    </Slide>
  );
}

/* -------------------------------------------------------------- Scenarios */
export function SlideScenarios({ sn, total, active }: SlideProps) {
  const level = (v: string) => <span className={`level level-${v.toLowerCase()}`}><span className="level-dot" />{v}</span>;
  return (
    <Slide active={active} phase="frame">
      <SlideHeader kicker="Scenarios and priority" title="From the gaps to scenarios, and what comes first" />
      <div className="content middle">
        <table className="deck-table lg rise" style={rise(0)}>
          <colgroup><col className="col-scenario" /><col className="col-score" /><col className="col-score" /><col className="col-score" /><col /></colgroup>
          <thead>
            <tr><th>Scenario</th><th>Impact</th><th>Effort</th><th>Scope</th><th>Measured by</th></tr>
          </thead>
          <tbody>
            {SCENARIOS.map((s) => (
              <tr key={s.text} className={s.scope === "Out" ? "row-out" : undefined}>
                <td>{s.text}</td><td>{level(s.impact)}</td><td>{level(s.effort)}</td>
                <td><span className={`deck-pill sm scope-${s.scope.toLowerCase()}`}>{s.scope}</span></td>
                <td>{s.measure}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="deck-row mt-2 rise" style={rise(1)}>
          <p className="deck-label">Scope</p>
          <p className="deck-ink">One specialist’s daily worklist. A person always sends.</p>
        </div>
      </div>
      <Footer slideNum={sn} total={total} />
    </Slide>
  );
}
