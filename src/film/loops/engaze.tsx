import type { ComponentProps } from 'react'
import { Box, Txt, Ico, Stage, W, H, one, center, ty, fade, fin, clk, caret, type Cam, type Cur, type Look } from './kit'
import { ENGAZE_MARK_D } from './engazeMark'

/* ───────────── Engaze: a sick day, handled in one conversation (16 s) ─────────────
   The same product as the interactive prototype (public/prototypes/engaze): an HCM home, the companion panel over it, then the maximised workspace.
   Change the prototype and this preview together. */
export const ENGAZE_LOOP = 16
const L: Look = { mesh: 'engaze', a: '#5856E0', tint: '#E3E6FC', dark: '#2A1B78', ui: '#E4E2FA' }
const J = "'Plus Jakarta Sans Variable','Plus Jakarta Sans',system-ui,sans-serif"
/** The prototype's tokens, by their names. */
const K = {
  ink: '#3B37A6', ink2: '#5552C8', hdA: '#CDC9F7', hdB: '#F5F3FE', hdD: '#A79DF0', bg: '#E4E2FA', greet: '#ECEBFE',
  botA: '#EEF0FD', botB: '#C9CFF6', me: '#E9F2FB', card: '#FFFFFF', line: '#E7E8EE', line2: '#D6D8DF',
  text: '#1E1F2A', mu: '#6D7083', faint: '#A3A6B6', peach: '#FCDDD5', peachInk: '#6E4B47',
  green: '#D4F0D2', greenInk: '#355C35', tag: '#EEF0F2', tagInk: '#3F4247', f2: '#BCC3F8', f3: '#D0D5FA', f4: '#E3E6FC', send: '#5856E0',
}
const SHADOW = '0 1px 2px rgba(40,38,110,.06), 0 4px 14px -6px rgba(40,38,110,.10)'
const T = (p: ComponentProps<typeof Txt>) => <Txt ff={J} {...p} />
const Mark = ({ w, c = K.ink }: { w: number; c?: string }) =>
  <svg width={w} height={w * 129 / 113} viewBox="0 0 113 129" style={{ display: 'block', flex: 'none' }}><path fill={c} fillRule="evenodd" d={ENGAZE_MARK_D} /></svg>
const Orb = ({ x, y, r }: { x: number; y: number; r: number }) =>
  <Box x={x - r} y={y - r} w={r * 2} h={r * 2} s={{ borderRadius: r, background: `radial-gradient(circle at 35% 28%, #fff 0%, ${K.f3} 46%, ${K.hdD} 100%)`, boxShadow: `0 ${r / 2}px ${r}px -${r / 2.5}px rgba(85,82,200,.55)`, ...center }}><Mark w={r * 0.9} /></Box>
const Av = ({ x, y, r }: { x: number; y: number; r: number }) =>
  <Box x={x - r} y={y - r} w={r * 2} h={r * 2} s={{ borderRadius: r, background: K.f3, ...center }}><Mark w={r * 0.95} c={K.ink2} /></Box>
const Check = ({ x, y, on }: { x: number; y: number; on: number }) =>
  <Box x={x} y={y} w={20} h={20} s={{ opacity: on }}><Ico n="check" s={18} c={K.ink2} w={2} /></Box>
const Tag = ({ x, y, w, children, tone = 'f' }: { x: number; y: number; w: number; children: string; tone?: 'f' | 'o' | 'n' }) =>
  <Box x={x} y={y} w={w} h={30} s={{ borderRadius: 15, fontSize: 14.5, fontWeight: tone === 'o' ? 500 : 600, ...center, background: tone === 'f' ? K.f4 : tone === 'n' ? K.tag : 'transparent', color: tone === 'f' ? K.ink : tone === 'n' ? K.tagInk : K.ink2, boxShadow: tone === 'o' ? `inset 0 0 0 1px ${K.line2}` : 'none' }}>{children}</Box>
const Pill = ({ x, y, w, children, primary, pressed, off }: { x: number; y: number; w: number; children: string; primary?: boolean; pressed?: boolean; off?: boolean }) =>
  <Box x={x} y={y} w={w} h={40} s={{ borderRadius: 20, fontSize: 16, fontWeight: 500, ...center, background: primary ? (off ? '#4643CC' : K.send) : K.card, color: primary ? '#fff' : K.text, boxShadow: primary ? 'none' : `inset 0 0 0 1.5px ${K.text}`, transform: pressed ? 'scale(.97)' : 'none', opacity: off ? 0.9 : 1 }}>{children}</Box>
const Strip = ({ x, y, w, children }: { x: number; y: number; w: number; children: string }) =>
  <Box x={x} y={y} w={w} h={36} s={{ borderRadius: 8, background: K.green, color: K.greenInk, fontSize: 15, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 8, padding: '0 12px' }}>{children}</Box>

function Workspace({ t }: { t: number }) {
  const MX = 268, MW = 900, CXc = MX + MW / 2
  const Q1 = 'I need a sick leave for today.', Q2 = 'Set an out-of-office for today'
  const welcome = 0
  const conv = fade(t, 1.9, 2.2)
  const scroll = 250 * fin(t, 9.2, 0.8)
  const applied = t >= 8.4, applying = t >= 7.6 && t < 8.4
  const typed2 = ty(Q2, t, 9.6, 22), sent2 = t >= 11.0
  const oooOn = t >= 14.2
  const sick = applied ? 4 : 5
  const yo = 120 - scroll
  return <>
    <Box x={0} y={0} w={W} h={H} s={{ background: `radial-gradient(60% 55% at 0% 0%, ${K.hdA} 0%, transparent 70%), radial-gradient(50% 50% at 100% 100%, #F7E9FB 0%, transparent 70%), ${K.bg}`, color: K.text, fontFamily: J }} />
    {/* history */}
    <Box x={26} y={24} w={230} h={34} s={{ display: 'flex', alignItems: 'center', gap: 10 }}><Mark w={26} /><b style={{ fontWeight: 700, fontSize: 24, color: K.ink, letterSpacing: '-.01em' }}>Engaze</b></Box>
    <Box x={18} y={78} w={228} h={48} s={{ background: K.card, boxShadow: SHADOW, borderRadius: 12, display: 'flex', alignItems: 'center', gap: 10, padding: '0 16px', fontSize: 17, fontWeight: 600, color: K.ink, fontFamily: J }}><Ico n="plus" s={18} c={K.ink2} />New conversation</Box>
    <T x={30} y={148} w={200} h={22} size={14} color={K.mu} weight={600}>Today</T>
    <Box x={18} y={174} w={228} h={42} s={{ background: K.f4, borderRadius: 8, padding: '0 14px', fontSize: 16, lineHeight: '42px', color: K.ink, fontWeight: 600, fontFamily: J, ...one }}>{t >= 2.0 ? 'Sick leave today' : 'New conversation'}</Box>
    <T x={30} y={240} w={200} h={22} size={14} color={K.mu} weight={600}>Earlier</T>
    {['Cab reimbursement, Pune', 'My learning plan', 'Update my address'].map((q, i) => <T key={q} x={32} y={270 + i * 40} w={210} h={26} size={16} color="#45475A">{q}</T>)}
    <Box x={18} y={680} w={228} h={60} s={{ background: K.card, boxShadow: SHADOW, borderRadius: 12, display: 'flex', alignItems: 'center', gap: 12, padding: '0 12px', fontFamily: J }}>
      <span style={{ width: 34, height: 34, borderRadius: 17, background: 'linear-gradient(135deg,#F0C7A6,#C98A63)', color: '#4A2A16', fontSize: 13, fontWeight: 700, ...center, flex: 'none' }}>ES</span>
      <span style={{ lineHeight: '19px' }}><span style={{ display: 'block', fontSize: 15, fontWeight: 600 }}>Esha Sharma</span><span style={{ fontSize: 13, color: K.mu }}>Senior Dev Lead</span></span></Box>

    {/* what Engaze knows */}
    <Box x={1190} y={130} w={292} h={196} s={{ background: K.card, boxShadow: SHADOW, borderRadius: 16 }}>
      <T x={20} y={18} w={250} h={26} size={18} weight={600}>Your time off</T>
      {([['Sick leave', sick, 12], ['Casual leave', 4, 10], ['Earned leave', 11, 18]] as [string, number, number][]).map(([q, n, of], i) => <div key={q}>
        <T x={20} y={58 + i * 44} w={140} h={22} size={15} color="#45475A">{q}</T>
        <T x={140} y={58 + i * 44} w={132} h={22} size={15} weight={600} s={{ textAlign: 'right' }}>{n} of {of} left</T>
        <Box x={20} y={84 + i * 44} w={252} h={6} s={{ borderRadius: 3, background: K.f4 }}><Box x={0} y={0} w={252 * n / of} h={6} s={{ borderRadius: 3, background: K.send }} /></Box></div>)}
    </Box>
    <Box x={1190} y={340} w={292} h={190} s={{ background: K.card, boxShadow: SHADOW, borderRadius: 16 }}>
      <T x={20} y={18} w={250} h={26} size={18} weight={600}>What Engaze can see</T>
      {['Leave balances and history', 'Payslips and tax declarations', 'Company policies', 'Your calendar, today only'].map((q, i) => <Box key={q} x={20} y={58 + i * 31} w={256} h={24} s={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 15, color: '#45475A', fontFamily: J }}><span style={{ width: 7, height: 7, borderRadius: 4, background: K.ink2, flex: 'none' }} />{q}</Box>)}
    </Box>
    <Box x={1190} y={544} w={292} h={150} s={{ background: K.card, boxShadow: SHADOW, borderRadius: 16 }}>
      <T x={20} y={18} w={250} h={26} size={18} weight={600}>What Engaze remembers</T>
      {['You prefer short answers', 'You work from the Pune office'].map((q, i) => <Box key={q} x={20} y={60 + i * 34} w={252} h={24} s={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 15, color: '#45475A', fontFamily: J }}><span style={{ width: 7, height: 7, borderRadius: 4, background: K.ink2, flex: 'none' }} />{q}</Box>)}
    </Box>

    {/* the conversation */}
    <Box x={MX} y={12} w={MW} h={H - 24} s={{ background: `radial-gradient(120% 70% at 50% 0%, ${K.hdB} 0%, transparent 62%), ${K.greet}`, borderRadius: 22, boxShadow: SHADOW, overflow: 'hidden' }}>
      <Box x={-MX} y={-12} w={W} h={H}>
        {/* welcome */}
        <Box x={0} y={0} w={W} h={H} s={{ opacity: welcome, visibility: welcome > 0 ? 'visible' : 'hidden' }}>
          <Orb x={CXc} y={104} r={38} />
          <T x={MX} y={166} w={MW} h={50} size={38} weight={700} s={{ textAlign: 'center' }}>Good morning, Esha.</T>
          <Box x={MX + 140} y={224} w={MW - 280} h={56} s={{ fontSize: 18, lineHeight: '28px', color: K.mu, textAlign: 'center', fontFamily: J }}>Two things are worth a look today. Or ask me anything about your leave, pay or policies.</Box>
          {([['You could save about ₹24,000 in tax', 'The new regime fits your declarations better.', 'Compare for me'], ['One earned leave day lapses on 31 December', 'Ten more carry forward into next year.', 'Show the rule']] as string[][]).map(([h, b, c], i) =>
            <Box key={h} x={MX + 60 + i * 398} y={304} w={382} h={190} s={{ background: K.card, boxShadow: SHADOW, borderRadius: 16, padding: '20px', fontFamily: J }}>
              <div style={{ width: 36, height: 36, borderRadius: 12, background: i ? K.peach : K.botA, ...center }}><Ico n={i ? 'clock' : 'spark'} s={19} c={i ? K.peachInk : K.ink2} /></div>
              <div style={{ fontSize: 17, fontWeight: 600, marginTop: 16, lineHeight: '23px', ...(i ? {} : one) }}>{h}</div>
              <div style={{ fontSize: 15, color: K.mu, marginTop: 6, lineHeight: '22px', ...(i ? {} : one) }}>{b}</div>
              <div style={{ fontSize: 15, color: K.ink2, fontWeight: 600, marginTop: 14, display: 'flex', alignItems: 'center', gap: 6, position: 'absolute', left: 20, bottom: 18 }}>{c}<Ico n="arrowR" s={16} c={K.ink2} /></div>
            </Box>)}
          {[Q1, 'My leave balance', 'Show my CTC breakup', 'Write a feedback for Arjun'].map((q, i) => { const hot = i === 0 && t >= 1.2
            return <Box key={q} x={MX + 60 + (i % 2) * 398} y={516 + Math.floor(i / 2) * 56} w={382} h={46} s={{ background: hot ? K.f4 : K.card, boxShadow: `inset 0 0 0 ${hot ? 1.5 : 1}px ${hot ? K.ink2 : K.line}`, borderRadius: 12, display: 'flex', alignItems: 'center', gap: 12, padding: '0 16px', fontSize: 15.5, fontFamily: J, color: hot ? K.ink : K.text, transform: clk(t, [1.4]) && i === 0 ? 'scale(.98)' : 'none' }}><span style={{ width: 7, height: 7, borderRadius: 4, background: K.ink2, flex: 'none' }} /><span style={one}>{q}</span></Box> })}
        </Box>

        {/* conversation */}
        <Box x={0} y={0} w={W} h={H} s={{ opacity: conv, visibility: conv > 0 ? 'visible' : 'hidden' }}>
          <Box x={0} y={yo - 120} w={W} h={1400}>
            <Box x={MX + MW - 60 - 330} y={56} w={330} h={48} s={{ background: K.me, color: K.text, borderRadius: '16px 16px 6px 16px', fontSize: 16.5, fontFamily: J, ...center, opacity: fin(t, 2.0, 0.35) }}>{Q1}</Box>
            <Av x={MX + 76} y={142} r={16} />
            {['Sick leave, for today', '5 of 12 days left', 'What the policy allows', 'Manoj and the Platform team'].map((q, i) => { const o = fin(t, 2.5 + i * 0.45, 0.3)
              return <div key={q}><Check x={MX + 108} y={130 + i * 24} on={o} /><T x={MX + 136} y={128 + i * 24} w={600} h={24} size={15} color={K.mu} s={{ opacity: o }}>{q}</T></div> })}
            <Box x={MX + 100} y={232} w={760} h={72} s={{ background: `linear-gradient(160deg, ${K.botA} 0%, ${K.botB} 100%)`, borderRadius: '6px 16px 16px 16px', padding: '0 20px', fontSize: 17.5, lineHeight: '28px', fontFamily: J, display: 'flex', alignItems: 'center', opacity: fin(t, 4.4, 0.4) }}>Sorry you’re unwell, Esha. Rest up. I’ve got sick leave ready for today. Have a look before I apply it.</Box>
            {!applied && <Box x={MX + 100} y={318} w={760} h={266} s={{ background: K.card, borderRadius: 16, boxShadow: SHADOW, opacity: fin(t, 4.8, 0.45), transform: `translateY(${(1 - fin(t, 4.8, 0.45)) * 12}px)` }}>
              <Tag x={20} y={18} w={104}>Sick leave</Tag>
              <Tag x={590} y={18} w={150} tone="o">Leave policy §3.2</Tag>
              {[['When', 'Today'], ['Length', '1 day'], ['Balance after', '4 of 12 days']].map(([l, v], i) => <div key={l}><T x={20 + i * 240} y={64} w={220} h={20} size={14} color={K.mu}>{l}</T><T x={20 + i * 240} y={86} w={220} h={26} size={18} weight={600}>{v}</T></div>)}
              <Box x={20} y={128} w={720} h={26} s={{ fontSize: 15, lineHeight: '26px', color: '#45475A', fontFamily: J }}>I’ll tell <span style={{ display: 'inline-flex', verticalAlign: 'middle', width: 22, height: 22, borderRadius: 11, background: K.ink2, color: '#fff', fontSize: 11, fontWeight: 600, margin: '0 4px', alignItems: 'center', justifyContent: 'center' }}>M</span><b style={{ color: K.text, fontWeight: 600 }}>Manoj Kumar</b>, your manager, and the <b style={{ color: K.text, fontWeight: 600 }}>Platform team</b></Box>
              <Strip x={20} y={166} w={720}>{'Within policy. One day doesn’t need a medical certificate.'}</Strip>
              <Pill x={20} y={216} w={186} primary off={applying} pressed={clk(t, [7.6])}>{applying ? 'Applying…' : 'Apply sick leave'}</Pill>
              <Pill x={216} y={216} w={110}>Change</Pill>
            </Box>}
            {applied && <Box x={MX + 100} y={318} w={760} h={86} s={{ background: K.green, borderRadius: 16, boxShadow: SHADOW, opacity: fin(t, 8.4, 0.4), display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px', fontFamily: J, color: K.greenInk }}>
              <span style={{ width: 40, height: 40, borderRadius: 20, background: K.greenInk, ...center, flex: 'none' }}><Ico n="check" s={22} c={K.green} w={2.4} /></span>
              <span style={{ flex: 1, lineHeight: '24px' }}><span style={{ display: 'block', fontSize: 17, fontWeight: 600 }}>Sick leave applied for today</span><span style={{ fontSize: 15, opacity: 0.85 }}>Approved within policy. Manoj and the Platform team know you’re out.</span></span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: K.ink, fontSize: 15, fontWeight: 600, flex: 'none', background: 'rgba(255,255,255,.65)', borderRadius: 20, padding: '8px 14px' }}><Ico n="undo" s={16} c={K.ink} />Undo · {Math.max(0, 30 - Math.floor((t - 8.4) * 1))}s</span>
            </Box>}

            {sent2 && <Box x={MX + MW - 60 - 310} y={440} w={310} h={48} s={{ background: K.me, color: K.text, borderRadius: '16px 16px 6px 16px', fontSize: 16.5, fontFamily: J, ...center, opacity: fin(t, 11.0, 0.3) }}>{Q2}</Box>}
            {sent2 && <><Av x={MX + 76} y={524} r={16} />
              {['Looked at your calendar for today', 'Matched the tone of your last out-of-office'].map((q, i) => { const o = fin(t, 11.4 + i * 0.5, 0.3)
                return <div key={q}><Check x={MX + 108} y={512 + i * 28} on={o} /><T x={MX + 136} y={510 + i * 28} w={600} h={24} size={15} color={K.mu} s={{ opacity: o }}>{q}</T></div> })}
              <Box x={MX + 100} y={584} w={760} h={196} s={{ background: K.card, borderRadius: 16, boxShadow: SHADOW, opacity: fin(t, 12.4, 0.45), transform: `translateY(${(1 - fin(t, 12.4, 0.45)) * 12}px)` }}>
                <Tag x={20} y={18} w={124} tone="n">Out-of-office</Tag>
                <T x={420} y={20} w={320} h={24} size={14.5} color={K.mu} s={{ textAlign: 'right' }}>Today until tomorrow, 9 am</T>
                <Box x={20} y={58} w={720} h={74} s={{ background: K.botA, boxShadow: `inset 0 0 0 1px ${K.line}`, borderRadius: 8, padding: '10px 14px', fontSize: 15.5, lineHeight: '25px', color: K.text, fontFamily: J }}>I’m out sick today and back tomorrow. For anything urgent on the platform release, please reach Manoj.</Box>
                {!oooOn ? <><Pill x={20} y={146} w={130} primary pressed={clk(t, [13.8])}>Turn it on</Pill><Pill x={160} y={146} w={104}>Discard</Pill></>
                  : <Box x={20} y={146} w={720} h={38} s={{ borderRadius: 8, background: K.green, color: K.greenInk, fontSize: 15.5, fontWeight: 500, fontFamily: J, display: 'flex', alignItems: 'center', gap: 8, padding: '0 12px', opacity: fin(t, 14.2, 0.3) }}><Ico n="check" s={18} c={K.greenInk} w={2.2} />Out-of-office is on until tomorrow, 9 am.</Box>}
              </Box></>}
          </Box>
        </Box>

        {/* composer */}
        <Box x={MX + 120} y={664} w={MW - 240} h={56} s={{ background: K.card, boxShadow: `${SHADOW}, inset 0 0 0 ${t >= 9.5 && t < 11.0 ? 1.5 : 1}px ${t >= 9.5 && t < 11.0 ? K.ink2 : K.line}`, borderRadius: 28, display: 'flex', alignItems: 'center', gap: 12, padding: '0 8px 0 12px', fontFamily: J }}>
          <span style={{ width: 30, height: 30, borderRadius: 15, background: K.f3, ...center, flex: 'none' }}><Mark w={14} c={K.ink2} /></span>
          <span style={{ flex: 1, fontSize: 17, color: typed2 && !sent2 ? K.text : K.faint, ...one }}>{typed2 && !sent2 ? <>{typed2}{caret(t) && <span style={{ display: 'inline-block', width: 1.5, height: 20, background: K.ink2, verticalAlign: 'middle', marginLeft: 1 }} />}</> : 'Ask about leave, pay, tax or policies'}</span>
          <span style={{ width: 40, height: 40, borderRadius: 20, background: typed2 && !sent2 ? K.send : K.line2, ...center, flex: 'none', transform: clk(t, [11.0]) ? 'scale(.92)' : 'none' }}><Ico n="arrowUp" s={20} c="#fff" w={2} /></span>
        </Box>
        <T x={MX} y={728} w={MW} h={20} size={13} color={K.mu} s={{ textAlign: 'center' }}>Only you can see this conversation. Engaze confirms before it acts for you.</T>
      </Box>
    </Box>
  </>
}


/* ───────────── the whole product: HCM home, companion panel, maximised workspace ───────────── */
const PX = 1040, PY = 78, PW = 420, PH = 590
const panelIn = (t: number) => fin(t, 1.5, 0.45) * (1 - fin(t, 7.5, 0.3)) + fin(t, 14.6, 0.45)
const Row = ({ x, y, w, l, n, of }: { x: number; y: number; w: number; l: string; n: number; of: number }) => <>
  <T x={x} y={y} w={w / 2} h={22} size={15} color="#45475A">{l}</T>
  <T x={x + w / 2} y={y} w={w / 2} h={22} size={15} weight={600} s={{ textAlign: 'right' }}>{n} of {of} left</T>
  <Box x={x} y={y + 26} w={w} h={6} s={{ borderRadius: 3, background: K.f4 }}><Box x={0} y={0} w={w * n / of} h={6} s={{ borderRadius: 3, background: K.send }} /></Box></>
const Card = ({ x, y, w, h, title, link, children }: { x: number; y: number; w: number; h: number; title: string; link?: string; children?: React.ReactNode }) =>
  <Box x={x} y={y} w={w} h={h} s={{ background: '#fff', borderRadius: 18, boxShadow: `0 0 0 1px #ECEDF1` }}>
    <T x={20} y={18} w={w - 40} h={26} size={18} weight={600}>{title}</T>
    {link && <T x={w - 140} y={20} w={120} h={22} size={14.5} weight={600} color={K.ink2} s={{ textAlign: 'right' }}>{link}</T>}
    {children}</Box>
function Hcm({ t }: { t: number }) {
  const sick = t >= 6.0 ? 4 : 5, ooo = t >= 14.2
  const nav = ['Home', 'Profile', 'Payroll and Finance', 'Leave and Absence', 'Time and Attendance', 'Skill Development', 'Performance', 'Benefits']
  const X0 = 276, CW = 280, G = 20, cx = (i: number) => X0 + i * (CW + G)
  return <>
    <Box x={0} y={0} w={W} h={H} s={{ background: '#F6F6FA' }} />
    <Box x={0} y={0} w={236} h={H} s={{ background: '#fff', boxShadow: '1px 0 0 #ECEDF1' }}>
      <Box x={24} y={26} w={190} h={34} s={{ display: 'flex', alignItems: 'center', gap: 10 }}><Mark w={26} /><b style={{ fontWeight: 700, fontSize: 24, color: K.ink, fontFamily: J }}>Engaze</b></Box>
      {nav.map((q, i) => <Box key={q} x={12} y={84 + i * 46} w={212} h={42} s={{ borderRadius: 12, background: i === 0 ? K.f4 : 'transparent', color: i === 0 ? K.ink : '#5B5E6B', fontWeight: i === 0 ? 600 : 400, fontSize: 16, fontFamily: J, display: 'flex', alignItems: 'center', padding: '0 14px' }}>{q}</Box>)}
      <Box x={14} y={H - 76} w={208} h={60} s={{ background: '#F1F2F5', borderRadius: 14, display: 'flex', alignItems: 'center', gap: 12, padding: '0 12px', fontFamily: J }}>
        <span style={{ width: 34, height: 34, borderRadius: 17, background: 'linear-gradient(135deg,#F0C7A6,#C98A63)', color: '#4A2A16', fontSize: 13, fontWeight: 700, ...center, flex: 'none' }}>ES</span>
        <span style={{ lineHeight: '19px' }}><span style={{ display: 'block', fontSize: 15, fontWeight: 600 }}>Esha Sharma</span><span style={{ fontSize: 13, color: K.mu }}>Senior Dev Lead</span></span></Box>
    </Box>
    <Box x={X0} y={16} w={520} h={44} s={{ background: '#fff', borderRadius: 22, boxShadow: 'inset 0 0 0 1px #ECEDF1', color: '#9497A3', fontSize: 15.5, fontFamily: J, display: 'flex', alignItems: 'center', padding: '0 18px' }}>Search, or ask Engaze</Box>
    <Box x={W - 64} y={20} w={36} h={36} s={{ borderRadius: 18, background: 'linear-gradient(135deg,#F0C7A6,#C98A63)', color: '#4A2A16', fontSize: 13, fontWeight: 700, ...center }}>ES</Box>
    <Box x={X0} y={76} w={200} h={44} s={{ fontSize: 34, fontWeight: 700, fontFamily: J, letterSpacing: '-.02em' }}>Home</Box>
    <Box x={cx(0)} y={136} w={CW * 2 + G} h={190} s={{ borderRadius: 18, background: `linear-gradient(110deg,${K.hdA} 0%,${K.hdB} 60%,#DCD7FA 100%)`, fontFamily: J, padding: '28px' }}>
      <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-.02em' }}>Good morning, Esha.</div>
      <div style={{ fontSize: 16.5, color: '#45475A', marginTop: 10, lineHeight: '25px', maxWidth: 440 }}>{ooo ? 'Your out-of-office is on until tomorrow, 9 am.' : 'Three tasks are due this week. Ask Engaze about leave, pay, tax or policies, and it will check with you before it acts.'}</div>
    </Box>
    <Card x={cx(2)} y={136} w={CW} h={190} title="Time off" link="Leave">
      {([['Sick leave', sick, 12], ['Casual leave', 4, 10], ['Earned leave', 11, 18]] as [string, number, number][]).map(([l, n, of], i) => <Row key={l} x={20} y={62 + i * 42} w={CW - 40} l={l} n={n} of={of} />)}
    </Card>
    <Card x={cx(3)} y={136} w={CW} h={190} title="Last payslip" link="Payroll">
      <T x={20} y={62} w={240} h={44} size={34} weight={700}>₹1,52,800</T>
      <T x={20} y={114} w={240} h={22} size={15} color="#45475A">Net pay, credited to your account</T>
    </Card>
    <Card x={cx(0)} y={346} w={CW * 2 + G} h={262} title="My tasks">
      {[['Raise procurement request', 'Project work', 'Due today', K.peach, K.peachInk], ['Job requisition approval', 'Recruitment', 'Due Wednesday', K.peach, K.peachInk], ['Training for essentials of Gen AI', 'Learning', 'Due Friday', K.green, K.greenInk]].map(([a, b, c, bg, ink], i) => <div key={a}>
        <Box x={20} y={64 + i * 62} w={22} h={22} s={{ borderRadius: 11, boxShadow: `inset 0 0 0 1.6px ${K.ink2}` }} />
        <T x={56} y={58 + i * 62} w={340} h={24} size={16.5}>{a}</T><T x={56} y={82 + i * 62} w={340} h={20} size={13.5} color="#9497A3">{b}</T>
        <Box x={CW * 2 + G - 160} y={62 + i * 62} w={140} h={28} s={{ borderRadius: 8, background: bg, color: ink, fontSize: 13.5, fontFamily: J, ...center }}>{c}</Box></div>)}
    </Card>
    <Card x={cx(2)} y={346} w={CW * 2 + G} h={262} title="Worth a look">
      {[['You could save about ₹24,000 in tax', 'The new regime fits your declarations better.'], ['One earned leave day lapses on 31 December', 'Ten more carry forward into next year.']].map(([a, b], i) =>
        <Box key={a} x={20} y={60 + i * 92} w={CW * 2 + G - 40} h={80} s={{ background: '#F1F2F5', borderRadius: 14, padding: '14px 16px', fontFamily: J }}><div style={{ fontSize: 16.5, fontWeight: 600 }}>{a}</div><div style={{ fontSize: 14.5, color: '#6D7083', marginTop: 4 }}>{b}</div></Box>)}
    </Card>
    <Card x={cx(0)} y={628} w={CW} h={180} title="Learning"><T x={20} y={64} w={240} h={24} size={16.5} weight={600}>Essentials of Gen AI</T><T x={20} y={90} w={240} h={22} size={14.5} color="#45475A">40% done, due Friday</T></Card>
    <Card x={cx(1)} y={628} w={CW} h={180} title="Goals"><T x={20} y={64} w={240} h={24} size={16.5} weight={600}>4 of 6 on track</T></Card>
    <Card x={cx(2)} y={628} w={CW * 2 + G} h={180} title="Today"><T x={20} y={62} w={400} h={22} size={15.5}>09:30  Platform stand-up</T><T x={20} y={92} w={400} h={22} size={15.5}>11:00  Release sync</T></Card>
  </>
}
function Panel({ t }: { t: number }) {
  const o = panelIn(t)
  const Q1 = 'I need a sick leave for today.'
  const talk = fade(t, 2.2, 2.5), applied = t >= 6.0, applying = t >= 5.6 && t < 6.0
  return <Box x={PX} y={PY + (1 - o) * 16} w={PW} h={PH} s={{ opacity: o, visibility: o > 0.01 ? 'visible' : 'hidden', borderRadius: 24, overflow: 'hidden', background: K.bg, boxShadow: '0 30px 80px -24px rgba(40,34,120,.35), 0 0 0 1px rgba(60,56,150,.06)' }}>
    <Box x={0} y={0} w={PW} h={60} s={{ background: `linear-gradient(100deg,${K.hdA},${K.hdB} 45%,${K.hdD})`, display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px', fontFamily: J }}><Mark w={24} /><b style={{ fontSize: 19, color: K.ink }}>Engaze</b></Box>
    <Box x={0} y={60} w={PW} h={PH - 60} s={{ background: K.greet }}>
      <Box x={0} y={0} w={PW} h={PH - 60} s={{ opacity: 1 - talk, visibility: talk < 1 ? 'visible' : 'hidden' }}>
        {([['You could save about ₹24,000 in tax', 0], ['One earned leave day lapses on 31 December', 1], [Q1, 2]] as [string, number][]).map(([q, i]) => <Box key={q} x={16 + i * 176} y={14} w={160} h={226} s={{ background: '#fff', borderRadius: 16, boxShadow: SHADOW, overflow: 'hidden', outline: i === 2 && t >= 1.9 ? `2px solid ${K.ink2}` : 'none' }}>
          <Box x={0} y={0} w={160} h={140} s={{ background: `linear-gradient(180deg,${K.f4},${K.f2})` }}><Box x={50} y={36} w={60} h={70} s={{ background: '#fff', borderRadius: 8, transform: `rotate(${i * 6 - 6}deg)` }} /><Box x={28 + i * 30} y={80} w={40} h={40} s={{ background: K.ink, borderRadius: 8, opacity: 0.85 }} /></Box>
          <Box x={12} y={150} w={136} h={64} s={{ fontSize: 14, lineHeight: '20px', fontWeight: 500, fontFamily: J }}>{q}</Box></Box>)}
        <T x={0} y={254} w={PW} h={20} size={12.5} color={K.mu} s={{ textAlign: 'center' }}>Responses generated by AI. Never share sensitive information.</T>
        <Box x={16} y={286} w={PW - 32} h={112} s={{ background: `linear-gradient(160deg,${K.botA},${K.botB})`, borderRadius: '6px 16px 16px 16px', padding: '14px 16px', fontSize: 14.5, lineHeight: '22px', fontFamily: J }}><b>Good morning, Esha.</b> Two things are worth a look today: the tax saving and the earned leave day. Or ask me anything about your leave, pay or policies.</Box>
        <Av x={34} y={420} r={14} />
      </Box>
      <Box x={0} y={0} w={PW} h={PH - 60} s={{ opacity: talk, visibility: talk > 0 ? 'visible' : 'hidden' }}>
        <Box x={PW - 16 - 270} y={16} w={270} h={40} s={{ background: K.me, borderRadius: '14px 14px 6px 14px', fontSize: 14.5, fontFamily: J, ...center }}>{Q1}</Box>
        {['Sick leave, for today', '5 of 12 days left', 'What the policy allows'].map((q, i) => { const o2 = fin(t, 2.6 + i * 0.4, 0.3); return <div key={q}><Check x={18} y={72 + i * 24} on={o2} /><T x={44} y={70 + i * 24} w={340} h={22} size={14} color={K.mu} s={{ opacity: o2 }}>{q}</T></div> })}
        <Box x={16} y={150} w={PW - 32} h={76} s={{ background: `linear-gradient(160deg,${K.botA},${K.botB})`, borderRadius: '6px 14px 14px 14px', padding: '10px 14px', fontSize: 14.5, lineHeight: '22px', fontFamily: J, opacity: fin(t, 3.9, 0.4) }}>Sorry you’re unwell, Esha. Rest up. I’ve got sick leave ready for today. Have a look before I apply it.</Box>
        {!applied ? <Box x={16} y={240} w={PW - 32} h={214} s={{ background: '#fff', borderRadius: 14, boxShadow: SHADOW, opacity: fin(t, 4.3, 0.4) }}>
          <Tag x={14} y={14} w={96}>Sick leave</Tag>
          {[['When', 'Today'], ['Length', '1 day'], ['After', '4 of 12']].map(([l, v], i) => <div key={l}><T x={14 + i * 124} y={56} w={120} h={18} size={12.5} color={K.mu}>{l}</T><T x={14 + i * 124} y={76} w={120} h={24} size={16} weight={600}>{v}</T></div>)}
          <Strip x={14} y={112} w={PW - 60}>Within policy.</Strip>
          <Pill x={14} y={158} w={170} primary off={applying} pressed={clk(t, [5.6])}>{applying ? 'Applying…' : 'Apply sick leave'}</Pill><Pill x={194} y={158} w={100}>Change</Pill>
        </Box> : <Box x={16} y={240} w={PW - 32} h={84} s={{ background: K.green, borderRadius: 14, opacity: fin(t, 6.0, 0.4), display: 'flex', alignItems: 'center', gap: 12, padding: '0 14px', fontFamily: J, color: K.greenInk }}>
          <span style={{ width: 34, height: 34, borderRadius: 17, background: K.greenInk, ...center, flex: 'none' }}><Ico n="check" s={20} c={K.green} w={2.4} /></span>
          <span style={{ lineHeight: '21px' }}><span style={{ display: 'block', fontSize: 15.5, fontWeight: 600 }}>Sick leave applied for today</span><span style={{ fontSize: 13 }}>Undo · {Math.max(0, 30 - Math.floor(t - 6.0))}s</span></span></Box>}
      </Box>
    </Box>
  </Box>
}
export function LoopEngaze({ t }: { t: number }) {
  const wo = fin(t, 7.4, 0.5) * (1 - fin(t, 14.4, 0.4))
  const cam: Cam[] = [{ t: 0, s: 1, x: 750, y: 380 }, { t: 1.2, s: 1, x: 750, y: 380 }, { t: 2.2, s: 1.3, x: 1250, y: 380 }, { t: 6.8, s: 1.3, x: 1250, y: 400 }, { t: 7.6, s: 1, x: 750, y: 380 }, { t: 14.4, s: 1, x: 750, y: 380 }, { t: 15.4, s: 1, x: 750, y: 380 }]
  const clicks = [1.2, 1.9, 5.6, 7.0, 9.6, 12.8, 14.2]
  const cur: Cur[] = [[0, 900, 500], [0.8, 1428, 708], [1.3, 1428, 708], [1.8, 1250, 436], [2.3, 1250, 436], [5.2, 1180, 556], [5.8, 1180, 556], [6.8, 1370, 94], [7.1, 1370, 94], [9.0, 700, 700], [10.0, 1080, 688], [12.0, 900, 640], [12.9, 454, 500], [14.0, 454, 500], [14.3, 1180, 90], [15.5, 1180, 90]]
  const caps: [number, string][] = [[0, 'An HCM home, with Engaze one tap away'], [1.9, 'Ask in your own words'], [3.0, 'It checks the balance, the policy and who to tell'], [4.4, 'A proposal to review, not an action taken'], [6.0, 'Applied. The balance behind the panel updates'], [7.6, 'Expand to the full workspace'], [11.6, 'One more thing, in the same conversation'], [14.6, 'Minimise, and you are back on the page']]
  return <Stage look={L} t={t} cam={cam} cur={cur} clicks={clicks} caps={caps}>
    <Hcm t={t} />
    <Panel t={t} />
    <Box x={1400} y={680} w={56} h={56} s={{ borderRadius: 28, background: `linear-gradient(135deg,${K.send},${K.ink})`, ...center, opacity: 1 - fin(t, 7.4, 0.3), transform: clk(t, [1.2]) ? 'scale(.92)' : 'none' }}>{t < 1.3 ? <Mark w={22} c="#fff" /> : <Ico n="close" s={22} c="#fff" w={2} />}</Box>
    <Box x={0} y={0} w={W} h={H} s={{ opacity: wo, visibility: wo > 0.01 ? 'visible' : 'hidden' }}><Workspace t={t + 1.4} /></Box>
  </Stage>
}
