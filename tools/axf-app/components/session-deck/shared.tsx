import React, { createContext, useContext, useEffect, useRef } from "react";
import "./ui5";

export function Kicker({ children, blue }: { children: React.ReactNode; blue?: boolean }) {
  return <div className="kicker" style={{ color: blue ? "var(--blue)" : undefined }}>{children}</div>;
}

export function BlueRule() {
  return <div className="blue-rule" />;
}

// Slide navigation, provided by the deck so each footer can carry the arrow controls
export const DeckNavContext = createContext<{ prev: () => void; next: () => void }>({ prev: () => {}, next: () => {} });

// Light or dark deck, provided by the deck so the footer can carry the switch
export const DeckThemeContext = createContext<{ dark: boolean; toggle: () => void }>({ dark: false, toggle: () => {} });

export function Footer({ slideNum, total }: { slideNum: number; total: number }) {
  const nav = useContext(DeckNavContext);
  const theme = useContext(DeckThemeContext);
  const stop = (fn: () => void) => (e: React.MouseEvent) => { e.stopPropagation(); fn(); };
  const themeLabel = theme.dark ? "Switch to light mode" : "Switch to dark mode";
  return (
    <div className="slide-footer">
      <span className="slide-footer-start">
        <span className="slide-footer-nav" data-deck-interactive onClick={(e) => e.stopPropagation()}>
          <ui5-button design="Transparent" icon={theme.dark ? "light-mode" : "dark-mode"} tooltip={themeLabel} accessibleName={themeLabel} onClick={stop(theme.toggle)} />
        </span>
      </span>
      <span className="slide-footer-end">
        <span>{slideNum} / {total}</span>
        <span className="slide-footer-nav" data-deck-interactive onClick={(e) => e.stopPropagation()}>
          <ui5-button design="Transparent" icon="navigation-left-arrow" tooltip="Previous slide" accessibleName="Previous slide" disabled={slideNum <= 1} onClick={stop(nav.prev)} />
          <ui5-button design="Transparent" icon="navigation-right-arrow" tooltip="Next slide" accessibleName="Next slide" disabled={slideNum >= total} onClick={stop(nav.next)} />
        </span>
      </span>
    </div>
  );
}

export type SlideProps = { sn: number; total: number; active: boolean; step: number };

// Staggered entrance index for .rise elements
export const rise = (i: number) => ({ "--i": i }) as React.CSSProperties;

export function Slide({
  active, phase, field, className = "", children,
}: { active: boolean; phase?: "frame" | "shape" | "build"; field?: boolean; className?: string; children: React.ReactNode }) {
  const classes = ["slide", phase ? `phase-${phase}` : "", field ? "field" : "", className, active ? "active" : ""].filter(Boolean).join(" ");
  return (
    <section className={classes} aria-hidden={!active} inert={!active}>
      {children}
    </section>
  );
}

export function SlideHeader({ kicker, title, blue, aside }: { kicker?: string; title: React.ReactNode; blue?: boolean; aside?: React.ReactNode }) {
  return (
    <div className="topbar">
      <div>
        {kicker && <Kicker blue={blue}>{kicker}</Kicker>}
        <h2>{title}</h2>
      </div>
      {aside}
    </div>
  );
}

export function StepDots({ total, current }: { total: number; current: number }) {
  return (
    <div style={{ position: "absolute", bottom: "8.5vh", left: "50%", transform: "translateX(-50%)", display: "flex", gap: 5, zIndex: 10 }}>
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} className={`step-dot ${i < current ? "on" : ""}`} />
      ))}
    </div>
  );
}

export function RevealItem({
  visible, delay = 0, children, style, className = "",
}: {
  visible: boolean; delay?: number; children: React.ReactNode; style?: React.CSSProperties; className?: string;
}) {
  return (
    <div
      className={`reveal-item ${visible ? "visible" : ""} ${className}`}
      inert={!visible}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms", ...style }}
    >
      {children}
    </div>
  );
}

// Listen to a UI5 Web Component event through a ref
export function useUI5Event<T extends HTMLElement>(event: string, handler: (e: Event) => void) {
  const ref = useRef<T>(null);
  const saved = useRef(handler);
  saved.current = handler;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const listener = (e: Event) => saved.current(e);
    el.addEventListener(event, listener);
    return () => el.removeEventListener(event, listener);
  }, [event]);
  return ref;
}
