import type { CSSProperties, ReactNode } from 'react'
import { seg, easeOut, easeInOut, lerp, clamp } from './engine'

/* The Dynamic Network Manager product, recreated as live UI for the film (no screenshots).
   Everything is laid out in a 1520 x 840 browser frame with absolute positions, so the cursor knows where to click.
   Visual language follows the final Figma screens: black portal header, white page, red tab underline, black pill buttons.
   The client's logo is a plain grey circle. All data is fictional. */

export const FW = 1520, FH = 840
const P = { black: '#000', ink: '#111214', ink2: '#3A3D45', ink3: '#6B6F78', ink4: '#9A9EA6', line: '#E4E4E0', line2: '#CFCFCA', red: '#D52B1E', redT: '#FCE9E7', green: '#00A13A', greenT: '#E5F5EA', amber: '#E8890C', gauge: '#F4B400', ingress: '#E8890C', egress: '#2F6FE0', bg: '#fff', soft: '#F6F6F4' }
const font = "'Geist Variable','Geist',system-ui,sans-serif"
const abs = (x: number, y: number, w?: number, h?: number, more: CSSProperties = {}): CSSProperties => ({ position: 'absolute', left: x, top: y, width: w, height: h, ...more })
const Pill = ({ x, y, w, label, dark = true, press = 0 }: { x: number; y: number; w: number; label: string; dark?: boolean; press?: number }) => (
  <div style={abs(x, y, w, 40, { borderRadius: 20, background: dark ? P.black : P.bg, color: dark ? '#fff' : P.ink, border: `1.5px solid ${P.black}`, display: 'grid', placeItems: 'center', fontSize: 15, fontWeight: 600, transform: `scale(${1 - press * 0.05})` })}>{label}</div>
)
const Ring = ({ state, x, y, size = 20 }: { state: 'done' | 'run' | 'err' | 'now' | 'idle'; x: number; y: number; size?: number }) => {
  const c = state === 'done' ? P.green : state === 'err' ? P.red : state === 'idle' ? P.line2 : P.ink
  return (
    <div style={abs(x, y, size, size, { borderRadius: '50%', border: `${state === 'now' || state === 'run' ? 2 : 1.5}px solid ${c}`, borderTopColor: state === 'run' ? 'transparent' : c, display: 'grid', placeItems: 'center', fontSize: size * 0.55, color: c, fontWeight: 700, transform: state === 'run' ? `rotate(${(performance.now() / 2.2) % 360}deg)` : undefined })}>{state === 'done' ? '✓' : state === 'err' ? '!' : ''}</div>
  )
}

/* ---------- portal chrome ---------- */
const TABS: [string, number][] = [['Dashboard', 300], ['Network Products', 412], ['DNM Orders', 566], ['Reports', 680], ['Help & Support', 776]]
export function Chrome({ tab, children }: { tab: string; children: ReactNode }) {
  const cur = TABS.find(x => x[0] === tab) ?? TABS[0]
  return (
    <div style={{ position: 'absolute', inset: 0, background: P.bg, fontFamily: font, color: P.ink, overflow: 'hidden' }}>
      <div style={abs(0, 0, FW, 28, { background: P.black, color: '#ddd', fontSize: 12, display: 'flex', alignItems: 'center', gap: 22, padding: '0 40px', borderBottom: '1px solid #2a2a2a' })}><span>Wireless</span><b style={{ color: '#fff' }}>Wired</b><span style={{ flex: 1 }} /><span>Support</span><span>Stores</span><span>Great Britain - EN</span></div>
      <div style={abs(0, 28, FW, 72, { background: P.black, color: '#fff' })}>
        <div style={abs(40, 20, 32, 32, { borderRadius: '50%', background: '#7a7a7a' })} />
        <div style={abs(500, 0, 620, 72, { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, fontSize: 16, fontWeight: 600 })}>{['Billing', 'Service', 'Orders', 'Repairs', 'Product Tools', 'Secure Messaging'].map(n => <span key={n}>{n}</span>)}</div>
        <div style={abs(1380, 24, 100, 24, { display: 'flex', gap: 18, justifyContent: 'flex-end' })}>{[0, 1, 2].map(i => <span key={i} style={{ width: 20, height: 20, borderRadius: i === 2 ? '50%' : 4, border: '1.8px solid #fff', position: 'relative' }}>{i === 0 && <span style={{ position: 'absolute', top: -4, right: -4, width: 7, height: 7, borderRadius: '50%', background: P.red }} />}</span>)}</div>
      </div>
      <div style={abs(0, 100, FW, 46, { background: P.bg, borderBottom: `1px solid ${P.line}` })}>
        <span style={abs(40, 13, 260, 20, { fontWeight: 600, fontSize: 16 })}>Dynamic Network Manager</span>
        {TABS.map(([n, x]) => <span key={n} style={abs(x, 14, 160, 20, { fontSize: 14.5, color: n === tab ? P.ink : '#666', fontWeight: n === tab ? 500 : 400 })}>{n}</span>)}
        <span style={abs(cur[1], 42, cur[0].length * 7.6, 4, { background: P.red, transition: 'none' })} />
      </div>
      {children}
    </div>
  )
}

/* ---------- dashboard ---------- */
export const DASH = { card0: { x: 470, y: 289 } }
const CARDS = [['C0008580', 5, 'RIVERTON-NORTH-01', '12 Harbour Way, Riverton'], ['C0002380', 4, 'RIVERTON-NORTH-02', '12 Harbour Way, Riverton'], ['C0008621', 3, 'RIVERTON-EAST-07', '40 Mill Lane, Riverton']] as const
export function Dashboard({ t, hover = -1, press = 0 }: { t: number; hover?: number; press?: number }) {
  const p = (a: number) => easeOut(seg(t, a, a + 0.5))
  const donut = easeOut(seg(t, 0.2, 1.4))
  const segs: [number, string][] = [[7, P.green], [3, '#F4B400'], [4, '#2b2d33']]
  let a0 = -Math.PI / 2
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={abs(40, 178, 600, 44, { fontSize: 34, fontWeight: 700, letterSpacing: '-0.02em', opacity: p(0) })}>Service Activation</div>
      <div style={abs(1040, 180, 280, 44, { border: `1px solid ${P.line2}`, borderBottom: `1.5px solid ${P.ink}`, display: 'flex', alignItems: 'center', padding: '0 14px', color: P.ink3, fontSize: 15, opacity: p(0.1) })}>Type here</div>
      <div style={{ ...abs(1340, 178, 140, 46, { borderRadius: 23, border: `1.5px solid ${P.ink}`, display: 'grid', placeItems: 'center', fontWeight: 600, fontSize: 16 }), opacity: p(0.1) }}>View All</div>
      <div style={abs(40, 250, 1440, 330, { border: `1.5px solid ${P.line}` })} />
      <div style={abs(64, 274, 300, 30, { fontSize: 22, fontWeight: 700, opacity: p(0.1) })}>Circuit Status</div>
      <svg style={abs(130, 330, 150, 150)} viewBox="0 0 150 150">{segs.map(([v, c]) => { const a1 = a0 + (v / 14) * Math.PI * 2 * donut; const l = a1 - a0 > Math.PI ? 1 : 0; const d = `M ${75 + 58 * Math.cos(a0)} ${75 + 58 * Math.sin(a0)} A 58 58 0 ${l} 1 ${75 + 58 * Math.cos(a1)} ${75 + 58 * Math.sin(a1)}`; a0 = a0 + (v / 14) * Math.PI * 2; return <path key={c} d={d} stroke={c} strokeWidth="16" fill="none" /> })}<text x="75" y="82" textAnchor="middle" fontSize="34" fontWeight="700" fill={P.ink}>14</text><text x="75" y="104" textAnchor="middle" fontSize="13" fill={P.ink3}>Total</text></svg>
      {[['7', 'Completed', P.green], ['3', 'Pending', '#F4B400'], ['4', 'Cancelled', '#2b2d33']].map(([n, l, c], i) => <div key={l} style={abs(64 + i * 108, 500, 100, 50, { borderLeft: `5px solid ${c}`, paddingLeft: 8, fontSize: 13, color: P.ink3, opacity: p(0.6) })}><b style={{ display: 'block', fontSize: 16, color: P.ink }}>{n}</b>{l}</div>)}
      {CARDS.map(([id, d, vpn, addr], i) => {
        const x = 400 + i * 360, o = p(0.25 + i * 0.12), hv = hover === i
        return (
          <div key={id} style={{ ...abs(x, 250, 360, 330, { borderLeft: `1.5px solid ${P.line}`, background: hv ? P.soft : 'transparent', boxShadow: hv ? `inset 0 0 0 2px ${P.ink}` : 'none', transform: `translateY(${(1 - o) * 14}px)` }), opacity: o }}>
            <div style={abs(28, 26, 200, 26, { fontSize: 20, fontWeight: 500, textDecoration: hv ? 'underline' : 'none' })}>{id}</div>
            <div style={abs(200, 30, 140, 20, { fontSize: 13, color: P.ink3, textAlign: 'right' })}>Activation overdue</div>
            <div style={abs(28, 66, 200, 20, { fontSize: 14, display: 'flex', alignItems: 'center', gap: 8 })}><i style={{ width: 8, height: 8, borderRadius: 4, background: '#F4B400' }} />Pending Activation</div>
            <div style={abs(268, 60, 72, 28, { background: P.redT, color: P.red, borderRadius: 4, display: 'grid', placeItems: 'center', fontSize: 14 })}>{d} days</div>
            <div style={abs(28, 112, 300, 40, { fontSize: 14, color: P.ink3 })}>VPN:<div style={{ color: P.ink }}>{vpn}</div></div>
            <div style={abs(28, 170, 300, 40, { fontSize: 14, color: P.ink3 })}>VPN Address:<div style={{ color: P.ink }}>{addr}</div></div>
            <div style={abs(28, 250, 304, 1, { background: P.line })} />
            <Pill x={28} y={270} w={104} label="Activate" press={hv ? press : 0} />
          </div>
        )
      })}
      <div style={abs(40, 640, 600, 40, { fontSize: 34, fontWeight: 700, letterSpacing: '-0.02em', opacity: p(0.4) })}>Bandwidth Utilization</div>
      <div style={abs(40, 708, 1440, 200, { border: `1.5px solid ${P.line}`, opacity: p(0.5) })}>
        {['C0001320', 'C0004472', 'C0004519'].map((c, i) => <div key={c} style={abs(360 + i * 360, 0, 360, 200, { borderLeft: `1.5px solid ${P.line}`, padding: 24 })}><span style={{ color: P.red, fontSize: 24, fontWeight: 600 }}>↑ {[86, 82, 91][i]}%</span><div style={{ fontSize: 18, marginTop: 6 }}>{c}</div></div>)}
      </div>
    </div>
  )
}

/* ---------- circuits page ---------- */
export const CIRC = { start: { x: 1400, y: 256 }, bwTab: { x: 480, y: 312 } }
const LIST: [string, 'Pending' | 'Active'][] = [['C0008580', 'Pending'], ['C0001320', 'Active'], ['C0008621', 'Pending'], ['C0002974', 'Active'], ['C0001244', 'Active'], ['C0001093', 'Active'], ['C0003871', 'Active'], ['C0002937', 'Active']]
export function Circuits({ t, id, active = false, tab = 'Overview', banner = '', bannerAt = 0, bw = 0, newOrder = false, press = 0 }: { t: number; id: string; active?: boolean; tab?: string; banner?: string; bannerAt?: number; bw?: number; newOrder?: boolean; press?: number }) {
  const p = (a: number) => easeOut(seg(t, a, a + 0.45))
  const pending = id === 'C0008580' && !active
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {banner && <div style={abs(40, 154, 1440, 42, { background: P.green, color: '#fff', display: 'flex', alignItems: 'center', gap: 12, padding: '0 18px', fontSize: 15, fontWeight: 500, zIndex: 3, opacity: easeOut(seg(t, bannerAt, bannerAt + 0.4)), transform: `translateY(${(1 - easeOut(seg(t, bannerAt, bannerAt + 0.4))) * -10}px)` })}>✓ <span>{banner}</span></div>}
      <div style={abs(40, 206, 400, 40, { fontSize: 30, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 22, opacity: p(0) })}><span style={{ fontSize: 22, fontWeight: 400 }}>←</span>Circuits</div>
      <div style={abs(40, 258, 250, 40, { border: `1px solid ${P.line2}`, display: 'flex', alignItems: 'center', padding: '0 12px', fontSize: 14, color: P.ink3, opacity: p(0.05) })}>Type here</div>
      <div style={abs(40, 310, 250, 46 * LIST.length, { border: `1px solid ${P.line}`, opacity: p(0.1) })}>
        {LIST.map(([c, st], i) => { const sel = c === id, s2 = c === 'C0008580' && active ? 'Active' : st; return (
          <div key={c} style={abs(0, i * 46, 248, 46, { borderBottom: `1px solid ${P.line}`, borderLeft: `3px solid ${sel ? P.red : 'transparent'}`, background: sel ? '#F1F1EE' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 14px', fontSize: 14.5 })}><b style={{ fontWeight: 600 }}>{c}</b><span style={{ fontSize: 13, color: s2 === 'Active' ? P.green : P.amber }}>• {s2}</span></div>) })}
      </div>
      <div style={{ ...abs(320, 236, 1160, 600), opacity: p(0.12), transform: `translateX(${(1 - p(0.12)) * 30}px)` }}>
        <div style={abs(0, 10, 700, 30, { fontSize: 21, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 10 })}>Circuit {id}<span style={{ fontSize: 14, fontWeight: 400, color: pending ? P.amber : P.green }}>• {pending ? 'Activation Pending' : 'Active'}</span></div>
        <div style={abs(790, 12, 200, 24, { fontSize: 15, color: P.ink2 })}>↗ View details in DNM</div>
        {(pending || id !== 'C0008580') && <Pill x={1000} y={0} w={160} label={pending ? 'Start activation' : 'Modify bandwidth'} press={press} />}
        {['Overview', 'Bandwidth utilization', 'Orders', 'Reports'].map((n, i) => <span key={n} style={abs([0, 100, 270, 350][i], 66, 180, 24, { fontSize: 14.5, color: n === tab ? P.ink : '#666', fontWeight: n === tab ? 500 : 400 })}>{n}</span>)}
        <span style={abs([0, 100, 270, 350][['Overview', 'Bandwidth utilization', 'Orders', 'Reports'].indexOf(tab)], 92, tab.length * 7.4, 4, { background: P.red })} />
        {tab === 'Overview' && <Facts id={id} pending={pending} />}
        {tab === 'Bandwidth utilization' && <Util p={bw} />}
        {tab === 'Orders' && <Orders fresh={newOrder} t={t - bannerAt} />}
      </div>
    </div>
  )
}
function Facts({ id, pending }: { id: string; pending: boolean }) {
  const F: [string, ReactNode][] = [['Activation Status', pending ? <><span style={{ color: P.red }}>●</span> Pending | Overdue by 5 Days</> : <span style={{ color: P.green }}>● Active</span>], ['PVC', '5820282'], ['VPN Address', '12 Harbour Way, Riverton'], ['Circuit type', 'Public IP / Internet'], ['VPN', 'RIVERTON-NORTH-01'], ['Port speed', '10 Mbps'], ['Service ID', '53327416'], ['VRF Name', 'V1042:Riverton Ltd'], ['EF real-time CAR', '64 kbps']]
  return <>{F.map(([k, v], i) => <div key={k} style={abs(70 + (i % 3) * 330, 140 + Math.floor(i / 3) * 76, 300, 60, { fontSize: 14.5 })}><b style={{ fontWeight: 600 }}>{k}</b><div style={{ color: P.ink2, marginTop: 4 }}>{id && v}</div></div>)}</>
}
function wave(seed: number, n: number, base: number, amp: number) { return Array.from({ length: n }, (_, i) => base + amp * Math.sin(i / 2.1 + seed) + amp * 0.6 * Math.sin(i * 1.7 + seed * 3)) }
function Util({ p }: { p: number }) {
  const n = 31, W = 860, H = 300, x0 = 230, y0 = 160
  const a = wave(1, n, 0.62, 0.22), b = wave(4, n, 0.2, 0.08)
  const path = (arr: number[]) => arr.map((v, i) => `${i ? 'L' : 'M'}${x0 + (i * W) / (n - 1)} ${y0 + H - v * H}`).join(' ')
  return <>
    <div style={abs(0, 130, 200, 400, { borderRight: `1px solid ${P.line}`, fontSize: 14 })}>{[['C0001320', ''], ['Port speed', '10 Mbps'], ['Current speed', '8.6 Mbps'], ['EF real-time CAR', '64 kbps']].map(([k, v], i) => <div key={k} style={{ marginBottom: 22, fontWeight: i ? 400 : 700, fontSize: i ? 14 : 20 }}><b style={{ fontWeight: 600 }}>{i ? k : k}</b>{v && <div style={{ color: P.ink2 }}>{v}</div>}</div>)}</div>
    <div style={abs(230, 128, 400, 26, { fontSize: 18, fontWeight: 700 })}>Bandwidth Utilization</div>
    <svg style={abs(0, 0, 1160, 600)} viewBox="0 0 1160 600">
      {[0, 0.25, 0.5, 0.75, 1].map(f => <line key={f} x1={x0} x2={x0 + W} y1={y0 + H - f * H} y2={y0 + H - f * H} stroke="#ececea" />)}
      <path d={path(a)} fill="none" stroke={P.ingress} strokeWidth="3" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} />
      <path d={path(b)} fill="none" stroke={P.egress} strokeWidth="3" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} />
      <line x1={x0} x2={x0 + W} y1={y0 + H - 0.85 * H} y2={y0 + H - 0.85 * H} stroke={P.red} strokeDasharray="6 6" opacity={p} />
      <text x={x0 + W - 4} y={y0 + H - 0.85 * H - 8} textAnchor="end" fontSize="13" fill={P.red} opacity={p}>85% of port speed</text>
    </svg>
    <div style={abs(230, 480, 600, 20, { fontSize: 13.5, display: 'flex', gap: 20, color: P.ink2 })}><span><i style={{ display: 'inline-block', width: 9, height: 9, borderRadius: 5, background: P.ingress, marginRight: 6 }} />Ingress speed</span><span><i style={{ display: 'inline-block', width: 9, height: 9, borderRadius: 5, background: P.egress, marginRight: 6 }} />Egress speed</span></div>
  </>
}
function Orders({ fresh, t }: { fresh: boolean; t: number }) {
  const rows = [...(fresh ? [['3267418', 'SI-14612467', 'Completed', '20 Mbps', true]] : []), ['3265935', 'SI-14612467', 'Completed', '10 Mbps', false], ['3265923', 'SI-14612511', 'Failed', '10 Mbps', false], ['3265811', 'SI-14612530', 'Completed', '50 Mbps', false]] as [string, string, string, string, boolean][]
  return <div style={abs(0, 130, 1160, 300, { fontSize: 14 })}>
    <div style={{ display: 'grid', gridTemplateColumns: '160px 200px 160px 160px 1fr', fontWeight: 600, borderBottom: `1.5px solid ${P.ink}`, padding: '10px 0' }}><span>Order number</span><span>Service instance ID</span><span>Status</span><span>Port speed</span><span>Type</span></div>
    {rows.map(([n, s, st, sp, nw]) => <div key={n} style={{ display: 'grid', gridTemplateColumns: '160px 200px 160px 160px 1fr', padding: '13px 0', borderBottom: `1px solid ${P.line}`, background: nw ? `rgba(0,161,58,${0.14 * (1 - seg(t, 2.5, 4))})` : 'transparent' }}><b>{n}</b><span>{s}</span><span style={{ color: st === 'Failed' ? P.red : P.green }}>● {st}</span><span>{sp}</span><span>Bandwidth change</span></div>)}
  </div>
}

/* ---------- activation wizard ---------- */
export type WizState = { panel: 'config' | 'checks' | 'confirm'; checked: boolean; passed: number; run: number; pct: number; fail: boolean; yes: boolean; done: boolean; press?: string }
const CHECKS = [
  ['Check EVC status', 'The virtual circuit answers: 5 of 5 test packets came back.', 1],
  ['Check EVC statistics', 'Traffic counters are moving in both directions.', 1],
  ['Check subscriber status', 'Port up at 100 Mbps, full duplex.', 1],
  ['Check interface', 'The provider edge interface is up and passing packets.', 2],
  ['Check connectivity', 'The site reaches the provider network: 5 of 5 replies.', 2],
  ['Check routing', 'Routes are exchanged and the session is established.', 2],
] as const
export const WIZ = { checkbox: { x: 451, y: 681 }, run: { x: 1275, y: 680 }, retest: { x: 462, y: 620 }, yes: { x: 438, y: 470 }, confirm: { x: 500, y: 530 }, done: { x: 490, y: 690 } }
export function Wizard({ s, o }: { s: WizState; o: number }) {
  const group = s.panel === 'config' ? 0 : s.panel === 'confirm' ? 3 : CHECKS[Math.min(s.run, 5)][2]
  const nodeState = (i: number) => (s.done || s.panel === 'confirm' ? 'done' : s.fail && i === 2 ? 'err' : i < group ? 'done' : i === group ? 'now' : 'idle')
  const ringOf = (i: number): 'done' | 'run' | 'err' | 'now' | 'idle' => (i < s.passed ? 'done' : i === s.run && s.fail ? 'err' : i === s.run ? 'run' : 'idle')
  const NODES = [['Router', 'Customer edge'], ['NID', 'NID-1200'], ['PE', 'PE-MX960'], ['Provider network', 'Core']]
  const groupRows: [string, number[]][] = [['Configure router', []], ['Network interface device', [0, 1, 2]], ['Provider edge', [3, 4, 5]], ['Confirm activation', []]]
  let y = 252
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: o }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(17,18,20,.45)' }} />
      <div style={abs(110, 60, 1300, 760, { background: P.bg, boxShadow: '0 30px 80px -20px rgba(0,0,0,.45)', transform: `scale(${0.97 + 0.03 * o})`, fontFamily: font })}>
        <div style={abs(32, 26, 700, 30, { fontSize: 24, fontWeight: 700 })}>Activate circuit C0008580</div>
        <div style={abs(1200, 28, 70, 24, { fontSize: 18, color: P.ink2, display: 'flex', gap: 22 })}><span>⤡</span><span>✕</span></div>
        {NODES.map(([n, sub], i) => { const st = nodeState(i); return (
          <div key={n}>
            {i > 0 && <div style={abs(32 + i * 230 - 34, 101, 34, 2, { background: nodeState(i - 1) === 'done' ? P.green : P.line2 })} />}
            <div style={abs(32 + i * 230, 76, 196, 52, { border: `1.5px solid ${st === 'done' ? P.green : st === 'err' ? P.red : st === 'now' ? P.ink : P.line2}`, display: 'flex', alignItems: 'center', padding: '0 14px', gap: 10 })}><span style={{ width: 18, height: 12, border: `1.6px solid ${P.ink2}`, borderRadius: 2 }} /><span style={{ fontWeight: 600, fontSize: 14 }}>{n}<span style={{ display: 'block', fontWeight: 400, fontSize: 11.5, color: P.ink3 }}>{sub}</span></span></div>
          </div>) })}
        <div style={abs(1140, 96, 140, 20, { fontSize: 13, textDecoration: 'underline', color: P.ink2 })}>Network settings</div>
        <div style={abs(0, 150, 1300, 1, { background: P.line })} />
        <div style={abs(270, 151, 1, 609, { background: P.line })} />
        <div style={abs(32, 172, 200, 18, { fontSize: 12.5, color: P.ink3 })}>Activation steps</div>
        {groupRows.map(([g, subs], gi) => {
          const gs = s.done || gi < group || (gi === 0 && s.panel !== 'config') ? 'done' : s.fail && gi === 2 ? 'err' : gi === group ? 'now' : 'idle'
          const gy = y - 60; y += 34
          const row = <div key={g}><Ring state={gs as never} x={32} y={gy} /><div style={abs(62, gy + 1, 200, 20, { fontSize: 13.5, fontWeight: 600 })}>{g}</div>
            {subs.map(si => { const sy = y - 60; y += 30; return <div key={si}><Ring state={ringOf(si)} x={58} y={sy} size={18} /><div style={abs(86, sy, 180, 20, { fontSize: 13, color: P.ink2 })}>{CHECKS[si][0]}</div></div> })}</div>
          return row
        })}
        <div style={abs(300, 170, 960, 580)}>
          {s.panel === 'config' && <>
            <div style={abs(0, 0, 500, 26, { fontSize: 19, fontWeight: 700 })}>Configure router</div>
            <div style={abs(0, 30, 800, 20, { fontSize: 13.5, color: P.ink3 })}>Use these details to configure your router, then the tests start on their own.</div>
            {[['Static routes', [['Location', 'Riverton'], ['Routing protocol', 'Static'], ['CE IP address', '204.148.171.214/30'], ['Interface ID', 'ge-0/0/8']]], ['Customer edge settings', [['Layer 2 encapsulation', 'Ethernet'], ['VLAN', '502'], ['Server level', '-'], ['Address / prefix', '-']]], ['Layer 1/2', [['Connector', 'RJ45'], ['Handoff', 'GigE'], ['Auto negotiation', 'On'], ['VLAN set to', '-']]]].map(([h, rows], i) => (
              <div key={h as string} style={abs(0, 72 + i * 110, 960, 100, { borderTop: `1.5px solid ${P.ink}`, paddingTop: 10 })}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600, fontSize: 14 }}>{h as string}<span style={{ fontWeight: 400, fontSize: 13, textDecoration: 'underline', color: P.ink2 }}>Copy</span></div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 18, marginTop: 10, fontSize: 13 }}>{(rows as string[][]).map(([k, v]) => <div key={k}><div style={{ color: P.ink3, fontSize: 12 }}>{k}</div>{v}</div>)}</div>
              </div>))}
            <div style={abs(32, 442, 18, 18, { border: `1.5px solid ${P.ink}`, borderRadius: 3, background: s.checked ? P.ink : P.bg, color: '#fff', fontSize: 12, display: 'grid', placeItems: 'center' })}>{s.checked ? '✓' : ''}</div>
            <div style={abs(60, 442, 400, 20, { fontSize: 14 })}>I’ve finished the router configuration</div>
            <div style={{ opacity: s.checked ? 1 : 0.4 }}><Pill x={930 - 140} y={430} w={150} label="Run tests" press={s.press === 'run' ? 1 : 0} /></div>
          </>}
          {s.panel === 'checks' && <>
            <div style={abs(0, 0, 600, 26, { fontSize: 19, fontWeight: 700 })}>{group === 1 ? 'Network interface device' : 'Provider edge'}</div>
            <div style={abs(0, 30, 800, 20, { fontSize: 13.5, color: P.ink3 })}>The checks run on their own. You can minimise this window and keep working.</div>
            {CHECKS.map((c, i) => ({ c, i })).filter(x => x.c[2] === group).map(({ c, i }, k) => {
              const done = i < s.passed, now = i === s.run, err = now && s.fail
              return (
                <div key={c[0]} style={abs(0, 70 + k * 112, 960, 100, { border: `1px solid ${err ? P.red : P.line}`, background: err ? '#FFFAFA' : P.bg, opacity: done || now ? 1 : 0.5, padding: '16px 18px' })}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><span style={{ position: 'relative', width: 20, height: 20 }}><Ring state={done ? 'done' : err ? 'err' : now ? 'run' : 'idle'} x={0} y={0} /></span><b style={{ flex: 1, fontSize: 15 }}>{c[0]}</b><span style={{ fontSize: 13, color: P.ink3 }}>{done ? 'Passed' : err ? 'Failed' : now ? 'Running' : 'Waiting'}</span></div>
                  {now && !err && <div style={{ height: 4, background: P.line, marginTop: 14 }}><div style={{ height: 4, width: `${s.pct * 100}%`, background: P.green }} /></div>}
                  {done && <div style={{ fontSize: 14, marginTop: 12, color: P.ink2 }}>{c[1]}</div>}
                  {err && <><div style={{ fontSize: 14, marginTop: 10, color: P.ink2 }}>Routing check failed: the session timed out before routes were exchanged.</div>
                    <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>{['Retest', 'Live chat', 'Help and documentation'].map((b, j) => <span key={b} style={{ height: 30, padding: '0 14px', borderRadius: 15, border: `1.5px solid ${P.ink}`, background: j ? P.bg : P.black, color: j ? P.ink : '#fff', display: 'grid', placeItems: 'center', fontSize: 13, fontWeight: 600, transform: j === 0 && s.press === 'retest' ? 'scale(.95)' : 'none' }}>{b}</span>)}</div></>}
                </div>)
            })}
          </>}
          {s.panel === 'confirm' && <>
            <div style={abs(0, 0, 600, 26, { fontSize: 19, fontWeight: 700 })}>Confirm activation</div>
            <div style={abs(0, 30, 800, 20, { fontSize: 13.5, color: P.ink3 })}>Network testing passed.</div>
            <div style={abs(0, 70, 960, 130, { border: `1px solid ${P.line}`, padding: 18, fontSize: 14 })}><b style={{ fontSize: 15 }}>All network tests passed for C0008580.</b><div style={{ marginTop: 8, color: P.ink2 }}>Check that your router passes traffic, then confirm the activation.</div></div>
            <div style={abs(20, 232, 300, 20, { display: 'flex', gap: 28, fontSize: 14, alignItems: 'center' })}>{['Yes, confirm', 'No'].map((l, i) => <span key={l} style={{ display: 'flex', gap: 8, alignItems: 'center' }}><span style={{ width: 16, height: 16, borderRadius: 8, border: `1.5px solid ${P.ink}`, display: 'grid', placeItems: 'center' }}>{i === 0 && s.yes && <span style={{ width: 8, height: 8, borderRadius: 4, background: P.ink }} />}</span>{l}</span>)}</div>
            {!s.done && <div style={{ opacity: s.yes ? 1 : 0.4 }}><Pill x={0} y={280} w={180} label="Confirm activation" press={s.press === 'confirm' ? 1 : 0} /></div>}
            {s.done && <>
              <div style={abs(0, 280, 960, 80, { border: `1px solid ${P.green}`, borderLeft: `6px solid ${P.green}`, padding: '16px 18px', fontSize: 14 })}><b>✓ Circuit C0008580 activated.</b><div style={{ color: P.ink2, marginTop: 4 }}>Thanks for confirming. This circuit is ready to use.</div></div>
              <Pill x={0} y={440} w={160} label="Ok, I’m done" press={s.press === 'done' ? 1 : 0} />
            </>}
          </>}
        </div>
      </div>
    </div>
  )
}

/* ---------- modify bandwidth ---------- */
export const BW = { port: { x: 1120, y: 431 }, car: { x: 1370, y: 431 }, submit: { x: 1085, y: 780 }, accept: { x: 550, y: 548 } }
function Gauge({ v, max, label, now }: { v: number; max: number; label: string; now: string }) {
  const f = clamp(v / max), a = Math.PI * (1 - f), cx = 115, cy = 120, r = 90
  return <svg width="230" height="170" viewBox="0 0 230 170">
    <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} stroke="#eee" strokeWidth="18" fill="none" />
    <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r * Math.cos(a)} ${cy - r * Math.sin(a)}`} stroke={P.gauge} strokeWidth="18" fill="none" />
    <line x1={cx} y1={cy} x2={cx + (r - 24) * Math.cos(a)} y2={cy - (r - 24) * Math.sin(a)} stroke={P.red} strokeWidth="3" /><circle cx={cx} cy={cy} r="5" fill={P.red} />
    <text x="10" y="160" fontSize="12" fill={P.ink3}>{now}</text><text x="220" y="160" fontSize="14" fontWeight="700" textAnchor="end" fill={P.ink}>{label}</text>
  </svg>
}
export function Drawer({ o, port, car, press }: { o: number; port: number; car: number; press?: string }) {
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: Math.min(1, o * 1.6), fontFamily: font }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(17,18,20,.4)' }} />
      <div style={abs(980, 0, 540, FH, { background: P.bg, transform: `translateX(${(1 - o) * 80}px)`, boxShadow: '-30px 0 60px -30px rgba(0,0,0,.4)' })}>
        <div style={abs(30, 34, 400, 30, { fontSize: 24, fontWeight: 700 })}>Modify bandwidth</div>
        <div style={abs(30, 76, 480, 20, { fontSize: 13.5, color: P.ink3 })}>Circuit C0001320 · using 8.6 of 10 Mbps</div>
        <div style={abs(30, 116, 480, 18, { fontSize: 15, fontWeight: 600 })}>Circuit settings</div>
        <div style={abs(30, 146, 480, 200, { border: `1px solid ${P.line}`, display: 'grid', gridTemplateColumns: '1fr 1fr' })}>
          <div style={{ padding: 6, borderRight: `1px solid ${P.line}` }}><div style={{ fontSize: 13, color: P.ink3, padding: '4px 8px' }}>Port speed</div><Gauge v={port} max={50} label={`${Math.round(port)} Mbps`} now="Now 10 Mbps" /></div>
          <div style={{ padding: 6 }}><div style={{ fontSize: 13, color: P.ink3, padding: '4px 8px' }}>EF real-time CAR</div><Gauge v={car} max={512} label={`${Math.round(car)} kbps`} now="Now 64 kbps" /></div>
        </div>
        <div style={abs(30, 384, 220, 18, { fontSize: 14 })}>Port speed</div>
        <div style={abs(30, 410, 220, 42, { border: `1px solid ${press === 'port' ? P.ink : P.line2}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 12px', fontSize: 15 })}>{Math.round(port)} Mbps<span>⌄</span></div>
        <div style={abs(280, 384, 220, 18, { fontSize: 14 })}>EF real-time CAR</div>
        <div style={abs(280, 410, 220, 42, { border: `1px solid ${press === 'car' ? P.ink : P.line2}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 12px', fontSize: 15 })}>{Math.round(car)} kbps<span>⌄</span></div>
        <div style={abs(30, 486, 400, 24, { fontSize: 14, display: 'flex', alignItems: 'center', gap: 10 })}><span style={{ width: 38, height: 22, borderRadius: 11, background: P.line2, position: 'relative' }}><span style={{ position: 'absolute', left: 3, top: 3, width: 16, height: 16, borderRadius: 8, background: '#fff' }} /></span>Schedule the change for later</div>
        <Pill x={30} y={760} w={150} label="Submit order" press={press === 'submit' ? 1 : 0} />
        <Pill x={196} y={760} w={110} label="Cancel" dark={false} />
      </div>
    </div>
  )
}
export function ConfirmOrder({ o, press }: { o: number; press?: string }) {
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: o, fontFamily: font }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(17,18,20,.45)' }} />
      <div style={abs(460, 230, 600, 360, { background: P.bg, padding: 30, transform: `scale(${0.96 + 0.04 * o})`, boxShadow: '0 30px 80px -20px rgba(0,0,0,.45)' })}>
        <div style={{ fontSize: 22, fontWeight: 700 }}>Confirm order</div>
        <div style={{ marginTop: 16, border: `1px solid ${P.line}`, padding: '12px 14px', fontSize: 14, lineHeight: 1.8 }}><div>Circuit <b>C0001320</b></div><div>Port speed 10 Mbps → <b>20 Mbps</b></div><div>EF real-time CAR 64 kbps → <b>128 kbps</b></div></div>
        <div style={{ marginTop: 14, fontSize: 13, color: P.ink2, lineHeight: 1.5 }}>Your monthly charges may change in line with your contract. One successful bandwidth change per site in 24 hours.</div>
      </div>
      <Pill x={490} y={528} w={120} label="Accept" press={press === 'accept' ? 1 : 0} />
      <Pill x={624} y={528} w={110} label="Cancel" dark={false} />
    </div>
  )
}

/* ---------- cursor ---------- */
export type Key = [number, number, number, boolean?]
export function Cursor({ t, keys }: { t: number; keys: Key[] }) {
  if (t < keys[0][0] || !keys.length) return null
  let i = keys.findIndex(k => k[0] > t); if (i === -1) i = keys.length
  const k1 = keys[Math.max(0, i - 1)], k2 = keys[Math.min(keys.length - 1, i)]
  const f = k1 === k2 ? 1 : easeInOut(clamp((t - k1[0]) / Math.max(0.01, (k2[0] - k1[0]) * 0.8)))
  const x = lerp(k1[1], k2[1], f), y = lerp(k1[2], k2[2], f)
  const click = keys.filter(k => k[3] && t >= k[0] && t < k[0] + 0.5).pop()
  const cp = click ? seg(t, click[0], click[0] + 0.5) : 0
  return <>
    {click && <div style={abs(click[1] - 22, click[2] - 22, 44, 44, { borderRadius: '50%', border: '2px solid rgba(213,43,30,.7)', transform: `scale(${0.4 + cp})`, opacity: 1 - cp, zIndex: 30 })} />}
    <svg viewBox="0 0 24 24" style={abs(x - 4, y - 2, 34, 34, { zIndex: 31, filter: 'drop-shadow(0 3px 6px rgba(0,0,0,.35))' })}><path d="M5 3l14 8-6 1.5L10 19z" fill="#fff" stroke="#111" strokeWidth="1.3" strokeLinejoin="round" /></svg>
  </>
}
export const pressed = (t: number, at: number) => (t >= at && t < at + 0.25 ? 1 : 0)
