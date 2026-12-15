"use client";
import React, { useState, useEffect, useCallback, useMemo } from "react";
import { SLIDE_CONFIGS } from "./data";
import { DeckNavContext, DeckThemeContext, type SlideProps } from "./shared";
import {
  SlideCover, SlideQuote, SlideIntro, SlideCommandments,
  SlidePath, SlideM1, SlideSutras, SlideProcess, SlideCard, SlideCardMap, SlideRefined, SlideM2, SlideLab, SlidePersonas, SlidePersona, SlideJourney, SlideScenarios,
} from "./SlidesA";
import {
  SlideM3, SlideStages, SlideSwimlane, SlideM4, SlideScreenFlow, SlideIA,
  SlidePat1, SlidePat2, SlidePat3, SlidePat4, SlideScreenPatterns, SlideDelight,
  SlideM6, SlideChecklist, SlideGuardrails, SlideActivity, SlideAfterToday, SlideClose,
} from "./SlidesB";
import { SlideC1, SlideC2, SlideC3, SlideC4, SlideC5, SlideC6, SlideC7 } from "./SlidesC";

const SLIDE_COMPONENTS: Record<string, (props: SlideProps) => React.ReactElement> = {
  cover: SlideCover, quote: SlideQuote, intro: SlideIntro,
  sutras: SlideSutras, commandments: SlideCommandments, c1: SlideC1, c2: SlideC2, c3: SlideC3, c4: SlideC4, c5: SlideC5, c6: SlideC6, c7: SlideC7, process: SlideProcess, path: SlidePath,
  m1: SlideM1, card: SlideCard, cardmap: SlideCardMap, refined: SlideRefined,
  m2: SlideM2, lab: SlideLab, personas: SlidePersonas, persona: SlidePersona, journey: SlideJourney, scenarios: SlideScenarios,
  m3: SlideM3, stages: SlideStages, swimlane: SlideSwimlane,
  m4: SlideM4, screenflow: SlideScreenFlow, ia: SlideIA, pat1: SlidePat1, pat2: SlidePat2, pat3: SlidePat3, pat4: SlidePat4,
  screenpat: SlideScreenPatterns, delight: SlideDelight,
  m6: SlideM6, checklist: SlideChecklist, guardrails: SlideGuardrails, activity: SlideActivity, aftertoday: SlideAfterToday,
  close: SlideClose,
};

export default function SessionDeck() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [step, setStep] = useState(0);
  const total = SLIDE_CONFIGS.length;

  const advance = useCallback(() => {
    const maxStep = SLIDE_CONFIGS[currentSlide].maxStep;
    if (step < maxStep) {
      setStep((s) => s + 1);
    } else if (currentSlide < total - 1) {
      setCurrentSlide((s) => s + 1);
      setStep(0);
    }
  }, [currentSlide, step, total]);

  const retreat = useCallback(() => {
    if (step > 0) {
      setStep((s) => s - 1);
    } else if (currentSlide > 0) {
      setCurrentSlide((s) => s - 1);
      setStep(SLIDE_CONFIGS[currentSlide - 1].maxStep);
    }
  }, [currentSlide, step]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as Element | null)?.closest?.("a, button, dialog, input, textarea, select, [data-deck-interactive]")) return;
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") { e.preventDefault(); advance(); }
      if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); retreat(); }
      if (e.key === "Home") { setCurrentSlide(0); setStep(0); }
      if (e.key === "End") { setCurrentSlide(total - 1); setStep(0); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [advance, retreat, total]);

  const nav = useMemo(() => ({
    prev: () => { setCurrentSlide((s) => Math.max(0, s - 1)); setStep(0); },
    next: () => { setCurrentSlide((s) => Math.min(total - 1, s + 1)); setStep(0); },
  }), [total]);

  // The deck follows the site theme (dark by default); the switch changes it for the whole site
  const [dark, setDark] = useState(true);
  useEffect(() => {
    setDark(document.documentElement.getAttribute("data-theme") !== "light");
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", dark ? "dark" : "light");
    root.classList.toggle("dark", dark);
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch { /* storage unavailable */ }
  }, [dark]);
  const theme = useMemo(() => ({ dark, toggle: () => setDark((d) => !d) }), [dark]);

  const progress = ((currentSlide + step / (SLIDE_CONFIGS[currentSlide].maxStep || 1)) / (total - 1)) * 100;

  return (
    <div className="keynote-stage" onClick={advance} style={{ cursor: "default" }}>
      <div className="progress-bar" style={{ width: `${progress}%` }} />

      <DeckThemeContext.Provider value={theme}>
      <DeckNavContext.Provider value={nav}>
      {SLIDE_CONFIGS.map((cfg, i) => {
        const SlideComponent = SLIDE_COMPONENTS[cfg.id];
        const active = i === currentSlide;
        return <SlideComponent key={cfg.id} sn={i + 1} total={total} active={active} step={active ? step : 0} />;
      })}
      </DeckNavContext.Provider>
      </DeckThemeContext.Provider>
    </div>
  );
}
