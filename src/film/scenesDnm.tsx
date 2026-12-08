import type { CSSProperties } from 'react'
import { C, In, Words, Label, Scene, mono, countTo } from './ui'
import { seg, easeOut, easeInOut, lerp, clamp } from './engine'
import loader from '../assets/logo-loader.svg?raw'
import { Chrome, Dashboard, Circuits, Wizard, Drawer, ConfirmOrder, Cursor, DASH, CIRC, WIZ, BW, FW, FH, pressed, type WizState, type Key } from './dnmFlow'

/* Dynamic Network Manager (dNetWorX), as a short documentary.
   The supplied score runs at 120 bpm with its first beat at 0.46 s, so a bar is two seconds.
   Bars 32 to 40 are the quiet breakdown (activation, slower cuts); bar 40 is the drop (bandwidth, faster cuts).
   Screens: Figma final designs with the client's logo masked, and captures of the rebuilt prototype where the Figma
   screens carry the client's name. */
const BEAT = 0.5
export const at = (bar: number) => 0.461 + bar * 2
export const DURATION = 121
export const FILM = {
  open: [0, at(4)], brief: [at(4), at(10)], tim: [at(10), at(16)], research: [at(16), at(22)], decision: [at(22), at(28)],
  activate: [at(28), at(40)], bandwidth: [at(40), at(48)], tested: [at(48), at(53)], impact: [at(53), at(57)], sign: [at(57), DURATION],
} as const

const B = import.meta.env.BASE_URL
const F = (n: string) => `${B}images/case-studies/dnetworx-film/${n}.webp`
export const IMAGES = [
  ...['pr-mega', 'pr-whatsnew'].map(F),
]

const pop = (t: number, a: number, d = 0.45) => easeOut(seg(t, a, a + d))

/** Four beat dots, bottom left, while the story runs. */
export function Frame({ t }: { t: number }) {
  if (t < at(4) - 0.2 || t > at(57)) return null
  const bi = Math.floor((t - 0.461) / BEAT) % 4, ph = ((t - 0.461) % BEAT) / BEAT
  const o = easeOut(seg(t, at(4) - 0.2, at(4) + 0.6)) * (1 - easeOut(seg(t, at(57) - 0.6, at(57))))
  return (
    <div style={{ position: 'absolute', left: 100, bottom: 30, display: 'flex', gap: 8, opacity: o }}>
      {[0, 1, 2, 3].map(i => <span key={i} style={{ width: 10, height: 10, borderRadius: 5, background: i === bi ? C.lime : C.line, transform: `scale(${i === bi ? 1.5 - 0.5 * ph : 1})` }} />)}
    </div>
  )
}

/** A screen in a quiet browser frame, crossfading in and out, with a slow push towards a point of interest. */
function Shot({ t, src, a, b, from = 1, to = 1.08, fx = 50, fy = 50, top = 96, caption, sub }: { t: number; src: string; a: number; b: number; from?: number; to?: number; fx?: number; fy?: number; top?: number; caption?: string; sub?: string }) {
  if (t < a - 0.05 || t > b + 0.5) return null
  const inn = easeOut(seg(t, a, a + 0.55)), out = 1 - easeOut(seg(t, b, b + 0.45))
  const z = lerp(from, to, easeInOut(seg(t, a, b + 0.45)))
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: inn * out }}>
      <div style={{ position: 'absolute', left: 280, top, width: 1360, height: 765, borderRadius: 18, overflow: 'hidden', background: '#fff', border: `1px solid ${C.line}`, boxShadow: '0 40px 120px -40px rgba(0,0,0,.8)', transform: `translateY(${(1 - inn) * 30}px)` }}>
        <img className="ui-shot" src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top left', transform: `scale(${z})`, transformOrigin: `${fx}% ${fy}%` }} />
      </div>
      {caption && <div style={{ position: 'absolute', left: 280, top: top + 786, width: 1360, display: 'flex', alignItems: 'baseline', gap: 28 }}>
        <span style={{ fontSize: 46, fontWeight: 300, letterSpacing: '-0.02em', opacity: pop(t, a + 0.15), transform: `translateY(${(1 - pop(t, a + 0.15)) * 14}px)` }}>{caption}</span>
        {sub && <span style={{ fontSize: 26, color: C.mute, opacity: pop(t, a + 0.4) }}>{sub}</span>}
      </div>}
    </div>
  )
}

/* ───────────── COLD OPEN ───────────── */
export function Open({ t }: { t: number }) {
  const [, e] = FILM.open
  const draw = easeOut(seg(t, 0.3, 6))
  const nodes: [number, number][] = [[1320, 300], [1560, 240], [1720, 420], [1500, 520], [1280, 600], [1640, 680], [1420, 780]]
  return (
    <Scene t={t} s={0} e={e}>
      <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0 }} aria-hidden="true">
        {nodes.slice(1).map(([x, y], i) => { const [px, py] = nodes[i === 0 ? 0 : Math.floor(i / 2)]; return <line key={i} x1={px} y1={py} x2={lerp(px, x, clamp(draw * 1.6 - i * 0.12))} y2={lerp(py, y, clamp(draw * 1.6 - i * 0.12))} stroke={C.line} strokeWidth="2" /> })}
        {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === 0 ? 12 : 8} fill={i === 0 ? C.lime : C.cobalt} opacity={clamp(draw * 2 - i * 0.2)} />)}
        <circle cx={nodes[0][0]} cy={nodes[0][1]} r={12 + 40 * ((t * 0.5) % 1)} fill="none" stroke={C.lime} opacity={0.5 * (1 - ((t * 0.5) % 1)) * clamp(draw * 3)} />
      </svg>
      <In t={t} a={0.3} o={e - 0.3} style={{ left: 120, top: 170 }}><Label>A telecom provider · a story</Label></In>
      <Words t={t} a={0.8} text="Every network change" size={128} style={{ left: 120, top: 300, width: 1300 }} />
      <Words t={t} a={2.3} text="started with a phone call." size={128} weight={300} accent={['phone']} style={{ left: 120, top: 450, width: 1400 }} />
      <In t={t} a={4.6} o={e - 0.3} y={16} style={{ left: 120, top: 700, width: 1300 }}>
        <div style={{ fontSize: 38, fontWeight: 300, color: C.mute, lineHeight: 1.35 }}>Enterprise customers had a tool to activate sites and change their bandwidth themselves. Most of them never found it.</div>
      </In>
    </Scene>
  )
}

/* ───────────── 1 · THE BRIEF ───────────── */
export function Brief({ t }: { t: number }) {
  const [s, e] = FILM.brief
  const stats: [number, string, string][] = [[12, 'K', 'log-ons a month'], [900, '', 'transactions a month'], [33, '%', 'are bandwidth changes']]
  const share = countTo(t, s + 6.4, s + 8.4, 0, 39.9)
  return (
    <Scene t={t} s={s} e={e}>
      <In t={t} a={s + 0.2} o={e - 0.3} style={{ left: 120, top: 80 }}><Label>Chapter 1 · The brief</Label></In>
      <In t={t} a={s + 0.4} o={s + 5.8} style={{ left: 120, top: 170 }}><div style={{ fontSize: 64, fontWeight: 200, letterSpacing: '-0.03em' }}>dNetWorX: self-serve network management.</div></In>
      {stats.map(([v, u, l], i) => {
        const a = s + 1.4 + i * 1.2
        return (
          <In key={l} t={t} a={a} o={s + 5.8} style={{ left: 120 + i * 580, top: 380 }}>
            <div style={{ fontSize: 150, fontWeight: 200, letterSpacing: '-0.05em', lineHeight: 1 }}>{Math.round(countTo(t, a, a + 1, 0, v))}<span style={{ color: C.lime }}>{u}</span></div>
            <div style={{ fontSize: 32, color: C.mute, marginTop: 14 }}>{l}</div>
          </In>
        )
      })}
      <In t={t} a={s + 6.2} o={e - 0.3} style={{ left: 120, top: 230, width: 1680 }}>
        <div style={{ fontFamily: mono, fontSize: 24, color: C.mute, letterSpacing: '0.12em' }}>SITE ACTIVATIONS DONE IN THE TOOL</div>
        <div style={{ fontSize: 230, fontWeight: 200, letterSpacing: '-0.05em', lineHeight: 1, marginTop: 10 }}>{share.toFixed(1)}<span style={{ color: C.lime }}>%</span></div>
        <div style={{ marginTop: 40, height: 28, borderRadius: 14, background: C.panel2, overflow: 'hidden', display: 'flex' }}>
          <div style={{ width: `${share}%`, background: C.lime }} />
          <div style={{ width: `${(100 - 39.9) * easeOut(seg(t, s + 8.4, s + 9.6))}%`, background: C.red }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 18, fontSize: 30 }}>
          <span style={{ color: C.lime }}>Self-serve</span>
          <span style={{ color: C.red, opacity: pop(t, s + 8.8) }}>The rest went through people, at a heavy cost.</span>
        </div>
      </In>
    </Scene>
  )
}

/* ───────────── 2 · TIM ───────────── */
export function Tim({ t }: { t: number }) {
  const [s, e] = FILM.tim
  const quotes: [string, string][] = [['I log in to activate the circuits, but I’m not sure where to go.', 'Finding the tool'], ['Some circuits failed to activate. Is anyone available to help?', 'When activation fails']]
  return (
    <Scene t={t} s={s} e={e}>
      <In t={t} a={s + 0.2} o={e - 0.3} style={{ left: 120, top: 80 }}><Label>Chapter 2 · The person</Label></In>
      <div style={{ position: 'absolute', left: 120, top: 170, width: 860, height: 760, borderRadius: 24, background: C.panel, border: `1px solid ${C.line}`, padding: 56, opacity: pop(t, s + 0.3, 0.7), transform: `translateX(${(1 - pop(t, s + 0.3, 0.7)) * -60}px)` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
          <svg width="150" height="150" viewBox="0 0 150 150" aria-hidden="true"><circle cx="75" cy="75" r="75" fill={C.panel2} /><circle cx="75" cy="60" r="26" fill="none" stroke={C.ink} strokeWidth="3" /><path d="M30 128c8-26 26-38 45-38s37 12 45 38" fill="none" stroke={C.ink} strokeWidth="3" strokeLinecap="round" /></svg>
          <div><div style={{ fontSize: 56, fontWeight: 300, letterSpacing: '-0.03em' }}>Tim</div><div style={{ fontSize: 26, color: C.mute }}>Technology director · reports to the CIO</div></div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, marginTop: 64 }}>
          {([['NEEDS', C.lime, ['Simpler network tools', 'Reporting and alarms he can act on', 'A network that works end to end', 'A secure environment']], ['PAIN POINTS', C.red, ['Extremely overworked', 'Little say in technology decisions', 'Knows the technology better than the business', 'Worried about job security']]] as [string, string, string[]][]).map(([h, c, xs], k) => (
            <div key={h}><div style={{ fontFamily: mono, fontSize: 20, letterSpacing: '0.14em', color: c }}>{h}</div>
              {xs.map((x, i) => <div key={x} style={{ fontSize: 30, fontWeight: 300, lineHeight: 1.3, marginTop: 22, opacity: pop(t, s + 1.4 + k * 0.6 + i * 0.25) }}>{x}</div>)}</div>
          ))}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 1060, top: 200, width: 760 }}>
        <In t={t} a={s + 0.8} style={{ position: 'relative' }}><div style={{ fontFamily: mono, fontSize: 24, color: C.lime, letterSpacing: '0.14em' }}>TECHNOLOGY DIRECTOR</div></In>
        <Words t={t} a={s + 1} text="Meet Tim." size={110} style={{ position: 'relative', left: 0, top: 18 }} />
        <In t={t} a={s + 1.8} style={{ position: 'relative', top: 40 }}><div style={{ fontSize: 34, fontWeight: 300, color: C.mute, lineHeight: 1.35 }}>He keeps the network up, answers to the CIO when it goes down, and has no time to spare.</div></In>
      </div>
      {quotes.map(([q, l], i) => {
        const a = s + 4.4 + i * 3.6, z = i === 0 ? s + 7.8 : e - 0.3
        return (
          <In key={q} t={t} a={a} o={z} y={18} style={{ left: 1060, top: 640, width: 760 }}>
            <div style={{ fontFamily: mono, fontSize: 20, color: C.mute, letterSpacing: '0.12em' }}>{l.toUpperCase()}</div>
            <div style={{ fontSize: 44, fontWeight: 300, lineHeight: 1.25, marginTop: 12 }}>“{q}”</div>
          </In>
        )
      })}
    </Scene>
  )
}

/* ───────────── 3 · RESEARCH AND JOURNEY ───────────── */
const STAGES = ['Onboarding', 'Activation', 'Monitoring', 'Upgrade', 'Reporting', 'Support']
const MOOD = [0.55, 0.05, 0.5, 0.35, 0.4, 0.3]
export function Research({ t }: { t: number }) {
  const [s, e] = FILM.research
  const counts: [number, string][] = [[8, 'expert users interviewed'], [3, 'executive working sessions'], [14, 'usability showstoppers'], [32, 'papers referenced']]
  const x0 = 220, w = 1480, y0 = 560, h = 300
  const pts = MOOD.map((m, i) => [x0 + (i * w) / (STAGES.length - 1), y0 + (1 - m) * h] as [number, number])
  const d = pts.map(([x, y], i) => (i === 0 ? `M${x} ${y}` : `C${pts[i - 1][0] + 140} ${pts[i - 1][1]} ${x - 140} ${y} ${x} ${y}`)).join(' ')
  const draw = easeInOut(seg(t, s + 4.6, s + 8.6))
  return (
    <Scene t={t} s={s} e={e}>
      <In t={t} a={s + 0.2} o={e - 0.3} style={{ left: 120, top: 80 }}><Label>Chapter 3 · Research</Label></In>
      {counts.map(([v, l], i) => (
        <In key={l} t={t} a={s + 0.4 + i * 0.5} o={e - 0.3} style={{ left: 120 + i * 440, top: 170 }}>
          <div style={{ fontSize: 110, fontWeight: 200, letterSpacing: '-0.05em', lineHeight: 1 }}>{Math.round(countTo(t, s + 0.4 + i * 0.5, s + 1.6 + i * 0.5, 0, v))}</div>
          <div style={{ fontSize: 26, color: C.mute, marginTop: 8 }}>{l}</div>
        </In>
      ))}
      <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0, opacity: pop(t, s + 4.2) }} aria-hidden="true">
        <line x1={x0} x2={x0 + w} y1={y0 + h + 40} y2={y0 + h + 40} stroke={C.line} strokeWidth="2" />
        <path d={d} fill="none" stroke={C.ink} strokeWidth="4" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} />
        {pts.map(([x, y], i) => { const p = clamp(draw * 6 - i); const low = i === 1; return <circle key={i} cx={x} cy={y} r={low ? 14 + 6 * Math.sin(t * 4) : 10} fill={low ? C.red : C.ink} opacity={p} /> })}
      </svg>
      {STAGES.map((st, i) => (
        <div key={st} style={{ position: 'absolute', left: pts[i][0] - 120, width: 240, top: y0 + h + 60, textAlign: 'center', fontSize: 28, color: i === 1 ? C.red : C.mute, opacity: clamp(draw * 6 - i) }}>{st}</div>
      ))}
      <In t={t} a={s + 8.8} o={e - 0.3} style={{ left: pts[1][0] + 40, top: pts[1][1] - 40, width: 760 }}>
        <div style={{ fontSize: 40, fontWeight: 300, lineHeight: 1.25 }}>Activation hurt the most:<br /><span style={{ color: C.mute }}>deep navigation, no status, no way to recover.</span></div>
      </In>
    </Scene>
  )
}

/* ───────────── 4 · THE DECISION ───────────── */
const PLACES = ['A sticky side button', 'A product tools bar', 'The welcome banner', 'A network tools banner', 'Personal recommendations', 'A floating info button', 'The global navigation, with What’s New']
export function Decision({ t }: { t: number }) {
  const [s, e] = FILM.decision
  const cut = s + 5.6
  return (
    <Scene t={t} s={s} e={e}>
      <In t={t} a={s + 0.2} o={e - 0.3} style={{ left: 120, top: 80 }}><Label>Chapter 4 · The decision</Label></In>
      <div style={{ opacity: 1 - easeOut(seg(t, s + 7, s + 7.6)) }}>
        <Words t={t} a={s + 0.4} text="Where should the tool live?" size={92} style={{ left: 120, top: 160, width: 1700 }} accent={['live']} />
        {PLACES.map((p, i) => {
          const kept = i === PLACES.length - 1, a = s + 1.6 + i * 0.4
          const fade = kept ? 0 : easeOut(seg(t, cut + i * 0.08, cut + 0.5 + i * 0.08))
          return (
            <div key={p} style={{ position: 'absolute', left: 120 + (i % 2) * 860, top: 360 + Math.floor(i / 2) * 120, width: kept ? 1700 : 820, height: 96, borderRadius: 48, display: 'flex', alignItems: 'center', gap: 20, padding: '0 34px',
              background: kept && t > cut ? 'rgba(200,245,90,0.12)' : C.panel, border: `${kept && t > cut ? 2 : 1}px solid ${kept && t > cut ? C.lime : C.line}`, opacity: pop(t, a) * (1 - fade * 0.75), transform: `translateY(${(1 - pop(t, a)) * 20}px)` } as CSSProperties}>
              <span style={{ fontFamily: mono, fontSize: 18, letterSpacing: '0.1em', color: kept && t > cut ? C.lime : C.mute, width: 150 }}>{t > cut ? (kept ? 'KEPT' : 'SET ASIDE') : `OPTION ${i + 1}`}</span>
              <span style={{ fontSize: 34, fontWeight: 300, textDecoration: fade > 0.5 ? 'line-through' : 'none' }}>{p}</span>
            </div>
          )
        })}
      </div>
      <Shot t={t} src={F('pr-mega')} a={s + 7.2} b={s + 9.4} from={1} to={1} caption="The menu people already use." sub="Existing users learn nothing new." />
      <Shot t={t} src={F('pr-whatsnew')} a={s + 9.6} b={e - 0.1} from={1} to={1} caption="And a guided tour for what is new." />
    </Scene>
  )
}

/* ───────────── 5 · THE DESIGN: an animated walk through the product ───────────── */
const FS = 0.86, FX = (1920 - FW * FS) / 2
function FlowFrame({ t, s, e, label, caps, children }: { t: number; s: number; e: number; label: string; caps: [number, number, string][]; children: React.ReactNode }) {
  const o = easeOut(seg(t, s, s + 0.5))
  return (
    <Scene t={t} s={s} e={e}>
      <In t={t} a={s + 0.1} o={e - 0.3} style={{ left: FX, top: 30 }}><Label>{label}</Label></In>
      <div style={{ position: 'absolute', left: FX, top: 76, width: FW * FS, height: FH * FS, borderRadius: 16, overflow: 'hidden', border: `1px solid ${C.line}`, boxShadow: '0 40px 120px -40px rgba(0,0,0,.8)', opacity: o, transform: `translateY(${(1 - o) * 24}px)` }}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: FW, height: FH, transform: `scale(${FS})`, transformOrigin: '0 0' }}>{children}</div>
      </div>
      {caps.map(([a, b, c]) => <In key={c} t={t} a={s + a} o={s + b} y={12} style={{ left: FX, top: 76 + FH * FS + 26, width: FW * FS }}><div style={{ fontSize: 38, fontWeight: 300, letterSpacing: '-0.02em' }}>{c}</div></In>)}
    </Scene>
  )
}
function wizAt(u: number): WizState {
  const press = u >= 7.4 && u < 7.65 ? 'run' : u >= 13.8 && u < 14.05 ? 'retest' : u >= 16.6 && u < 16.85 ? 'confirm' : u >= 18 && u < 18.25 ? 'done' : undefined
  const base = { checked: u >= 6.6, yes: u >= 15.8, done: u >= 16.7, press, fail: false, pct: 0 }
  if (u < 7.6) return { ...base, panel: 'config', passed: 0, run: -1 }
  if (u >= 14.9) return { ...base, panel: 'confirm', passed: 6, run: 6 }
  if (u < 12.1) { const k = (u - 7.6) / 0.9, i = Math.floor(k); return { ...base, panel: 'checks', passed: i, run: i, pct: k - i } }
  if (u < 12.8) return { ...base, panel: 'checks', passed: 5, run: 5, pct: (u - 12.1) / 0.9 }
  if (u < 13.9) return { ...base, panel: 'checks', passed: 5, run: 5, fail: true }
  if (u < 14.7) return { ...base, panel: 'checks', passed: 5, run: 5, pct: (u - 13.9) / 0.8 }
  return { ...base, panel: 'checks', passed: 6, run: 6 }
}
export function Activate({ t }: { t: number }) {
  const [s, e] = FILM.activate
  const u = t - s
  const keys: Key[] = [[0.4, 760, 760], [2.4, DASH.card0.x, DASH.card0.y, true], [5.0, CIRC.start.x, CIRC.start.y, true], [6.6, WIZ.checkbox.x, WIZ.checkbox.y, true], [7.4, WIZ.run.x, WIZ.run.y, true], [10.5, 900, 520], [13.8, WIZ.retest.x, WIZ.retest.y, true], [15.8, WIZ.yes.x, WIZ.yes.y, true], [16.6, WIZ.confirm.x, WIZ.confirm.y, true], [18.0, WIZ.done.x, WIZ.done.y, true], [20.5, 1000, 520]]
  const dashOut = easeOut(seg(u, 2.7, 3.05))
  const wiz = easeOut(seg(u, 5.3, 5.7)) * (1 - easeOut(seg(u, 18.2, 18.6)))
  return (
    <FlowFrame t={t} s={s} e={e} label="The design · service activation" caps={[[0.2, 2.6, 'Start on the dashboard. Pick a circuit that is waiting.'], [2.9, 5.1, 'Everything about the circuit, on one page.'], [5.4, 7.5, 'Configure the router. Run the tests.'], [7.7, 12.6, 'Every check runs on its own, in plain words.'], [12.7, 14.7, 'A failure you can recover from.'], [14.9, 18.2, 'Confirm, and it is done.'], [18.4, 23.6, 'Active. No call, no ticket, no wait.']]}>
      <Chrome tab={u < 2.85 ? 'Dashboard' : 'Network Products'}>
        {dashOut < 1 && <div style={{ position: 'absolute', inset: 0, opacity: 1 - dashOut, transform: `translateX(${-50 * dashOut}px)` }}><Dashboard t={u} hover={u >= 1.8 && u < 3 ? 0 : -1} press={pressed(u, 2.4)} /></div>}
        {u >= 2.9 && <Circuits t={u - 2.9} id="C0008580" active={u >= 18.4} banner={u >= 18.4 ? 'Circuit C0008580 has been activated successfully.' : ''} bannerAt={18.4 - 2.9} press={pressed(u, 5.0)} />}
        {wiz > 0.001 && <Wizard s={wizAt(u)} o={wiz} />}
        <Cursor t={u} keys={keys} />
      </Chrome>
    </FlowFrame>
  )
}
export function Bandwidth({ t }: { t: number }) {
  const [s, e] = FILM.bandwidth
  const u = t - s
  const keys: Key[] = [[0.2, 1000, 520], [1.4, CIRC.bwTab.x, CIRC.bwTab.y, true], [4.6, CIRC.start.x, CIRC.start.y, true], [6.0, BW.port.x, BW.port.y, true], [7.8, BW.car.x, BW.car.y, true], [9.8, BW.submit.x, BW.submit.y, true], [11.4, BW.accept.x, BW.accept.y, true], [13.5, 1100, 600]]
  const drawer = easeOut(seg(u, 4.8, 5.3)) * (1 - easeOut(seg(u, 10, 10.3)))
  const conf = easeOut(seg(u, 10, 10.3)) * (1 - easeOut(seg(u, 11.6, 11.9)))
  const port = lerp(10, 20, easeInOut(seg(u, 6.2, 7.2))), car = lerp(64, 128, easeInOut(seg(u, 8.0, 8.8)))
  const done = u >= 11.7
  const tab = done ? 'Orders' : u >= 1.6 ? 'Bandwidth utilization' : 'Overview'
  return (
    <FlowFrame t={t} s={s} e={e} label="The design · bandwidth upgrade" caps={[[0.2, 4.4, 'See the circuit running hot.'], [4.7, 9.6, 'Set the new speed. The gauge shows it.'], [9.9, 11.6, 'Confirm the order.'], [11.8, 15.6, 'Upgraded. The order exists, instantly.']]}>
      <Chrome tab="Network Products">
        <Circuits t={u + 1} id="C0001320" tab={tab} bw={easeInOut(seg(u, 1.7, 3.6))} newOrder={done} banner={done ? 'Your bandwidth for circuit C0001320 is upgraded. Order 3267418 has been created.' : ''} bannerAt={11.7 + 1} press={pressed(u, 4.6)} />
        {drawer > 0.001 && <Drawer o={drawer} port={port} car={car} press={u >= 6 && u < 7.3 ? 'port' : u >= 7.8 && u < 8.9 ? 'car' : pressed(u, 9.8) ? 'submit' : undefined} />}
        {conf > 0.001 && <ConfirmOrder o={conf} press={pressed(u, 11.4) ? 'accept' : undefined} />}
        <Cursor t={u} keys={keys} />
      </Chrome>
    </FlowFrame>
  )
}

/* ───────────── 8 · TESTED ───────────── */
export function Tested({ t }: { t: number }) {
  const [s, e] = FILM.tested
  const rows: [string, number, boolean][] = [['Mental demand', 1.2, false], ['Effort', 1.6, false], ['Frustration', 1.4, false], ['Successful performance', 4.9, true]]
  return (
    <Scene t={t} s={s} e={e}>
      <In t={t} a={s + 0.2} o={e - 0.3} style={{ left: 120, top: 80 }}><Label>Chapter 6 · Tested with users</Label></In>
      <Words t={t} a={s + 0.4} text="Eight sessions. Six tasks." size={96} style={{ left: 120, top: 160, width: 1700 }} />
      {rows.map(([l, v, good], i) => {
        const a = s + 2 + i * 0.5, p = easeOut(seg(t, a, a + 1.2))
        return (
          <div key={l} style={{ position: 'absolute', left: 120, top: 400 + i * 110, width: 1680, display: 'grid', gridTemplateColumns: '460px 1fr 140px', alignItems: 'center', gap: 30, opacity: pop(t, a) }}>
            <span style={{ fontSize: 34, fontWeight: 300 }}>{l}<span style={{ display: 'block', fontSize: 20, color: C.dim }}>{good ? 'higher is better' : 'lower is better'}</span></span>
            <span style={{ height: 20, borderRadius: 10, background: C.panel2, overflow: 'hidden' }}><span style={{ display: 'block', height: '100%', width: `${(v / 5) * 100 * p}%`, background: good ? C.lime : C.ink }} /></span>
            <span style={{ fontSize: 56, fontWeight: 200, textAlign: 'right' }}>{(v * p).toFixed(1)}</span>
          </div>
        )
      })}
      <In t={t} a={s + 5.6} o={e - 0.3} style={{ left: 120, top: 880 }}><div style={{ fontSize: 40, fontWeight: 300 }}><span style={{ color: C.lime }}>{Math.round(countTo(t, s + 5.6, s + 6.8, 0, 18))}</span> insights went back into the design.</div></In>
    </Scene>
  )
}

/* ───────────── 9 · IMPACT ───────────── */
export function Impact({ t }: { t: number }) {
  const [s, e] = FILM.impact
  const v = countTo(t, s + 0.6, s + 2.4, 39.9, 61.3)
  return (
    <Scene t={t} s={s} e={e}>
      <In t={t} a={s + 0.2} o={e - 0.3} style={{ left: 120, top: 80 }}><Label>Chapter 7 · The impact</Label></In>
      <In t={t} a={s + 0.3} o={e - 0.3} style={{ left: 120, top: 180 }}>
        <div style={{ fontFamily: mono, fontSize: 24, color: C.mute, letterSpacing: '0.12em' }}>SITE ACTIVATIONS DONE IN THE TOOL, TWO MONTHS AFTER RELEASE</div>
        <div style={{ fontSize: 250, fontWeight: 200, letterSpacing: '-0.05em', lineHeight: 1, marginTop: 10 }}>{v.toFixed(1)}<span style={{ color: C.lime }}>%</span></div>
        <div style={{ fontSize: 32, color: C.mute }}>up from 39.9%</div>
      </In>
      <In t={t} a={s + 3} o={e - 0.3} style={{ left: 120, top: 700 }}>
        <div style={{ fontSize: 110, fontWeight: 200, letterSpacing: '-0.04em', lineHeight: 1 }}>$446K</div><div style={{ fontSize: 30, color: C.mute, marginTop: 8 }}>saved through self-serve activation, in two months</div>
      </In>
      <In t={t} a={s + 4.4} o={e - 0.3} style={{ left: 1000, top: 700 }}>
        <div style={{ fontSize: 110, fontWeight: 200, letterSpacing: '-0.04em', lineHeight: 1, color: C.lime }}>$5M</div><div style={{ fontSize: 30, color: C.mute, marginTop: 8 }}>saving reported by the client</div>
      </In>
    </Scene>
  )
}

/* ───────────── SIGNATURE ───────────── */
export function Sign({ t }: { t: number }) {
  const [s, e] = FILM.sign
  return (
    <Scene t={t} s={s} e={e + 2}>
      <In t={t} a={s + 0.2} style={{ left: 0, width: 1920, top: 250, textAlign: 'center' }}>
        <div style={{ width: 150, height: 150, margin: '0 auto', color: C.ink }} dangerouslySetInnerHTML={{ __html: loader.replace(/<title>.*?<\/title>/, '').replace(/ width="96" height="96"/, ' width="100%" height="100%"') }} />
        <div style={{ fontSize: 92, fontWeight: 200, letterSpacing: '-0.035em', marginTop: 50 }}>Dynamic Network Manager</div>
        <div style={{ fontSize: 46, fontWeight: 300, color: C.lime, marginTop: 18 }}>Found, used, and done without a call.</div>
        <div style={{ fontSize: 22, color: C.dim, marginTop: 60 }}>Client name and logo removed. Data in the screens is illustrative.</div>
      </In>
    </Scene>
  )
}
