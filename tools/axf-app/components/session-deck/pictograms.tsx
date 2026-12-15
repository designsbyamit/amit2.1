import React from "react";

// Thin-line pictograms ported from the session deck. Strokes draw on, dots pop
// and rings pulse when the slide becomes active (see .picto rules in index.css).

type Tone = "ink" | "faint" | "accent" | "phase" | "frame" | "shape" | "build";

const timing = (delay = 0, dur = 0.9) =>
  ({ "--d": `${delay}s`, "--dur": `${dur}s` }) as React.CSSProperties;

export function Picto({
  viewBox, className = "picto-card", label, children,
}: { viewBox: string; className?: string; label?: string; children: React.ReactNode }) {
  return (
    <svg
      viewBox={viewBox}
      className={`picto ${className}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {children}
    </svg>
  );
}

export function Line({ d, tone = "ink", delay, dur, width }: { d: string; tone?: Tone; delay?: number; dur?: number; width?: number }) {
  return <path d={d} className={`pd ps-${tone}`} pathLength={1} strokeWidth={width} style={timing(delay, dur)} />;
}

export function Ring({ cx, cy, r, tone = "ink", delay, dur, width }: { cx: number; cy: number; r: number; tone?: Tone; delay?: number; dur?: number; width?: number }) {
  return <circle cx={cx} cy={cy} r={r} className={`pd ps-${tone}`} pathLength={1} strokeWidth={width} style={timing(delay, dur)} />;
}

export function Dashed({ d, cx, cy, r, tone = "faint", delay, dash = "2 4" }: { d?: string; cx?: number; cy?: number; r?: number; tone?: Tone; delay?: number; dash?: string }) {
  const props = { className: `pfade ps-${tone}`, strokeDasharray: dash, style: timing(delay) };
  return d ? <path d={d} {...props} /> : <circle cx={cx} cy={cy} r={r} {...props} />;
}

export function Dot({ cx, cy, r, tone = "accent", delay }: { cx: number; cy: number; r: number; tone?: Tone; delay?: number }) {
  return <circle cx={cx} cy={cy} r={r} className={`pp pf-${tone === "faint" ? "ink" : tone}`} style={timing(delay)} />;
}

export function Pulse({ cx, cy, r, delay = 1.8 }: { cx: number; cy: number; r: number; delay?: number }) {
  return <circle cx={cx} cy={cy} r={r} className="pulse ps-accent" style={timing(delay)} />;
}

export function Travel({ path, r = 2.4, dur = 2.2, begin = 2 }: { path: string; r?: number; dur?: number; begin?: number }) {
  return (
    <circle r={r} className="pf-accent" opacity={0}>
      <animateMotion path={path} dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" />
      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.85;1" dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" />
    </circle>
  );
}

// A person: head at (cx, cy), shoulders below
export function Person({ cx, cy, delay, tone = "ink", width }: { cx: number; cy: number; delay?: number; tone?: Tone; width?: number }) {
  return (
    <g className="pfade" style={timing(delay)}>
      <circle cx={cx} cy={cy} r={4.5} className={`ps-${tone}`} strokeWidth={width} />
      <path d={`M${cx - 8} ${cy + 18} C${cx - 8} ${cy + 9} ${cx + 8} ${cy + 9} ${cx + 8} ${cy + 18}`} className={`ps-${tone}`} strokeWidth={width} />
    </g>
  );
}

/* ---------------------------------------------------------------- Marks */

// `cropped` frames just the three rings, for when the mark is shown large on its own
export function CoverMark({ className = "picto-cover", withSignal = true, cropped = false }: { className?: string; withSignal?: boolean; cropped?: boolean }) {
  return (
    <Picto viewBox={cropped ? "68 14 108 102" : "0 0 240 120"} className={className}>
      <Ring cx={104} cy={50} r={32} />
      <Ring cx={140} cy={50} r={32} tone="frame" delay={0.2} dur={1.1} />
      <Ring cx={122} cy={80} r={32} tone="shape" delay={0.4} dur={1.3} />
      <Dot cx={122} cy={60} r={cropped ? 4 : 6} delay={1.2} />
      <Pulse cx={122} cy={60} r={cropped ? 4 : 6} delay={2.2} />
      {withSignal && (
        <>
          <Dashed d="M154 60 H232" dash="2 5" delay={1.6} />
          <Travel path="M154 60 H232" />
        </>
      )}
    </Picto>
  );
}

/* --------------------------------------------------- Non-negotiables */

export function CheckPicto({ delay = 0 }: { delay?: number }) {
  return (
    <Picto viewBox="0 0 40 40" className="picto-check">
      <Ring cx={20} cy={20} r={15} tone="accent" delay={delay} dur={0.7} />
      <Line d="M13 20 L18 25 L28 14" tone="accent" width={1.6} delay={delay + 0.5} dur={0.4} />
    </Picto>
  );
}

/* ------------------------------------------------- Challenge card boxes */

export function UsersPicto({ className = "picto-sm" }: { className?: string }) {
  return (
    <Picto viewBox="0 0 80 60" className={className}>
      <Person cx={28} cy={25} />
      <Person cx={52} cy={25} delay={0.15} />
    </Picto>
  );
}

export function GoalsPicto({ className = "picto-sm" }: { className?: string }) {
  return (
    <Picto viewBox="0 0 80 60" className={className}>
      <Line d="M26 52 V10" />
      <Line d="M26 12 H54 L48 20 L54 28 H26" tone="accent" delay={0.4} />
    </Picto>
  );
}

export function FactsPicto({ className = "picto-sm" }: { className?: string }) {
  return (
    <Picto viewBox="0 0 80 60" className={className}>
      <Line d="M24 50 V34" delay={0.1} />
      <Line d="M36 50 V22" delay={0.2} />
      <Line d="M48 50 V28" delay={0.3} />
      <Line d="M60 50 V14" tone="accent" delay={0.4} />
      <Line d="M16 50 H66" tone="faint" />
    </Picto>
  );
}

export function PropositionPicto({ className = "picto-sm" }: { className?: string }) {
  return (
    <Picto viewBox="0 0 80 60" className={className}>
      <Line d="M40 10 C26 10 22 24 30 32 C34 36 34 40 34 44 H46 C46 40 46 36 50 32 C58 24 54 10 40 10 Z" />
      <Line d="M35 50 H45" tone="faint" delay={0.6} />
    </Picto>
  );
}

export function AssumptionPicto({ className = "picto-sm" }: { className?: string }) {
  return (
    <Picto viewBox="0 0 80 60" className={className}>
      <Dashed cx={40} cy={28} r={18} />
      <Line d="M34 22 C34 14 46 14 46 22 C46 28 40 28 40 34" delay={0.3} />
      <Dot cx={40} cy={42} r={2.5} delay={0.8} />
    </Picto>
  );
}

export function SortArrow() {
  return (
    <Picto viewBox="0 0 160 40" className="sorter-arrow">
      <Line d="M0 20 H150" tone="phase" width={1.6} />
      <Line d="M140 13 L150 20 L140 27" tone="phase" width={1.6} delay={0.5} dur={0.4} />
    </Picto>
  );
}

/* ---------------------------------------------------- Milestone heroes */

export function ReframePicto() {
  const sources = [[34, 26, "M43 30.1 L118 60"], [64, 42, "M73 44.2 L118 60"], [30, 60, "M39 60 L118 60"], [62, 76, "M71 74.1 L118 60"], [36, 96, "M45 91.7 L118 60"]] as const;
  return (
    <Picto viewBox="0 0 240 120" className="picto-hero">
      {sources.map(([x, y, d], i) => (
        <g key={d}>
          <Ring cx={x} cy={y} r={8} delay={i * 0.08} dur={0.7} />
          <Line d={d} tone="faint" delay={0.4 + i * 0.08} />
        </g>
      ))}
      <Dot cx={130} cy={60} r={8} delay={1.2} />
      <Pulse cx={130} cy={60} r={8} delay={2} />
      <Line d="M148 60 H206" tone="accent" delay={1.4} dur={0.6} />
      <Line d="M197 52 L206 60 L197 68" tone="accent" delay={1.9} dur={0.4} />
    </Picto>
  );
}

export function DiscoverPicto() {
  return (
    <Picto viewBox="0 0 240 120" className="picto-hero">
      <Person cx={36} cy={31} />
      <Person cx={36} cy={77} delay={0.15} />
      <Line d="M60 64 C90 30 110 96 140 62 S190 40 214 60" tone="faint" delay={0.3} dur={1.4} />
      <Dot cx={84} cy={46} r={3.5} tone="ink" delay={0.8} />
      <Dot cx={118} cy={70} r={3.5} tone="ink" delay={1} />
      <Dot cx={160} cy={52} r={3.5} tone="ink" delay={1.2} />
      <Dot cx={190} cy={50} r={6} delay={1.5} />
      <Pulse cx={190} cy={50} r={6} delay={2.2} />
      <Travel path="M60 64 C90 30 110 96 140 62 S190 40 214 60" dur={3} begin={2} />
    </Picto>
  );
}

export function ScopePicto() {
  return (
    <Picto viewBox="0 0 240 120" className="picto-hero">
      <Ring cx={120} cy={60} r={18} tone="phase" />
      <Dot cx={120} cy={60} r={5} delay={0.7} />
      <Pulse cx={120} cy={60} r={5} delay={2} />
      <Person cx={36} cy={53} delay={0.2} />
      <Line d="M54 60 H100" tone="faint" delay={0.5} />
      <Line d="M138 52 L188 28" tone="faint" delay={0.7} />
      <Line d="M138 68 L188 92" tone="faint" delay={0.8} />
      <Line d="M190 18 H214 V38 H190 Z" delay={1} />
      <Line d="M190 82 H214 V102 H190 Z" delay={1.1} />
      <Travel path="M54 60 H100" dur={1.8} begin={2} />
      <Travel path="M138 52 L188 28" dur={1.8} begin={2.6} />
    </Picto>
  );
}

export function TouchpointsPicto() {
  return (
    <Picto viewBox="0 0 240 120" className="picto-hero">
      <Line d="M20 34 H76 V86 H20 Z" />
      <Line d="M92 34 H148 V86 H92 Z" delay={0.2} />
      <Line d="M164 34 H220 V86 H164 Z" delay={0.4} />
      <Line d="M30 48 H62" tone="faint" delay={0.6} />
      <Line d="M30 58 H54" tone="faint" delay={0.7} />
      <Line d="M102 48 H134" tone="faint" delay={0.8} />
      <Line d="M174 48 H206" tone="faint" delay={0.9} />
      <Dashed d="M76 60 H92" delay={1} />
      <Dashed d="M148 60 H164" delay={1.1} />
      <Dot cx={120} cy={70} r={6} delay={1.3} />
      <Pulse cx={120} cy={70} r={6} delay={2} />
    </Picto>
  );
}

export function LayersPicto() {
  return (
    <Picto viewBox="0 0 240 120" className="picto-hero">
      <Line d="M40 92 L120 108 L200 92 L120 76 Z" />
      <Line d="M40 72 L120 88 L200 72 L120 56 Z" delay={0.3} />
      <Line d="M40 52 L120 68 L200 52 L120 36 Z" tone="phase" delay={0.6} />
      <Dot cx={120} cy={30} r={6} delay={1.2} />
      <Pulse cx={120} cy={30} r={6} delay={2} />
    </Picto>
  );
}

export function EvaluatePicto() {
  return (
    <Picto viewBox="0 0 240 120" className="picto-hero">
      {[30, 56, 82].map((y, i) => (
        <g key={y}>
          <Ring cx={56} cy={y} r={7} delay={i * 0.15} dur={0.6} />
          <Line d={`M74 ${y} H150`} tone="faint" delay={0.3 + i * 0.15} />
        </g>
      ))}
      <Line d="M51 30 L55 34 L62 26" tone="accent" delay={0.9} dur={0.4} />
      <Line d="M51 56 L55 60 L62 52" tone="accent" delay={1.1} dur={0.4} />
      <Ring cx={186} cy={60} r={24} tone="phase" delay={0.6} />
      <Dot cx={186} cy={60} r={6} delay={1.4} />
      <Pulse cx={186} cy={60} r={6} delay={2.1} />
    </Picto>
  );
}

/* ------------------------------------------------------------ Personas */

export function PersonaMark({ primary }: { primary?: boolean }) {
  return (
    <Picto viewBox="100 46 40 32" className="picto-persona">
      <Person cx={120} cy={57} width={1.2} />
      {primary && <Dot cx={131} cy={52} r={3} delay={0.5} />}
    </Picto>
  );
}

export function PersonaPortrait() {
  return (
    <Picto viewBox="0 0 120 108" className="picto-portrait" label="Meera, sample persona">
      <Ring cx={60} cy={54} r={48} tone="phase" dur={1.2} />
      <g className="pfade" style={timing(0.4)}>
        <circle cx={60} cy={42} r={14} className="ps-ink" strokeWidth={1.6} />
        <path d="M34 86 C34 62 86 62 86 86" className="ps-ink" strokeWidth={1.6} />
      </g>
      <Dot cx={96} cy={20} r={5} delay={1} />
      <Pulse cx={96} cy={20} r={5} delay={1.8} />
    </Picto>
  );
}

/* -------------------------------------------------- Delightful inputs */

export function VoicePicto() {
  return (
    <Picto viewBox="0 0 80 66" className="picto-md">
      <Line d="M40 14 C34 14 32 18 32 22 V34 C32 40 36 42 40 42 C44 42 48 40 48 34 V22 C48 18 46 14 40 14 Z" />
      <Line d="M24 32 C24 44 32 50 40 50 C48 50 56 44 56 32" tone="faint" delay={0.4} />
      <Line d="M40 50 V58" tone="faint" delay={0.6} />
      <Dot cx={40} cy={28} r={3} delay={0.8} />
    </Picto>
  );
}

export function CameraPicto() {
  return (
    <Picto viewBox="0 0 80 66" className="picto-md">
      <Line d="M16 22 H28 L32 16 H48 L52 22 H64 V54 H16 Z" />
      <Ring cx={40} cy={38} r={10} delay={0.4} />
      <Dot cx={40} cy={38} r={3} delay={0.9} />
    </Picto>
  );
}

export function DropPicto() {
  return (
    <Picto viewBox="0 0 80 66" className="picto-md">
      <Line d="M26 12 H46 L56 22 V50 H26 Z" />
      <Line d="M46 12 V22 H56" tone="faint" delay={0.4} />
      <Line d="M41 30 V44 M35 38 L41 44 L47 38" tone="accent" delay={0.7} />
    </Picto>
  );
}

export function ConfirmPicto() {
  return (
    <Picto viewBox="0 0 80 66" className="picto-md">
      <Ring cx={40} cy={34} r={18} />
      <Line d="M32 34 L38 40 L49 28" tone="accent" delay={0.7} dur={0.5} />
    </Picto>
  );
}

/* ------------------------------------------------------ Journey faces */

// mood: mouth curvature, negative is a frown
export function Face({ mouth, label }: { mouth: string; label: string }) {
  return (
    <Picto viewBox="0 0 40 40" className="picto-face" label={label}>
      <Ring cx={20} cy={20} r={15} tone="faint" />
      <Dot cx={14.5} cy={16.5} r={1.4} tone="ink" delay={0.3} />
      <Dot cx={25.5} cy={16.5} r={1.4} tone="ink" delay={0.35} />
      <Line d={mouth} tone="accent" delay={0.5} dur={0.5} />
    </Picto>
  );
}

// Seven beads strung on one thread: a sutra is literally a thread
export function SutrasPicto() {
  const beads = [30, 60, 90, 120, 150, 180, 210];
  const thread = "M6 60 Q14 46 22 60 M38 60 Q45 44 52 60 M68 60 Q75 76 82 60 M98 60 Q105 44 112 60 M128 60 Q135 76 142 60 M158 60 Q165 44 172 60 M188 60 Q195 76 202 60 M218 60 Q226 74 234 60";
  return (
    <Picto viewBox="0 0 240 120" className="picto-hero">
      <Line d={thread} tone="faint" dur={1.6} />
      {beads.slice(0, -1).map((x, i) => <Ring key={x} cx={x} cy={60} r={8} delay={0.3 + i * 0.12} dur={0.6} />)}
      <Dot cx={210} cy={60} r={8} delay={1.2} />
      <Pulse cx={210} cy={60} r={8} delay={2} />
    </Picto>
  );
}

// Three phases in sequence (frame, shape, build), ending in an outcome
export function ProcessPicto() {
  return (
    <Picto viewBox="0 0 240 120" className="picto-hero">
      <Ring cx={34} cy={60} r={20} tone="frame" />
      <Line d="M58 60 H76" tone="faint" delay={0.5} dur={0.4} />
      <Line d="M70 54 L76 60 L70 66" tone="faint" delay={0.8} dur={0.3} />
      <Ring cx={102} cy={60} r={20} tone="shape" delay={0.3} />
      <Line d="M126 60 H144" tone="faint" delay={0.8} dur={0.4} />
      <Line d="M138 54 L144 60 L138 66" tone="faint" delay={1.1} dur={0.3} />
      <Ring cx={170} cy={60} r={20} tone="build" delay={0.6} />
      <Line d="M194 60 H206" tone="accent" delay={1.2} dur={0.3} />
      <Dot cx={216} cy={60} r={7} delay={1.5} />
      <Pulse cx={216} cy={60} r={7} delay={2.2} />
    </Picto>
  );
}
