import { Box, Txt, Ico, Stage, Float, W, H, one, center, fade, fin, clk, type Cam, type Cur, type Look } from './kit'

/* ───────────── Network manager, as the prototype plays it (18 s):
   the portal with What's New, the interactive tour to the dashboard, a pending circuit activated step by step, then the green banner ───────────── */
export const DNM_LOOP = 18
const L: Look = { mesh: 'dnetworx', a: '#D52B1E', tint: '#FCE8E6', dark: '#2C3234', ui: '#fff' }
const K = { ink: '#111', ink2: '#3B3B3B', mu: '#6E6E6E', faint: '#9A9A9A', ln: '#DDDDDD', red: '#D52B1E', redS: '#FCE8E6', amb: '#E8890C', ok: '#00A13A', okS: '#E5F5EA' }
const ln = (c = K.ln) => `1.5px solid ${c}`
const PHOTO = `${import.meta.env.BASE_URL}prototypes/network-manager/wn-photo.webp`

const NAV = ['Billing', 'Service', 'Orders', 'Repairs', 'Product Tools', 'Secure Messaging']
const NAVX = [383, 460, 547, 628, 715, 852]
const TABS = ['Dashboard', 'Network Products', 'DNM Orders', 'Reports', 'Help & Support']
const TABX = [310, 425, 590, 722, 812]
const CHECKS = ['Check EVC Status', 'Check EVC Statistics', 'Check Subscriber Status', 'Check Interface', 'Check Connectivity', 'Check Routing']
const CARDS: [string, string, string, number][] = [['C0008580', '14 Harbour Way, Riverton 40123', '5 days', 310], ['C0008621', '40 Mill Lane, Riverton 40127', '5 days', 693], ['C0002380', '14 Harbour Way, Riverton 40123', '5 days', 1076]]

export function LoopDnm({ t }: { t: number }) {
  const home = t < 8.0                                  // portal: What's New, then the tour
  const tour1 = t >= 3.6 && t < 5.4, tour2 = t >= 5.4 && t < 8.0
  const wn = fade(t, 0, 0.1) * (1 - fade(t, 3.3, 3.6))  // What's New window
  const dim = home ? 0.5 : 0
  const menu = tour2
  const act = t >= 10.6 && t < 15.5                      // activation window
  const actO = fin(t, 10.6, 0.4) * (1 - fade(t, 15.4, 15.8))
  const phase = t < 12.0 ? 0 : t < 14.4 ? 1 : 2          // configure, checks, confirm
  const done = Math.min(CHECKS.length, Math.max(0, Math.floor((t - 12.1) / 0.38)))
  const checked = t >= 11.4
  const running = t >= 12.1 && t < 14.4
  const active = t >= 15.5
  const banner = fin(t, 15.7, 0.4)
  const clicks = [3.0, 5.0, 7.5, 10.4, 11.4, 11.9, 15.0]
  const cam: Cam[] = [{ t: 0, s: 1, x: 750, y: 380 }, { t: 0.8, s: 1.15, x: 750, y: 340 }, { t: 3.6, s: 1.15, x: 750, y: 340 }, { t: 4.4, s: 1.06, x: 760, y: 300 }, { t: 7.9, s: 1.06, x: 760, y: 300 }, { t: 8.7, s: 1.08, x: 700, y: 390 }, { t: 10.5, s: 1.08, x: 700, y: 390 }, { t: 11.2, s: 1.12, x: 750, y: 390 }, { t: 15.4, s: 1.12, x: 750, y: 390 }, { t: 16.2, s: 1, x: 750, y: 380 }, { t: 18, s: 1, x: 750, y: 380 }]
  const cur: Cur[] = [[0, 1000, 620], [0.6, 1000, 620], [2.6, 730, 573], [3.1, 730, 573], [4.4, 880, 268], [4.9, 880, 268], [6.2, 1100, 172], [7.4, 1100, 172], [8.6, 900, 380], [9.8, 381, 563], [10.5, 381, 563], [11.2, 420, 655], [11.5, 420, 655], [11.8, 745, 655], [14.6, 480, 487], [15.0, 480, 487], [16.2, 900, 420]]
  const caps: [number, string][] = [[0, 'A portal, and what’s new'], [3.6, 'A tour straight to the dashboard'], [8.0, 'Every circuit, at a glance'], [10.6, 'Activate it, one check at a time'], [15.5, 'Done, and the banner says so']]

  const Donut = ({ x, y, r, sw, parts }: { x: number; y: number; r: number; sw: number; parts: [number, string][] }) => {
    const C = 2 * Math.PI * r, tot = parts.reduce((a, p) => a + p[0], 0); let acc = 0
    return <svg width={r * 2 + sw} height={r * 2 + sw} style={{ position: 'absolute', left: x - r - sw / 2, top: y - r - sw / 2 }}>
      {parts.map(([n, c], i) => { const Lg = C * n / tot - 3; const off = -acc * C / tot; acc += n
        return <circle key={i} cx={r + sw / 2} cy={r + sw / 2} r={r} fill="none" stroke={c} strokeWidth={sw} strokeDasharray={`${Math.max(0, Lg)} ${C}`} strokeDashoffset={off} transform={`rotate(-90 ${r + sw / 2} ${r + sw / 2})`} /> })}
    </svg>
  }
  const Steps = () => {
    const rows: [string, boolean][] = [['Configure Router', false], ['Network Interface Device', false], ['Check EVC Status', true], ['Check EVC Statistics', true], ['Check Subscriber Status', true], ['Provider Edge', false], ['Check Interface', true], ['Check Connectivity', true], ['Check Routing', true], ['Confirm Activation', false]]
    const state = (i: number) => {
      if (phase === 0) return i === 0 ? 'now' : 'idle'
      if (phase === 2) return i === 9 ? 'now' : 'ok'
      const mapIdx = [0, -1, 0, 1, 2, -1, 3, 4, 5, -1]
      if (i === 0) return 'ok'
      if (i === 1) return done >= 1 ? 'ok' : 'now'
      if (i === 5) return done >= 4 ? 'ok' : done >= 3 ? 'now' : 'idle'
      if (i === 9) return 'idle'
      const k = mapIdx[i]; return done > k ? 'ok' : done === k && running ? 'now' : 'idle'
    }
    return <>{rows.map(([n, sub], i) => { const s = state(i)
      return <Box key={n} x={150 + (sub ? 26 : 0)} y={236 + i * 40} w={230} h={30} s={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: sub ? 15 : 16.5, fontWeight: sub ? 400 : 600, color: s === 'idle' ? K.ink2 : K.ink }}>
        <span style={{ width: 22, height: 22, borderRadius: 11, border: `1.8px solid ${s === 'ok' ? K.ok : s === 'now' ? K.ink : '#BBB'}`, background: s === 'ok' ? K.ok : '#fff', ...center, flex: 'none' }}>{s === 'ok' && <Ico n="check" s={13} c="#fff" w={2.8} />}</span>{n}</Box> })}</>
  }
  const accent = <>
    <Float x={1240} y={760} w={440} h={110} s={{ padding: '0 24px', display: 'flex', alignItems: 'center', gap: 16 }}>
      <span style={{ width: 48, height: 48, borderRadius: 24, background: K.okS, ...center }}><Ico n="bolt" s={24} c={K.ok} /></span>
      <span style={{ lineHeight: '28px' }}><span style={{ display: 'block', fontSize: 22, fontWeight: 600 }}>Circuit C0008580 is active</span><span style={{ fontSize: 17, color: K.mu }}>Activated, one check at a time</span></span>
    </Float>
  </>

  return <Stage look={L} t={t} cam={cam} cur={cur} clicks={clicks} caps={caps} accent={accent}>
    <Box x={0} y={0} w={W} h={H} s={{ background: '#fff', color: K.ink }} />
    {/* portal header */}
    <Box x={0} y={0} w={W} h={26} s={{ background: '#000', color: '#bbb', fontSize: 12.5, padding: '0 40px', display: 'flex', alignItems: 'center', gap: 22 }}><span>Wireless</span><b style={{ color: '#fff', fontWeight: 500 }}>Wired</b><span style={{ flex: 1 }} /><span>Support</span><span>Stores</span><span>Great Britain - EN</span></Box>
    <Box x={0} y={26} w={W} h={70} s={{ background: '#000' }} />
    <Box x={40} y={43} w={36} h={36} s={{ borderRadius: 18, background: '#7a7a7a' }} />
    <Txt x={88} y={46} w={120} h={30} size={21} weight={700} color="#fff">Vertex</Txt>
    {menu && <Box x={NAVX[4] - 14} y={38} w={140} h={46} s={{ background: '#222', borderRadius: 8 }} />}
    {NAV.map((q, i) => <Txt key={q} x={NAVX[i]} y={48} w={170} h={26} size={17} weight={600} color="#fff">{q}</Txt>)}
    <Box x={1316} y={52} w={20} h={20} s={{ border: '1.6px dotted #fff', borderRadius: 4 }} />
    <Box x={1356} y={52} w={20} h={20} s={{ border: '1.6px solid #fff', borderRadius: 6 }}><span style={{ position: 'absolute', top: -5, right: -5, width: 8, height: 8, borderRadius: 4, background: K.red }} /></Box>
    <Box x={1396} y={52} w={20} h={20} s={{ border: '1.6px solid #fff', borderRadius: 10 }} />
    <Box x={1436} y={52} w={20} h={20} s={{ border: '1.6px solid #fff', borderRadius: 10 }} />

    {/* portal home */}
    <Box x={0} y={96} w={W} h={H - 96} s={{ opacity: home ? 1 : 0, visibility: home ? 'visible' : 'hidden', background: '#fff' }}>
      <Box x={40} y={40} w={1420} h={150} s={{ border: ln('#222') }}><Txt x={24} y={16} w={400} h={44} size={32} weight={700}>Welcome Tim!</Txt><Txt x={620} y={16} w={520} h={40} size={30} weight={700}>Vertex Enterprise Connect</Txt></Box>
      <Box x={40} y={228} w={350} h={440} s={{ background: '#000', color: '#fff' }}>
        <Txt x={20} y={26} w={300} h={50} size={42} weight={700} color="#bbb">Orders</Txt>
        {['Create new order', 'Change service', 'Move service', 'Disconnect service', 'Create service / change request', 'Manage requests', 'View order status', 'Dynamic Network Manager orders'].map((q, i) => <Txt key={q} x={20} y={166 + i * 29} w={320} h={24} size={14.5} color="#ddd">{q}</Txt>)}
      </Box>
      <Box x={390} y={228} w={340} h={440} s={{ border: ln() }} /><Box x={730} y={228} w={340} h={440} s={{ border: ln() }} /><Box x={1070} y={228} w={390} h={440} s={{ border: ln() }} />
    </Box>
    {/* tour: mega menu */}
    <Box x={0} y={96} w={W} h={menu ? 380 : 0} s={{ background: '#000', color: '#fff', overflow: 'hidden', visibility: menu ? 'visible' : 'hidden' }}>
      <Txt x={28} y={26} w={300} h={20} size={13} color="#888">Product Tools</Txt>
      {['Network Management', 'Network Reporting', 'View All Product Tools', 'Request Access'].map((q, i) => <Txt key={q} x={28} y={62 + i * 42} w={380} h={26} size={17} weight={i === 0 ? 600 : 400} color={i === 0 ? '#fff' : '#ccc'}>{q}</Txt>)}
      <Txt x={460} y={26} w={300} h={20} size={13} color="#888">Network Management</Txt>
      {['Application Assurance - Internet', 'Application Assurance - PIP', 'Dynamic Network Manager', 'Hosted IVR Feature Manager', 'Manage Custom Notifications', 'Mobile Workforce Manager'].map((q, i) => <Txt key={q} x={460} y={62 + i * 42} w={440} h={26} size={17} weight={i === 2 ? 600 : 400} color={i === 2 ? '#fff' : '#ccc'}>{q}</Txt>)}
      <Txt x={945} y={26} w={300} h={20} size={13} color="#888">Dynamic Network Manager</Txt>
      <Box x={940} y={52} w={456} h={48} s={{ border: '2.5px solid #fff', borderRadius: 4, background: '#111', padding: '0 8px', display: 'flex', alignItems: 'center', fontSize: 17 }}>Dashboard</Box>
    </Box>
    {/* tour: coach cards */}
    {tour1 && <><Box x={NAVX[0] - 18} y={36} w={NAVX[5] - NAVX[0] + 176} h={50} s={{ border: '2.5px solid #fff', borderRadius: 8, boxShadow: '0 0 0 2000px rgba(0,0,0,.5)' }} />
      <Box x={420} y={114} w={540} h={192} s={{ background: '#fff', borderRadius: 4, boxShadow: '0 20px 50px -12px rgba(0,0,0,.5)', padding: '26px 34px' }}><div style={{ fontSize: 22, fontWeight: 700 }}>Navigation</div><div style={{ fontSize: 15, lineHeight: '22px', color: K.ink2, marginTop: 14, width: 460 }}>New dark theme navigation with additional menu item ‘Secure Messaging’. Access secure messaging now from any section in VEC.</div>
        <div style={{ position: 'absolute', left: 34, right: 34, bottom: 22, display: 'flex', justifyContent: 'space-between', fontSize: 15 }}><u>Skip</u><b>Next ›</b></div></Box></>}
    {tour2 && <Box x={880} y={228} w={540} h={192} s={{ background: '#fff', borderRadius: 4, boxShadow: '0 20px 50px -12px rgba(0,0,0,.5)', padding: '26px 34px', color: K.ink }}><div style={{ fontSize: 22, fontWeight: 700 }}>DNM dashboard</div><div style={{ fontSize: 15, lineHeight: '22px', color: K.ink2, marginTop: 14, width: 460 }}>All new network manager Dashboard in VEC to support dynamic network manager functions.</div>
        <div style={{ position: 'absolute', left: 34, right: 34, bottom: 22, display: 'flex', justifyContent: 'space-between', fontSize: 15 }}><u>Skip</u><span><u>Previous</u>&nbsp;&nbsp;&nbsp;&nbsp;<b>Next ›</b></span></div></Box>}
    <Box x={0} y={96} w={W} h={H - 96} s={{ background: `rgba(0,0,0,${dim * (tour1 ? 0 : 1)})`, pointerEvents: 'none' }} />
    {/* what's new */}
    <Box x={0} y={0} w={W} h={H} s={{ opacity: wn, visibility: wn > 0 ? 'visible' : 'hidden' }}>
      <Box x={0} y={96} w={W} h={H - 96} s={{ background: 'rgba(0,0,0,.5)' }} />
      <Box x={300} y={120} w={900} h={520} s={{ background: '#fff', boxShadow: '0 30px 70px -12px rgba(0,0,0,.5)', overflow: 'hidden' }}>
        <Box x={0} y={0} w={300} h={520} s={{ backgroundImage: `url(${PHOTO})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <Txt x={330} y={64} w={400} h={44} size={32} weight={700}>What’s New!</Txt>
        <Txt x={330} y={122} w={540} h={72} size={14.5} color={K.ink2} s={{ whiteSpace: 'normal' }}>Vertex Enterprise Connect (VEC) has been updated with some new exciting features. Read below to know more about them or take an interactive tour further to locate them.</Txt>
        <Txt x={330} y={206} w={300} h={24} size={14.5}>New Features:</Txt>
        {['New well-structured global navigation menu with a trendy dark theme', 'All new network manager Dashboard in VEC to support dynamic network manager functions', 'Redesigned Notification-Center with actionable alerts', 'Dedicated menu (shown as Bento icon) for all product tools and its functions'].map((q, i) => <Txt key={q} x={330} y={238 + i * 28 + (i > 1 ? 18 : 0)} w={540} h={24} size={14} weight={600} s={one}>• {q}</Txt>)}
        <Txt x={330} y={372} w={300} h={24} size={14} color={K.ink2}>☐ Do not show the message again</Txt>
        <Box x={330} y={430} w={215} h={46} s={{ borderRadius: 23, background: clk(t, [3.0]) ? '#333' : '#000', color: '#fff', fontSize: 15.5, fontWeight: 600, ...center }}>Start the interactive tour</Box>
        <Box x={565} y={430} w={172} h={46} s={{ borderRadius: 23, border: '1.5px solid #000', fontSize: 15.5, fontWeight: 600, ...center }}>Remind me later</Box>
      </Box>
    </Box>

    {/* dashboard */}
    <Box x={0} y={96} w={W} h={H - 96} s={{ opacity: home ? 0 : 1, visibility: home ? 'hidden' : 'visible', background: '#fff' }}>
      <Box x={0} y={0} w={W} h={50} s={{ borderBottom: ln('#E4E4E4') }} />
      <Txt x={40} y={12} w={280} h={26} size={18} weight={600}>Dynamic Network Manager</Txt>
      {TABS.map((q, i) => <Txt key={q} x={TABX[i]} y={13} w={170} h={24} size={15.5} weight={i === 0 ? 500 : 400} color={i === 0 ? K.ink : K.mu}>{q}</Txt>)}
      <Box x={TABX[0]} y={46} w={76} h={3} s={{ background: K.red }} />
      <Box x={40} y={80} w={W - 80} h={46} s={{ background: K.okS, border: ln('#B9E0C6'), borderRadius: 6, color: K.ok, fontSize: 16.5, fontWeight: 600, padding: '0 18px', display: 'flex', alignItems: 'center', gap: 10, opacity: banner, transform: `translateY(${(1 - banner) * -8}px)`, visibility: banner > 0 ? 'visible' : 'hidden' }}><Ico n="check" s={18} c={K.ok} w={2.6} />Circuit C0008580 is now active.</Box>
      <Txt x={40} y={banner > 0 ? 146 : 76} w={560} h={50} size={40} weight={700}>Service Activation</Txt>
      <Box x={1110} y={banner > 0 ? 150 : 80} w={180} h={44} s={{ borderBottom: ln('#888'), fontSize: 15.5, color: K.mu, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 8px' }}>Type here<Ico n="chevD" s={16} c={K.ink} /></Box>
      <Box x={1310} y={banner > 0 ? 148 : 78} w={150} h={46} s={{ border: '1.5px solid #111', borderRadius: 23, fontSize: 16.5, fontWeight: 600, ...center }}>View All</Box>
      <Box x={40} y={banner > 0 ? 218 : 150} w={1420} h={390} s={{ border: ln() }} />
      <Txt x={66} y={banner > 0 ? 242 : 174} w={240} h={36} size={25} weight={700}>Circuit Status</Txt>
      <Donut x={170} y={banner > 0 ? 366 : 298} r={54} sw={14} parts={[[7, K.ok], [3, K.amb], [4, '#2B2B2B']]} />
      <Txt x={110} y={banner > 0 ? 345 : 277} w={120} h={40} size={32} weight={700} s={{ textAlign: 'center' }}>14</Txt>
      <Txt x={110} y={banner > 0 ? 382 : 314} w={120} h={18} size={13} color={K.mu} s={{ textAlign: 'center' }}>Total</Txt>
      {([['7', 'Completed', K.ok], ['3', 'Pending', K.amb], ['4', 'Cancelled', '#2B2B2B']] as string[][]).map(([n, l, c], i) => <Box key={l} x={66 + i * 78} y={banner > 0 ? 454 : 386} w={74} h={50} s={{ borderLeft: `4px solid ${c}`, paddingLeft: 8 }}><div style={{ fontSize: 17, fontWeight: 700, lineHeight: '22px' }}>{n}</div><div style={{ fontSize: 12.5, color: K.mu }}>{l}</div></Box>)}
      {CARDS.map(([id, addr, d, x], i) => { const y0 = banner > 0 ? 218 : 150, now = i === 0 && active, hot = i === 0 && t >= 9.9 && !active
        return <div key={id}>
          <Box x={x - 8} y={y0} w={1.5} h={390} s={{ background: K.ln }} />
          <Txt x={x + 18} y={y0 + 24} w={200} h={30} size={22} weight={600}>{id}</Txt>
          <Txt x={x + 190} y={y0 + 30} w={170} h={22} size={13.5} color={K.mu} s={{ textAlign: 'right' }}>{now ? '' : 'Activation overdue'}</Txt>
          <Box x={x + 18} y={y0 + 70} w={210} h={26} s={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 15 }}><span style={{ width: 8, height: 8, borderRadius: 4, background: now ? K.ok : K.amb }} />{now ? 'Active' : 'Pending Activation'}</Box>
          {!now && <Box x={x + 276} y={y0 + 66} w={80} h={32} s={{ borderRadius: 4, background: K.redS, color: K.red, fontSize: 14.5, fontWeight: 500, ...center }}>{d}</Box>}
          <Txt x={x + 18} y={y0 + 126} w={200} h={20} size={13.5} color={K.mu}>VPN:</Txt><Txt x={x + 18} y={y0 + 150} w={340} h={24} size={15.5}>SPRINKLEDOODLES215</Txt>
          <Txt x={x + 18} y={y0 + 196} w={200} h={20} size={13.5} color={K.mu}>VPN Address:</Txt><Txt x={x + 18} y={y0 + 220} w={350} h={24} size={15.5} s={one}>{addr}</Txt>
          <Box x={x + 18} y={y0 + 252} w={340} h={1.5} s={{ background: K.ln }} />
          {!now && <Box x={x + 18} y={y0 + 296} w={106} h={42} s={{ borderRadius: 21, background: hot ? '#333' : '#000', color: '#fff', fontSize: 15.5, fontWeight: 600, ...center, transform: clk(t, [10.4]) && i === 0 ? 'scale(.96)' : 'none' }}>Activate</Box>}
        </div> })}
    </Box>

    {/* activation window */}
    <Box x={0} y={0} w={W} h={H} s={{ opacity: act ? actO : 0, visibility: act ? 'visible' : 'hidden' }}>
      <Box x={0} y={0} w={W} h={H} s={{ background: 'rgba(0,0,0,.45)' }} />
      <Box x={120} y={24} w={1260} h={712} s={{ background: '#fff', borderRadius: 6, boxShadow: '0 30px 80px -12px rgba(0,0,0,.55)', overflow: 'hidden' }}>
        <Txt x={30} y={22} w={700} h={40} size={27} weight={700}>Activate Circuit C0008580</Txt>
        <Box x={1196} y={28} w={26} h={26} s={{ ...center }}><Ico n="close" s={22} c={K.ink} /></Box>
        {([['Router', ''], ['NID', 'CISCO · CISCO_MX960'], ['PE', 'JUNIPER · JUNIPER_MX960'], ['Provider Network', '']] as string[][]).map(([a, b], i) => <Box key={a} x={[30, 232, 442, 666][i]} y={92} w={[150, 190, 205, 180][i]} h={56} s={{ border: i === 0 ? '2px solid #111' : ln('#999'), padding: '8px 12px', fontSize: 15.5, fontWeight: i === 0 || !b ? 600 : 600 }}>{a}<div style={{ fontSize: 11.5, fontWeight: 400, color: K.mu, marginTop: 2 }}>{b}</div></Box>)}
        <Txt x={1020} y={108} w={200} h={24} size={14.5} color={K.ink} s={{ textDecoration: 'underline', textAlign: 'right' }}>Network Settings</Txt>
        <Box x={0} y={170} w={1260} h={1.5} s={{ background: K.ln }} />
        <Box x={260} y={171} w={1.5} h={541} s={{ background: K.ln }} />
        <Txt x={30} y={186} w={200} h={22} size={13} color={K.mu}>Activation steps</Txt>
        <Box x={-120} y={-24} w={W} h={H}><Steps /></Box>
        {/* right pane */}
        {phase === 0 && <Box x={290} y={190} w={930} h={510}>
          <Txt x={0} y={0} w={500} h={34} size={22} weight={700}>Configure Router</Txt>
          <Txt x={0} y={38} w={800} h={22} size={14} color={K.mu}>Use below details to configure your router. Confirm once completed and tests will start running.</Txt>
          <Box x={0} y={82} w={930} h={1.5} s={{ background: '#222' }} />
          <Txt x={0} y={98} w={400} h={24} size={15.5} weight={700}>Configure Static Routers</Txt>
          {([['Location', 'Riverton'], ['Routing Protocol', 'STATIC'], ['CE IP Address', '204.148.171.214/30'], ['Interface ID', 'ge-0/0/8']] as string[][]).map(([a, b], i) => <div key={a}><Txt x={i * 230} y={140} w={220} h={18} size={12.5} color={K.mu}>{a}</Txt><Txt x={i * 230} y={162} w={220} h={22} size={15}>{b}</Txt></div>)}
          <Box x={0} y={228} w={930} h={1.5} s={{ background: '#222' }} />
          <Txt x={0} y={244} w={400} h={24} size={15.5} weight={700}>Demarcation Information</Txt>
          {([['Site Type', 'CUST'], ['Address', '14 Harbour Way'], ['Connector Type', 'RJ45'], ['Handoff Type', 'GigET']] as string[][]).map(([a, b], i) => <div key={a}><Txt x={i * 230} y={286} w={220} h={18} size={12.5} color={K.mu}>{a}</Txt><Txt x={i * 230} y={308} w={220} h={22} size={15}>{b}</Txt></div>)}
          <Box x={0} y={420} w={420} h={44} s={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 15.5 }}>
            <span style={{ width: 20, height: 20, borderRadius: 3, border: `1.8px solid ${checked ? '#111' : '#777'}`, background: checked ? '#111' : '#fff', ...center }}>{checked && <Ico n="check" s={13} c="#fff" w={3} />}</span>I’ve finished router configuration
            <span style={{ marginLeft: 6, height: 42, padding: '0 22px', borderRadius: 21, background: checked ? '#000' : '#8a8a8a', color: '#fff', fontWeight: 600, ...center, transform: clk(t, [11.9]) ? 'scale(.96)' : 'none' }}>Run tests</span></Box>
        </Box>}
        {phase === 1 && <Box x={290} y={190} w={930} h={510}>
          <Txt x={0} y={0} w={600} h={34} size={22} weight={700}>Running tests</Txt>
          <Txt x={0} y={38} w={800} h={22} size={14} color={K.mu}>One check at a time, on the router, the network interface device and the provider edge.</Txt>
          {CHECKS.map((q, i) => { const d = done > i, cur2 = done === i && running
            return <Box key={q} x={0} y={92 + i * 58} w={930} h={48} s={{ border: ln(cur2 ? '#111' : K.ln), borderRadius: 4, padding: '0 18px', display: 'flex', alignItems: 'center', gap: 14, fontSize: 16, fontWeight: cur2 ? 600 : 400, color: d || cur2 ? K.ink : K.mu }}>
              <span style={{ width: 24, height: 24, borderRadius: 12, border: `1.8px solid ${d ? K.ok : cur2 ? '#111' : '#BBB'}`, background: d ? K.ok : '#fff', ...center, flex: 'none' }}>{d && <Ico n="check" s={14} c="#fff" w={2.8} />}</span>{q}
              <span style={{ marginLeft: 'auto', fontSize: 14, color: d ? K.ok : K.mu, fontWeight: 500 }}>{d ? 'Passed' : cur2 ? 'Running' : ''}</span>
              {cur2 && <span style={{ position: 'absolute', left: 0, bottom: 0, height: 3, width: `${fade(t, 12.1 + i * 0.38, 12.48 + i * 0.38) * 100}%`, background: K.red }} />}</Box> })}
        </Box>}
        {phase === 2 && <Box x={290} y={190} w={930} h={510}>
          <Box x={0} y={10} w={930} h={84} s={{ background: K.okS, border: ln('#B9E0C6'), borderRadius: 6, padding: '0 24px', display: 'flex', alignItems: 'center', gap: 16 }}><span style={{ width: 40, height: 40, borderRadius: 20, background: K.ok, ...center }}><Ico n="check" s={22} c="#fff" w={2.8} /></span><span><span style={{ display: 'block', fontSize: 22, fontWeight: 700, color: K.ok }}>Network Testing Passed!</span><span style={{ fontSize: 14.5, color: K.ink2 }}>All six checks passed on circuit C0008580.</span></span></Box>
          <Txt x={0} y={130} w={700} h={34} size={22} weight={700}>Confirm Activation</Txt>
          <Txt x={0} y={170} w={800} h={44} size={15} color={K.ink2} s={{ whiteSpace: 'normal' }}>Are you ready to activate this circuit? It goes live as soon as you confirm.</Txt>
          <Box x={0} y={250} w={140} h={46} s={{ borderRadius: 23, background: clk(t, [15.0]) ? '#333' : '#000', color: '#fff', fontSize: 16, fontWeight: 600, ...center }}>Yes, confirm</Box>
          <Box x={160} y={250} w={110} h={46} s={{ borderRadius: 23, border: '1.5px solid #111', fontSize: 16, fontWeight: 600, ...center }}>Not yet</Box>
        </Box>}
      </Box>
    </Box>
  </Stage>
}
