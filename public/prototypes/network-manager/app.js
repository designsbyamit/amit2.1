// Vertex Enterprise Connect, Dynamic Network Manager: rebuilt from the shipped flows (Vertex Corp. is a fictional company; people and data are fictional).
// Flows: portal home with What's New and the four-step interactive tour (Amit's frames, 7 Dec 2026) + Product Tools menu entry · dashboard · circuits · guided activation (with a failed routing
// check, retest, live chat and a minimised run) · bandwidth change with confirm order · orders · reports · help and chat.
(() => {
const $ = s => document.querySelector(s)
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
const I = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${({
  bento: '<circle cx="6" cy="6" r="1.3"/><circle cx="12" cy="6" r="1.3"/><circle cx="18" cy="6" r="1.3"/><circle cx="6" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18" cy="12" r="1.3"/><circle cx="6" cy="18" r="1.3"/><circle cx="12" cy="18" r="1.3"/><circle cx="18" cy="18" r="1.3"/>',
  bell: '<path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15zM10 20.5h4"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  user: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c1.2-3.5 4-5 7-5s5.8 1.5 7 5"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  filter: '<path d="M4 5h16l-6 7.5V19l-4-2v-4.5z"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  min: '<path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/>',
  max: '<path d="M4 10V4h6M4 4l7 7M20 14v6h-6M20 20l-7-7"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="1.5"/><path d="M16 8V5.5A1.5 1.5 0 0014.5 4h-9A1.5 1.5 0 004 5.5v9A1.5 1.5 0 005.5 16H8"/>',
  dl: '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="1.5"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  router: '<rect x="3" y="12" width="18" height="6" rx="1.5"/><path d="M7 15h.01M11 15h.01M8 12l-2-5M16 12l2-5"/>',
  box: '<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 9h16M4 14h16M8 6.5h.01M8 11.5h.01M8 16.5h.01"/>',
  net: '<path d="M4 20v-3M9 20v-6M14 20v-9M19 20V7"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
  play: '<path d="M8 5l11 7-11 7z"/>',
}[n] || '')}</svg>`

/* ---------- fictional data ---------- */
const CIRCUITS = [
  { id: 'C0008580', st: 'pending', due: 5, type: 'Public IP/Internet', svc: '53327416', pvc: '5820282', vpn: 'SPRINKLEDOODLES215', vrf: 'V457192:Riverton Ltd', addr: '14 Harbour Way, Riverton 40123', port: 10, cur: 0, car: 64 },
  { id: 'C0001320', st: 'active', type: 'Private IP/Internet', svc: '14612467', pvc: '5810077', vpn: 'SPRINKLEDOODLES215', vrf: 'V457192:Riverton Ltd', addr: '180 Allen Rd, Riverton 40126', port: 10, cur: 8, car: 64 },
  { id: 'C0008621', st: 'pending', due: 5, type: 'Private IP', svc: '53327455', pvc: '5820301', vpn: 'SPRINKLEDOODLES215', vrf: 'V457193:Riverton Ltd', addr: '40 Mill Lane, Riverton 40127', port: 10, cur: 0, car: 64 },
  { id: 'C0002974', st: 'active', type: 'Public IP/Internet', svc: '14612588', pvc: '5810150', vpn: 'SPRINKLEDOODLES215', vrf: 'V457192:Riverton Ltd', addr: '3 Kiln Ave, Riverton 40128', port: 10, cur: 8, car: 128 },
  { id: 'C0001244', st: 'active', type: 'Private IP', svc: '14612601', pvc: '5810161', vpn: 'SPRINKLEDOODLES215', vrf: 'V457194:Riverton Ltd', addr: '71 Foundry Ln, Riverton 40129', port: 10, cur: 8, car: 64 },
  { id: 'C0001093', st: 'active', type: 'Ethernet', svc: '14612622', pvc: '5810177', vpn: 'SPRINKLEDOODLES215', vrf: 'V457194:Riverton Ltd', addr: '5 Pier Rd, Riverton 40130', port: 20, cur: 2.1, car: 128 },
  { id: 'C0003871', st: 'active', type: 'Private IP', svc: '14612650', pvc: '5810190', vpn: 'SPRINKLEDOODLES215', vrf: 'V457195:Riverton Ltd', addr: '88 Canal St, Riverton 40131', port: 10, cur: 2.8, car: 64 },
  { id: 'C0002937', st: 'active', type: 'Private IP', svc: '14612671', pvc: '5810203', vpn: 'SPRINKLEDOODLES215', vrf: 'V457195:Riverton Ltd', addr: '2 Mill Lane, Riverton 40127', port: 10, cur: 1, car: 64 },
  { id: 'C0001038', st: 'active', type: 'Ethernet', svc: '14612690', pvc: '5810214', vpn: 'SPRINKLEDOODLES215', vrf: 'V457196:Riverton Ltd', addr: '2 Mill Lane, Riverton 40127', port: 10, cur: 1, car: 64 },
  { id: 'C0002380', st: 'pending', due: 5, type: 'Public IP/Internet', svc: '53327402', pvc: '5820240', vpn: 'SPRINKLEDOODLES215', vrf: 'V457192:Riverton Ltd', addr: '14 Harbour Way, Riverton 40123', port: 10, cur: 0, car: 64 },
  { id: 'C0001427', st: 'cancelled', type: 'Public IP/Internet', svc: '14612702', pvc: '5810220', vpn: 'SPRINKLEDOODLES215', vrf: 'V457196:Riverton Ltd', addr: '2 Mill Lane, Riverton 40127', port: 10, cur: 0, car: 64 },
  { id: 'C0003300', st: 'cancelled', type: 'Private IP', svc: '14612715', pvc: '5810231', vpn: 'SPRINKLEDOODLES215', vrf: 'V457196:Riverton Ltd', addr: '2 Mill Lane, Riverton 40127', port: 10, cur: 0, car: 64 },
  { id: 'C0004472', st: 'cancelled', type: 'Private IP', svc: '14612511', pvc: '5810102', vpn: 'SPRINKLEDOODLES215', vrf: 'V457197:Riverton Ltd', addr: '22 Dock St, Riverton 40132', port: 10, cur: 0, car: 64 },
  { id: 'C0004519', st: 'cancelled', type: 'Ethernet', svc: '14612530', pvc: '5810133', vpn: 'SPRINKLEDOODLES215', vrf: 'V457197:Riverton Ltd', addr: '9 Quarry Rd, Riverton 40133', port: 10, cur: 0, car: 64 },
]
const ORDERS = [
  { no: '3265935', sid: 'SI-14612467', c: 'C0001320', st: 'Completed', created: '2026/02/05 16:35', sched: '-', speed: '10 Mbps', type: 'Bandwidth change' },
  { no: '3265923', sid: 'SI-14612511', c: 'C0004472', st: 'Failed', created: '2026/02/03 11:12', sched: '2026/02/04 09:00', speed: '10 Mbps', type: 'Bandwidth change' },
  { no: '3265811', sid: 'SI-14612530', c: 'C0004519', st: 'Completed', created: '2026/01/28 09:40', sched: '-', speed: '50 Mbps', type: 'Bandwidth change' },
  { no: '3265702', sid: 'SI-14612588', c: 'C0002974', st: 'Completed', created: '2026/01/20 14:05', sched: '-', speed: '20 Mbps', type: 'Site activation' },
]
const SPEEDS = [1, 2, 4, 5, 6, 8, 9, 10, 20, 50, 100]
const CARS = [64, 128, 256, 512, 768, 1000]
const byId = id => CIRCUITS.find(c => c.id === id)
const over = () => CIRCUITS.filter(c => c.st === 'active' && c.cur / c.port >= .8)
const count = st => CIRCUITS.filter(c => (st === 'completed' ? c.st === 'active' : c.st === st)).length

/* ---------- activation script ---------- */
const GROUPS = [
  { g: 'Configure Router', node: 0, subs: [] },
  { g: 'Network Interface Device', node: 1, subs: ['Check EVC Status', 'Check EVC Statistics', 'Check Subscriber Status'] },
  { g: 'Provider Edge', node: 2, subs: ['Check Interface', 'Check Connectivity', 'Check Routing'] },
  { g: 'Confirm Activation', node: 3, subs: [] },
]
const CHECKS = [
  { g: 1, t: 'Check EVC Status', ok: 'The virtual circuit answers.', log: '########################################################\nWorkFlow: Check EVC Status - Subflow: ImpPing started\n########################################################\n\n- PingResponse: PING 1024 data bytes\n1032 bytes from NID-RIV-0268.example.net (10.163.204.21): icmp_seq=1 time=14.1 ms\n1032 bytes from NID-RIV-0268.example.net (10.163.204.21): icmp_seq=2 time=13.0 ms\n1032 bytes from NID-RIV-0268.example.net (10.163.204.21): icmp_seq=3 time=11.7 ms\n--- Statistics: 5 packets transmitted, 5 packets received,\n0% packet loss, round-trip (ms) min/avg/max = 11.7/13.1/14.1\n\n########################################################\nWorkFlow: Check EVC Status - Subflow: ImpPing success\n########################################################' },
  { g: 1, t: 'Check EVC Statistics', ok: 'Traffic counters are moving.', log: 'RxBytesMin: 291772037460\nRxPacketsAvg: 390861543.500000\nRxPacketsDelta: 325\nRxPacketsMax: 390861706\nRxPacketsMin: 390861381\nTxBytesAvg: 44982847249.500000\nTxBytesDelta: 105321\nTxBytesMax: 1449892899910\nTxBytesMin: 144982794589\nTxPacketsAvg: 294731997.000000\nTxPacketsDelta: 238\nTxPacketsMax: 294732116\nTxPacketsMin: 294731878\n\n########################################################\nWorkflow: Check EVC Statistics - Subflow: TrafficCounters success\n########################################################' },
  { g: 1, t: 'Check Subscriber Status', ok: 'The port is up.', log: 'BenchmarkStateAdmin: Not Available\nBenchmarkStateOper: Not Available\nDuplexAdmin: full\nDuplexAdvertisedAdmin: Not Available\nDuplexOper: full\nSpeedAdmin: 100 Mbps\nSpeedOper: 100 Mbps\nInnerVlanId: 100-299\nInnerVlanType: Ranged\n\n########################################################\nWorkflow: Check Subscriber Status - Subflow: Configuration success\n########################################################' },
  { g: 2, t: 'Check Interface', ok: 'The interface is up.', log: 'Flags: Up SNMP-Traps 0x4000 VLAN-Tag | 0x8100.80 0x8100.200 1\nEncapsulation: ENET2\nInterface set: xe-5/0/9 OTag=80\nInput packets: 955272\nOutput packets: 932314\nProtocol inet, MTU: 1500\nMax nh cache: 75000, New hold nh limit: 75000, Curr nh cnt: 1\nCurr new hold cnt: 0, NH drop cnt: 0\nAddresses, Flags: Is-Preferred Is-Primary\nDestination: 10.163.204.236/30, Local: 10.163.204.237\nBroadcast: 10.163.204.239\nProtocol multiservice, MTU: Unlimited\n\n########################################################\nWorkflow: Check Interface: success\n########################################################' },
  { g: 2, t: 'Check Connectivity', ok: 'The site is reachable.', log: 'Check Connectivity started\nResponse after Check, Connectivity execution:\nPING 10.163.204.238 (10.163.204.238): 56 data bytes\n64 bytes from 10.163.204.238: icmp_seq=0 ttl=64 time=2.625 ms\n64 bytes from 10.163.204.238: icmp_seq=1 ttl=64 time=2.638 ms\n64 bytes from 10.163.204.238: icmp_seq=2 ttl=64 time=2.719 ms\n64 bytes from 10.163.204.238: icmp_seq=3 ttl=64 time=2.698 ms\n64 bytes from 10.163.204.238: icmp_seq=4 ttl=64 time=2.727 ms\n\n--- 10.163.204.238 ping statistics ---\n5 packets transmitted, 5 packets received, 0% packet loss\nround-trip min/avg/max/stddev = 2.625/2.681/2.727/0.042 ms\n\nCheck Connectivity Success' },
  { g: 2, t: 'Check Routing', ok: 'Routes are exchanged.', fail: 'Check Routing Failed!', log: 'Group: RIV-0705-Core IPv4 Routing-Instance. RIV0705-Core\nForwarding routing-instance: RIV0705-Core\nType: External    State: Established    Flags: <Sync>\nLast State: EstabSynt\nLast Event: RecvKeepAlive\nLast Error: Hold Timer Expired Error\nExport: [ redistribute static direct deny-as-65000 ]\nOptions: <Preference LocalAddress HoldTime AddressFamily PeerAS Rib-group Refresh>\nHoldtime: 90   Preference: 170\nNumber of flaps: 5\nLast flap event: RecvNotify\nError: Hold Timer Expired Error (sent 4, recv 0)\nError: Cease (sent 0, recv 1)\nPeer ID: 10.10.101.254   Local ID: 10.163.204.237\nActive Holdtime: 90   Keepalive Interval: 30\nGroup index: 437   Peer index: 4   SNMP index: 1217' },
]

/* ---------- state ---------- */
const S = {
  view: 'home', menu: false, notif: false, push: false, wn: true, tour: 0,
  cid: 'C0008580', tab: 'overview', filter: 'all', q: '', banner: '', toast: '',
  act: null, mod: null, confirm: false, chat: null, helpQ: '', helpOpen: false, helpRes: '',
  unit: 'Kbps', series: { in: true, eg: true }, month: 'January 2026', newOrder: null, nOrders: 0,
}
let toastT
const toast = t => { S.toast = t; render(); clearTimeout(toastT); toastT = setTimeout(() => { S.toast = ''; render() }, 2200) }
const go = (view, o = {}) => { Object.assign(S, { view, menu: false, notif: false }, o); render(); window.scrollTo(0, 0) }

/* ---------- pieces ---------- */
const status = c => `<span class="st ${c.st}">${c.st === 'active' ? 'Active' : c.st === 'pending' ? 'Pending' : 'Cancelled'}</span>`
function chrome() {
  return `
  <div class="util"><span>Wireless</span><b>Wired</b><span class="sp"></span><span>Support</span><span>Stores</span><span>Great Britain - EN</span></div>
  <header class="hdr">
    <span class="brand"><i aria-hidden="true"></i>Vertex</span>
    <nav class="nav" aria-label="Portal" id="topnav">
      <button data-a="noop">Billing</button><button data-a="noop">Service</button><button data-a="noop">Orders</button><button data-a="noop">Repairs</button>
      <button data-a="menu" aria-expanded="${S.menu}" id="pt">Product Tools</button><button data-a="noop">Secure Messaging</button>
    </nav>
    <div class="hic"><button data-a="menu" aria-label="All product tools" id="bento">${I('bento')}</button><button data-a="notif" aria-label="Notifications" id="bell">${I('bell')}<span class="dot"></span></button><button aria-label="Search" data-a="noop">${I('search')}</button><button aria-label="Account" data-a="noop">${I('user')}</button></div>
    ${S.menu ? mega() : ''}
  </header>
  ${S.view !== 'home' ? `<nav class="sub" aria-label="Dynamic Network Manager"><strong>Dynamic Network Manager</strong>
    ${[['dash', 'Dashboard'], ['circuits', 'Network Products'], ['orders', 'DNM Orders'], ['reports', 'Reports'], ['help', 'Help & Support']].map(([v, l]) => `<button data-go="${v}" ${S.view === v ? 'aria-current="page"' : ''}>${l}</button>`).join('')}
    ${S.view === 'dash' ? '<button class="short" data-a="shortcuts">Shortcuts</button>' : ''}</nav>` : ''}`
}
function mega() {
  const mi = (l, more, o = '') => `<button class="mi" ${o || 'data-a="noop"'}><span>${l}</span>${more ? '<span>›</span>' : ''}</button>`
  return `<div class="mega" role="menu" id="mega">
    <div class="col"><h4>Product Tools</h4>
      ${mi('Network Management', 1, 'aria-current="true"')}${mi('Network Reporting', 1)}${mi('View All Product Tools')}${mi('Request Access')}</div>
    <div class="col"><h4>Network Management</h4>
      ${mi('Application Assurance - Internet', 1)}${mi('Application Assurance - PIP', 1)}${mi('Dynamic Network Manager', 0, 'aria-current="true"')}${mi('Hosted IVR Feature Manager')}${mi('Manage Custom Notifications')}${mi('Mobile Workforce Manager', 1)}${mi('Voice over IP (IAC-Admin)', 1)}</div>
    <div class="col"><h4>Dynamic Network Manager</h4>
      <button class="mi" data-go="dash" id="mega-dash">Dashboard</button>
      <button class="mi" data-go="circuits" data-f="pending">Start Activation</button>
      <button class="mi" data-go="circuits" data-c="C0001320" data-t="bw">View Bandwidth Utilization</button>
      <button class="mi" data-go="orders">DNM Orders</button>
      <button class="mi" data-go="reports">Reports</button></div>
    <button class="mx" data-a="menu" aria-label="Close menu">${I('x')}</button>
  </div>`
}
const notifs = () => [
  count('pending') && { t: `${count('pending')} circuits are waiting for activation`, d: 'The oldest is overdue by 5 days.', go: 'circuits', f: 'pending' },
  ...over().map(c => ({ t: `${c.id} is at ${Math.round(c.cur / c.port * 100)}% of its port speed`, d: 'Consider raising its bandwidth.', go: 'circuits', c: c.id, tab: 'bw' })),
  { t: 'Order 3265923 failed', d: 'Bandwidth change on C0004472.', go: 'orders' },
].filter(Boolean)
function notifPanel() {
  return `<div class="panel" role="dialog" aria-label="Notifications"><div class="ph">Alerts and notifications<span class="sp"></span><button class="icb" data-a="notif" aria-label="Close">${I('x')}</button></div>
  <ul>${notifs().map(n => `<li><button data-go="${n.go}" ${n.f ? `data-f="${n.f}"` : ''} ${n.c ? `data-c="${n.c}"` : ''} ${n.tab ? `data-t="${n.tab}"` : ''}><i></i><span><b>${n.t}</b><br><span class="k">${n.d}</span></span></button></li>`).join('')}</ul></div>`
}

/* ---------- views ---------- */
function home() {
  const parts = [[7204, '#4FA9DE', 'Install'], [284, '#F2A68A', 'Move'], [1096, '#F5B82E', 'Change'], [604, '#36B37E', 'Disconnect'], [5, '#D52B1E', 'New']]
  const recent = [['208392271', 'Vertex VoIP', 'Order Validation'], ['1196228', 'Access|Private IP (PIP)| WAN Analysis Reporting| Access|Private IP (PIP)|WAN Analysis Reporting', 'Saved'], ['208392271', 'Access|Internet Dedicated Services', 'Pending Review']]
  const links = ['Create new order', 'Change service', 'Move service', 'Disconnect service', 'Create service / change request', 'Manage requests', 'View order status']
  return `<main class="portal">
    ${S.banner ? bannerHtml() : ''}
    <section class="pwel"><h1>Welcome Tim!</h1>
      <div class="pwel-c"><h2>Vertex Enterprise Digital Assistant</h2><p>Click ‘Chat with us’ on the bottom right-hand corner to inquire about specific billing, orders, and repairs related requests.</p></div>
      <img src="welcome-photo.webp" alt=""></section>
    <section class="ptiles">
      <div class="pt dark"><h2><span class="grip" aria-hidden="true">⠿</span>Orders</h2>
        <ul>${links.map(l => `<li><button data-a="noop">${l}</button></li>`).join('')}<li><button data-go="orders">Dynamic Network Manager orders</button></li></ul>
        <button class="go" data-a="noop">Go to orders ›</button></div>
      <div class="pt"><h2>Recent orders</h2>
        <ul class="ro">${recent.map(([n, d, st]) => `<li><button class="link" data-a="noop">${n}</button><span>${d}</span><b>${st}</b><span class="k">Order date: Jan 18, 2026</span></li>`).join('')}</ul>
        <button class="go" data-a="noop">View all ›</button></div>
      <div class="pt"><h2>Orders by type</h2>${ringSvg(parts, 9193)}
        <div class="plegend">${parts.map(([v, c, l]) => `<span style="border-color:${c}"><b>${v}</b>${l}</span>`).join('')}</div></div>
      <div class="pt"><h2>Action required</h2><p class="k">Total actions: <b>180</b></p>
        <div class="ar"><span class="ari">${I('box')}</span><span><b>106</b><span class="k">Verify Order</span></span></div>
        <div class="ar"><span class="ari">${I('cal')}</span><span><b>74</b><span class="k">Saved Order</span></span></div></div>
    </section></main>`
}
const bannerHtml = () => `<div class="banner" role="status">${I('check')}<span>${S.banner}</span><button data-a="unbanner" aria-label="Dismiss">${I('x')}</button></div>`
const ringSvg = (parts, total) => {
  const sum = parts.reduce((a, p) => a + p[0], 0), R = 52, C = 66
  let a0 = -Math.PI / 2
  const arcs = parts.map(([v, col, , go]) => {
    const a1 = a0 + (v / sum) * Math.PI * 2, large = a1 - a0 > Math.PI ? 1 : 0
    const d = `M ${C + R * Math.cos(a0)} ${C + R * Math.sin(a0)} A ${R} ${R} 0 ${large} 1 ${C + R * Math.cos(a1 - .02)} ${C + R * Math.sin(a1 - .02)}`
    a0 = a1
    return `<path d="${d}" stroke="${col}" stroke-width="14" fill="none" ${go || ''}><title>${v}</title></path>`
  }).join('')
  return `<div class="donut"><svg viewBox="0 0 132 132">${arcs}</svg><div class="c"><b>${total}</b><span class="k">Total</span></div></div>`
}
const legendHtml = parts => `<div class="legend">${parts.map(([v, col, l, go]) => `<button style="border-color:${col}" ${go || ''}><b>${v}</b>${l}</button>`).join('')}</div>`
const calIcon = I('cal')
function dash() {
  const pend = CIRCUITS.filter(c => c.st === 'pending'), hot = over()
  const cs = [[count('completed'), 'var(--green)', 'Completed', 'data-go="circuits" data-f="active"'], [count('pending'), 'var(--amber)', 'Pending Activation', 'data-go="circuits" data-f="pending"'], [count('cancelled'), '#2b2d33', 'Cancelled', 'data-go="circuits" data-f="cancelled"']]
  const bw = [[14, '#2b2d33', 'Under utilization', ''], [3, 'var(--amber)', 'Optimum utilization', ''], [35, 'var(--red)', 'Over utilization', '']]
  const od = [[70, 'var(--green)', 'Completed', ''], [20, 'var(--amber)', 'In Progress', ''], [50, '#ed7000', 'Failed', '']]
  const pick = (id, ph) => `<label class="selbox"><input id="${id}" list="cl" placeholder="${ph}" style="border:0;outline:none;flex:1;font-size:15px;min-width:0" value="${id === 'dq' ? S.q : ''}">${I('back').replace('M19 12H5M11 6l-6 6 6 6', 'M6 9l6 6 6-6')}</label>`
  const rows = [['3265935', 'C0108468', 'LG', 'Completed'], ['328437', 'C0176838', 'LG', 'Failed'], ['3235482', 'C013900', 'DBW', 'Completed'], ['3265935', 'WOW31374', 'DBW', 'Failed'], ['3247896', 'UDE204928', 'DBW', 'Failed']]
  const rep = [['DNM Order Summary for PIP', 'Download all order status reports', 'Show reports'], ['Network Transit Delay', 'Download all network transit delays', 'View details'], ['Utilization Report', 'Download all network transit delays', 'View report']]
  return `<main>${S.banner ? bannerHtml() : ''}
    <datalist id="cl">${CIRCUITS.map(c => `<option value="${c.id}">`).join('')}</datalist>
    <div class="sec" style="margin-top:24px"><h1 class="dash-title">Service Activation</h1><div class="row">${pick('dq', 'Type here')}<button class="btn" style="height:48px;padding:0 44px;font-size:17px" data-go="circuits" data-f="all">View All</button></div></div>
    <div class="dash-row"><div><h3>Circuit Status</h3>${ringSvg(cs, CIRCUITS.length)}${legendHtml(cs)}</div>
      ${pend.slice(0, 3).map(c => `<div><div class="row"><span class="cid">${c.id}</span><span class="sp"></span><span class="ovd">Activation overdue</span></div>
        <div class="row"><span class="st pending" style="font-size:15px"><span style="color:var(--ink)">Pending Activation</span></span><span class="sp"></span><span class="days">${c.due} days</span></div>
        <span class="vl">VPN:</span><span>${c.vpn}</span><span class="vl">VPN Address:</span><span>${c.addr}</span>
        <div class="cardfoot"><button class="btn p" style="height:38px" data-a="activate" data-c="${c.id}">Activate</button></div></div>`).join('') || '<div style="grid-column:span 3;justify-content:center"><b>Every circuit is active.</b><span class="k">New circuits waiting for activation will appear here.</span></div>'}
    </div>
    <div class="sec" style="margin-top:56px"><h1 class="dash-title">Bandwidth Utilization</h1><div class="row">${pick('dq2', 'Type here')}<button class="btn" style="height:48px;padding:0 44px;font-size:17px" data-go="circuits" data-c="C0001320" data-t="bw">View All</button></div></div>
    <div class="dash-row"><div><div class="row"><h3>Utilization</h3><span class="sp"></span><span class="cal">Mar, 2022 ${calIcon}</span></div>${ringSvg([...bw].reverse(), 52)}${legendHtml(bw)}</div>
      ${hot.slice(0, 3).map(c => { const p = Math.round(c.cur / c.port * 100); return `<div><div class="row"><span class="cid">${c.id}</span><span class="sp"></span><span class="ovd">Over utilized</span></div>
        <div class="row"><span class="st active" style="font-size:15px"><span style="color:var(--ink)">Active</span></span><span class="sp"></span><span class="days">${p}%</span></div>
        <span class="vl">VPN:</span><span>${c.vpn}</span><span class="vl">VPN Address:</span><span>${c.addr}</span>
        <div class="cardfoot"><button class="btn p" style="height:38px" data-a="modify" data-c="${c.id}">Modify bandwidth</button></div></div>` }).join('')}
    </div>
    <div class="sec" style="margin-top:56px"><h1 class="dash-title">DNM Order Status</h1><div class="row"><button class="btn" style="height:48px;padding:0 44px;font-size:17px" data-go="orders">View Orders</button></div></div>
    <div class="dash-row"><div><div class="row"><h3>Order Status</h3></div><span class="cal" style="margin-top:-2px">Dec. 27, 2019 ${calIcon}</span>${ringSvg(od, 140)}${legendHtml(od)}</div>
      <div class="tbl"><table class="ot"><thead><tr><th>Order ID</th><th>Circuit ID</th><th>Date of creation</th><th>Order type</th><th>Change type</th><th>Status</th></tr></thead><tbody>
        ${rows.map(r => `<tr><td><button class="link" data-go="orders">${r[0]}</button></td><td>${r[1]}</td><td>2021/10/05 16:35:06 GMT</td><td>${r[2]}</td><td>Admin Status</td><td>${r[3]}</td></tr>`).join('')}</tbody></table></div>
    </div>
    <div class="sec" style="margin-top:56px"><h1 class="dash-title">Reports</h1><div class="row"><button class="icb" aria-label="Previous reports" data-a="noop">${I('back')}</button><button class="icb" aria-label="Next reports" data-a="noop" style="transform:scaleX(-1)">${I('back')}</button></div></div>
    <div class="repgrid"><div><p>Get DNM Order Summary, Network Transit Delay and many more reports.</p><button class="btn" style="height:44px;padding:0 40px;margin-top:20px" data-go="reports">View All</button></div>
      ${rep.map(r => `<div class="rcard"><span class="ico">${I('check')}</span><h3>${r[0]}</h3><p>${r[1]}</p><button class="link" data-a="dl">${r[2]} ›</button></div>`).join('')}</div>
    <button class="chatpill" data-a="chat">Chat with us</button></main>`
}
function circuits() {
  const list = CIRCUITS.filter(c => S.filter === 'all' || c.st === S.filter)
  if (!list.find(c => c.id === S.cid) && list[0]) S.cid = list[0].id
  const c = byId(S.cid)
  return `<main>${S.banner ? bannerHtml() : ''}
    <div class="crumb"><button data-go="dash" aria-label="Back to dashboard">${I('back')}</button><h1>Circuits</h1></div>
    <div class="split">
      <div class="list"><div class="filt"><label class="sr" for="cf" style="position:absolute;left:-9999px">Filter circuits</label>
        <select id="cf">${[['all', 'All circuits'], ['pending', 'Pending activation'], ['active', 'Active'], ['cancelled', 'Cancelled']].map(([v, l]) => `<option value="${v}" ${S.filter === v ? 'selected' : ''}>${l}</option>`).join('')}</select>
        <button class="icb" aria-label="More filters" data-a="noop">${I('filter')}</button></div>
        <div class="items">${list.map(x => `<button class="it" data-cid="${x.id}" aria-current="${x.id === S.cid}"><b>${x.id}</b>${status(x)}</button>`).join('')}</div></div>
      ${c ? `<section class="detail" aria-label="Circuit ${c.id}">
        <div class="dhead"><h2>Circuit ${c.id}</h2>${c.st === 'pending' ? '<span class="st pending">Activation Pending</span>' : status(c)}<span class="sp"></span>
          <button class="row" style="font-size:15px" data-a="noop">${I('ext')}View details in DNM</button>
          ${c.st === 'pending' ? `<button class="btn p" data-a="activate" data-c="${c.id}">Start activation</button>` : c.st === 'active' ? `<button class="btn p" data-a="modify" data-c="${c.id}">Modify bandwidth</button>` : ''}</div>
        <div class="tabs" role="tablist">${[['overview', 'Overview'], ['bw', 'Bandwidth utilisation'], ['orders', 'Orders'], ['reports', 'Reports']].map(([k, l]) => `<button role="tab" data-tab="${k}" aria-selected="${S.tab === k}">${l}</button>`).join('')}</div>
        ${S.tab === 'overview' ? overview(c) : S.tab === 'bw' ? bandwidth(c) : S.tab === 'orders' ? ordersTable(ORDERS.filter(o => o.c === c.id)) : reports()}
      </section>` : ''}
    </div></main>`
}
const overview = c => `<dl class="facts">
  <div><dt>Activation Status</dt><dd>${c.st === 'pending' ? `<span class="st failed">Pending</span> | Overdue by ${c.due} Days` : c.st === 'active' ? '<span class="st active">Active</span>' : '<span class="st cancelled">Cancelled</span>'}</dd></div>
  <div><dt>PVC</dt><dd>${c.pvc}</dd></div><div><dt>VPN Address</dt><dd>${c.addr}</dd></div>
  <div><dt>Circuit type</dt><dd>${c.type}</dd></div><div><dt>VPN</dt><dd>${c.vpn}</dd></div><div></div>
  <div><dt>Service ID</dt><dd>${c.svc}</dd></div><div><dt>VRF Name</dt><dd>${c.vrf}</dd></div></dl>`
function series(seed, n, base, amp) { let x = seed; return Array.from({ length: n }, (_, i) => { x = (x * 9301 + 49297) % 233280; return Math.max(0, base + amp * Math.sin(i / 2.2 + seed) + (x / 233280 - .5) * amp * 1.4) }) }
function bandwidth(c) {
  if (c.st !== 'active') return '<p class="muted">Utilisation appears once the circuit is active.</p>'
  const n = 31, W = 640, H = 220, pad = 28
  const k = S.unit === 'Kbps' ? 1000 : 1, max = c.port * k
  const a = series(c.svc.length + +c.svc.slice(-2), n, c.cur * .7 * k, c.cur * .5 * k), b = series(+c.svc.slice(-3), n, c.cur * .3 * k, c.cur * .25 * k)
  const xs = i => pad + i * (W - pad * 2) / (n - 1), ys = v => H - pad - Math.min(v, max) / max * (H - pad * 2)
  const line = (arr, cls) => `<polyline class="${cls}" fill="none" stroke-width="2" points="${arr.map((v, i) => `${xs(i)},${ys(v)}`).join(' ')}"/>`
  return `<div class="util-grid"><dl>
    <div><dt>${c.id}</dt></div><div><dt>Service ID</dt><dd>${c.svc}</dd></div><div><dt>Circuit type</dt><dd>${c.type}</dd></div>
    <div><dt>Port speed</dt><dd>${c.port} Mbps</dd></div><div><dt>Current use</dt><dd>${c.cur} Mbps</dd></div><div><dt>EF real-time CAR</dt><dd>${c.car} kbps</dd></div>
    <div><dt>Entitlement</dt><dd class="chips"><span>DC</span><span>DP</span><span>LG</span></dd></div></dl>
    <div><div class="chart-tools"><h3>Bandwidth utilisation</h3><span class="seg">${['Kbps', 'Mbps'].map(u => `<button data-unit="${u}" aria-pressed="${S.unit === u}">${u}</button>`).join('')}</span><span class="sp"></span>
      <label class="field" style="flex-direction:row;align-items:center">${I('cal')}<select id="mo">${['January 2026', 'February 2026', 'March 2026'].map(m => `<option ${S.month === m ? 'selected' : ''}>${m}</option>`).join('')}</select></label>
      <button class="link row" data-a="dl">${I('dl')}Export</button></div>
      <svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Ingress and egress use over ${S.month}">
        <g class="grid">${[0, .25, .5, .75, 1].map(f => `<line x1="${pad}" x2="${W - pad}" y1="${ys(max * f)}" y2="${ys(max * f)}"/><text x="2" y="${ys(max * f) + 3}">${Math.round(max * f)}</text>`).join('')}</g>
        ${[1, 5, 10, 15, 20, 25, 31].map(d => `<text x="${xs(d - 1) - 4}" y="${H - 8}">${d}</text>`).join('')}
        ${S.series.in ? line(a, 'in') : ''}${S.series.eg ? line(b, 'eg') : ''}</svg>
      <input type="range" class="scrub" min="1" max="31" value="1" aria-label="Scrub through the month">
      <div class="leg"><span class="k">Capacity: ${c.port * 1000} kbps</span><span class="sp"></span>
        <label><input type="checkbox" data-ser="in" ${S.series.in ? 'checked' : ''}><i style="background:var(--ingress)"></i>Ingress speed</label>
        <label><input type="checkbox" data-ser="eg" ${S.series.eg ? 'checked' : ''}><i style="background:var(--egress)"></i>Egress speed</label></div></div></div>`
}
function ordersTable(rows, search) {
  const all = [...(S.newOrder ? [S.newOrder] : []), ...rows].filter(o => !search || o.no.includes(search) || o.c.includes(search) || o.sid.includes(search))
  return all.length ? `<table class="t"><thead><tr><th>Order number</th><th>Service instance ID</th><th>Circuit</th><th>Status</th><th>Created</th><th>Scheduled</th><th>Port speed</th><th>Type</th></tr></thead>
  <tbody>${all.filter(o => !rows.length || rows.includes(o) || o === S.newOrder && (S.view === 'orders' || o.c === S.cid)).map(o => `<tr class="${o === S.newOrder ? 'new' : ''}"><td><b>${o.no}</b></td><td>${o.sid}</td><td>${o.c}</td><td><span class="st ${o.st === 'Failed' ? 'failed' : o.st === 'Completed' ? 'active' : 'pending'}">${o.st}</span>${o.st === 'Failed' ? ` <button class="link" data-a="chat">Get help</button>` : ''}</td><td>${o.created}</td><td>${o.sched}</td><td>${o.speed}</td><td>${o.type}</td></tr>`).join('')}</tbody></table>`
    : '<p class="muted">No orders for this circuit yet.</p>'
}
const reports = () => `<table class="t"><thead><tr><th>Report</th><th>Covers</th><th></th></tr></thead><tbody>
  ${[['Order summary', 'Every DNM order and its status'], ['Network transit delay', 'Latency across your sites'], ['Utilisation report', 'Use against port speed, per circuit']].map(([a, b]) => `<tr><td><b>${a}</b></td><td>${b}</td><td style="text-align:right"><button class="link row" data-a="dl">${I('dl')}Download</button></td></tr>`).join('')}</tbody></table>`
function orders() {
  return `<main>${S.banner ? bannerHtml() : ''}<div class="sec"><h1>DNM orders</h1><label class="search">${I('search')}<input id="oq" placeholder="Search by order number, circuit or service ID" value="${S.oq || ''}"></label></div>
  <div class="card" style="padding:20px">${ordersTable(ORDERS, S.oq)}</div></main>`
}
function reportsView() { return `<main><div class="sec"><h1>Reports</h1></div><div class="card" style="padding:20px">${reports()}</div></main>` }
const HELPQ = ['How do I activate a service?', 'How do I modify bandwidth?', 'How do I configure my router?', 'Why did my activation fail?', 'How do I cancel an activation?']
function help() {
  const res = S.helpRes
  return `<main><div class="helphero"><h1>How can we help you?</h1>
    <form class="hs" id="hf" autocomplete="off"><label class="search">${I('search')}<input id="hq" placeholder="Type your question about Dynamic Network Manager" value="${S.helpQ}"></label><button class="btn p" type="submit">Search</button>
    ${S.helpOpen && S.helpQ ? `<div class="sugg" role="listbox">${HELPQ.filter(q => q.toLowerCase().includes(S.helpQ.toLowerCase().slice(0, 12))).map(q => `<button type="button" role="option" data-hq="${q}">${q}</button>`).join('') || '<button type="button" data-hq="How do I activate a service?">How do I activate a service?</button>'}</div>` : ''}</form></div>
    ${res ? `<div class="results"><div>${['All results', 'Quick guides', 'Welcome kit', 'Videos and tutorials', 'Frequently asked questions'].map(x => `<label><input type="checkbox" checked>${x}</label>`).join('')}</div>
      <div><p class="k">Results for “${res}”</p>
        <h3>Five easy steps to activate a service</h3><p class="muted">Configure your router with the details shown in the activation window, then run the tests. Device and provider edge checks run on their own, and you confirm once your router passes traffic.</p>
        <h3>Getting started with Dynamic Network Manager</h3><p class="muted">Welcome kits, user manuals and guides for every function.</p>
        <h3>Video: activating a circuit</h3><p class="muted">A five minute walk through, from the dashboard to a confirmed activation.</p>
        <div class="row" style="margin-top:20px"><span class="muted">Didn’t find it?</span><button class="btn sm" data-a="chat">Chat with us</button></div></div></div>`
    : `<div class="sec"><h2>Quick guide</h2><button class="btn sm" data-a="chat">${I('chat')}Chat with us</button></div>
    <div class="guides"><div><h3>Top guide</h3><p style="margin-top:auto;font-size:13px">Quick answers to the questions asked most.</p></div>
      <div><h3>How to activate a service?</h3><ol><li>Configure the router</li><li>Review configuration and circuit validation</li><li>Run tests and check the status</li><li>Get support if a test fails</li></ol></div>
      <div><h3>How to configure your router?</h3><ol><li>Place your router</li><li>Configure the gateway</li><li>Connect the gateway to the router</li><li>Change the admin password</li></ol></div>
      <div><h3>How to modify bandwidth?</h3><ol><li>Find the circuit</li><li>Review its utilisation</li><li>Change port speed or EF real-time CAR</li><li>Submit, or schedule for later</li></ol></div></div>`}</main>`
}

/* ---------- activation window ---------- */
function activationModal() {
  const A = S.act, c = byId(A.cid)
  const nodeState = i => A.done ? 'done' : A.err && i === 2 ? 'err' : i < A.group ? 'done' : i === A.group ? 'now' : ''
  const ring = (state, label) => `<span class="ring ${state}">${state === 'done' ? '✓' : state === 'err' ? '!' : ''}</span>${label}`
  const subState = (gi, si) => { const idx = CHECKS.findIndex(x => x.g === gi && x.t === GROUPS[gi].subs[si]); return A.passed.includes(idx) || (A.cur === idx && A.shown && !A.err) ? 'done' : A.err && A.cur === idx ? 'err' : A.cur === idx && A.running ? 'run' : A.cur === idx ? 'now' : '' }
  const nodes = [['router', 'Router', ''], ['box', 'NID', 'CISCO · CISCO_MX960'], ['box', 'PE', 'JUNIPER · JUNIPER_MX960'], ['net', 'Provider Network', '']]
  return `<div class="scrim"></div><div class="modal" role="dialog" aria-modal="true" aria-labelledby="ah">
    <div class="mhead"><h2 id="ah">Activate Circuit ${c.id}</h2><button class="icb" data-a="minimise" aria-label="Minimise and keep working">${I('min')}</button><button class="icb" data-a="closeact" aria-label="Close">${I('x')}</button></div>
    <div class="topo" aria-label="Network path">${nodes.map(([ic, t, s], i) => `${i ? `<span class="wire ${nodeState(i) === 'done' || nodeState(i - 1) === 'done' && nodeState(i) ? 'done' : ''}"></span>` : ''}<div class="node ${nodeState(i)}">${I(ic)}<span>${t}${s ? `<small>${s}</small>` : ''}</span></div>`).join('')}
      <button class="link ns" data-a="netset">Network Settings</button></div>
    <div class="mbody" style="position:relative">
      <div class="steps" aria-label="Activation steps"><span class="k" style="margin-bottom:6px">Activation steps</span>
        ${GROUPS.map((g, gi) => `<div class="g">${ring(A.done || gi < A.group ? 'done' : A.err && gi === 2 ? 'err' : gi === A.group ? 'now' : '', g.g)}</div>${g.subs.map((s, si) => `<div class="s">${ring(subState(gi, si), s)}</div>`).join('')}`).join('')}
        <div class="foot"><button class="link" style="text-align:left" data-a="helpdoc">Help documentation</button><button class="link" style="text-align:left" data-a="chat">Support</button></div></div>
      <div class="pane">${pane(A, c)}</div>
      ${A.side ? `<aside class="side" aria-label="Network settings"><div class="row"><h3>Network Settings</h3><span class="sp"></span><button class="icb" data-a="netset" aria-label="Close">${I('x')}</button></div>
        <p class="k" style="margin-top:12px;font-weight:600;color:var(--ink)">Provider Edge Settings</p><p class="k" style="margin-top:8px;border-top:1px solid var(--ink);padding-top:6px">General Interface Configuration</p>
        <dl><dt>Router Name</dt><dd>9O4XE01</dd><dt>Router Type</dt><dd>JUNIPER_MX</dd><dt>Access Type</dt><dd>ETH10Gig</dd><dt>Interface Name</dt><dd>xe-7/0/11.502</dd><dt>Encapsulation</dt><dd>ETHERNET</dd><dt>IPv4 Address / Prefix</dt><dd>147.225.117.93 / 30</dd><dt>Routing Protocol</dt><dd>BGP</dd><dt>IPv4 MTU</dt><dd>-</dd></dl>
        <p class="k" style="margin-top:14px">Shape Adjustment for Ethernet</p><div class="prog" style="margin-top:4px"><i style="width:94%"></i></div><p class="k" style="margin-top:2px">94%</p>
        <p class="k" style="margin-top:14px;border-top:1px solid var(--ink);padding-top:6px">General Interface Configuration</p>
        <dl><dt>VRF Name</dt><dd>V457192:Riverton Ltd</dd><dt>Topology</dt><dd>HUB</dd><dt>Max Routes</dt><dd>2500</dd><dt>Max Path</dt><dd>0</dd></dl></aside>` : ''}
    </div></div>`
}
const CHK_HEAD = { 1: 'Network Interface Device Activation', 2: 'Provider Edge Activation' }
const CHK_SUB = ['Check Ethernet Virtual Circuit Status', 'Check Ethernet Virtual Circuit Statistics', 'Check Subscriber Status', 'Check Interface', 'Check Connectivity', 'Check Routing']
const nidcfg = () => `<div class="nidcfg"><b>NID Subscriber Port Configuration</b>
  <div class="g2"><div><span>Admin Port State</span><label><input type="radio" checked disabled> Up</label> <label><input type="radio" disabled> Down</label></div>
  <div><span>Auto Negotiation</span><label><input type="radio" checked disabled> Enable</label> <label><input type="radio" disabled> Disable</label></div>
  <div><span>Vlan loopback</span><label><input type="radio" checked disabled> Up</label> <label><input type="radio" disabled> Down</label></div>
  <div><span>Loopback Vlan id</span>-</div>
  <div><span>Speed</span><select disabled><option>100</option></select></div><div><span>Duplex</span><select disabled><option>fullDuplex</option></select></div></div>
  <div class="row" style="margin-top:14px"><button class="btn sm" disabled>Update</button><button class="btn sm" disabled>Retest</button></div></div>`
function pane(A, c) {
  if (A.group === 0) return `<h3>Configure Router</h3><p class="k">Use below details to configure your router. Confirm once completed and tests will start running.</p>
    ${[['Configure Static Routers', 5, [['Location', 'Riverton'], ['Your Routing Protocol is Configured to', 'STATIC'], ['CE IP Address', '204.148.171.214/30'], ['Description', '-'], ['Interface ID', 'ge-0/0/8'], ['Should be in the router', '-'], ['To be removed from the router', '-']]],
      ['Customer Edge Settings', 3, [['Address / Prefix', '-'], ['Layer 2 Encapsulation', '-'], ['Server Level', '-']]],
      ['Demarcation Information (104943669C)', 5, [['Site Type', 'CUST'], ['Address', '14 Harbour Way<br>Riverton 40123'], ['LD1 : BLDG<br>LV1: MAIN', ''], ['LD2 : FL<br>LV2: IST', ''], ['LD3 : RM<br>LV3: TELCO', '']]],
      ['Layer 1/2 Information', 3, [['Connector Type', 'RJ45'], ['CE WAN Interface/Handoff Type', 'GigET'], ['VLAN set to', '-']]]]
      .map(([h, n, rows]) => `<div class="cfg"><div class="h">${h}<button class="link row" data-a="copy">${I('copy')}Copy</button></div><dl style="grid-template-columns:repeat(${n},1fr)">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>`).join('')}
    <div class="row" style="margin-top:6px"><label class="row" style="cursor:pointer"><input type="checkbox" id="rdone" ${A.cfgOk ? 'checked' : ''}> I’ve finished router configuration</label><button class="btn p" data-a="runtests" ${A.cfgOk ? '' : 'disabled'}>Run tests</button></div>`
  if (A.group === 3 || A.done) return `<h3>Confirm Activation</h3>
    <div class="sub2">Network Testing Passed!<div class="prog"><i style="width:100%"></i></div></div>
    <p>All the network test has been passed for this circuit.</p>
    <p>Please check your router if it’s able to pass traffic, then confirm activation</p>
    <div class="radio"><label><input type="radio" name="cf" value="y" ${A.yes === true ? 'checked' : ''} ${A.done ? 'disabled' : ''}>Yes, confirm</label><label><input type="radio" name="cf" value="n" ${A.yes === false ? 'checked' : ''} ${A.done ? 'disabled' : ''}>No</label></div>
    ${A.yes === false ? `<div class="check err"><b>Traffic is not passing yet?</b><span>Check the router configuration against the details from step one, or get help.</span><div class="row"><button class="btn sm" data-a="backcfg">Review router configuration</button><button class="btn sm" data-a="chat">Live chat</button></div></div>` : ''}
    ${A.done ? `<div class="okbox">${I('check')}<span><b>Circuit ${c.id} activated!</b><br>Thanks for confirming the circuit ${c.id} activation.<br>This circuit is now ready to be used.</span></div><div><button class="btn p" data-a="finish">Ok, I’m done</button></div>` : ''}`
  const i = A.cur >= 0 ? A.cur : 0, x = CHECKS[i], ok = A.shown && !A.err, err = A.err, fin = ok || err
  return `<h3>${CHK_HEAD[x.g]}</h3>
    <div class="sub2">${err ? 'Check Routing Failed!' : CHK_SUB[i]}<div class="prog ${err ? 'bad' : ''}"><i style="width:${fin ? 100 : A.pct}%"></i></div></div>
    ${fin ? `<div class="logrow"><pre class="out">${x.log}</pre>${i === 2 && ok ? nidcfg() : ''}</div>` : '<p class="k">Running the check…</p>'}
    ${i === 2 && ok ? `<b style="font-size:14px">Update History</b><div class="uh"><span>User</span><span>Admin state</span><span>Status</span><span>VLANID</span><span>PVC</span><span>Speed</span><span>Update time</span><span>Autonegotiation</span></div>` : ''}
    ${err ? `<p>Please use one of the options below or use Live chat for resolving your issue</p><div class="row"><button class="btn p" data-a="retest">Retest</button><button class="btn" data-a="chat">Live chat</button><button class="btn" data-a="helpdoc">Help &amp; documentation</button></div>` : ok ? `<div><button class="btn p" data-a="retest">Retest</button></div>` : ''}`
}
let actT
function startChecks() { const A = S.act; A.group = 1; A.cur = 0; A.running = true; A.pct = 0; A.shown = false; tick() }
function tick() {
  clearTimeout(actT); const A = S.act; if (!A || A.done || A.err || !A.running) return
  A.pct = Math.min(100, A.pct + (reduce ? 100 : 25)); render()
  if (A.pct < 100) { actT = setTimeout(tick, 260); return }
  const chk = CHECKS[A.cur]
  if (chk.fail && !A.retried) { A.err = true; A.running = false; A.side = !A.min; render(); return }
  A.shown = true; render()
  actT = setTimeout(() => {
    if (!S.act || S.act !== A) return
    A.shown = false; A.passed.push(A.cur); A.cur++; A.pct = 0
    if (A.cur >= CHECKS.length) { A.group = 3; A.running = false; A.cur = -1; render(); return }
    A.group = CHECKS[A.cur].g; render(); actT = setTimeout(tick, 300)
  }, reduce ? 600 : (new URLSearchParams(location.search).has('demo') ? 1000 : 2200))
}

/* ---------- modify bandwidth ---------- */
function gauge(val, max, label, sub) {
  const f = Math.min(1, val / max), a = Math.PI * (1 - f), cx = 90, cy = 90, r = 70
  return `<svg class="gauge" viewBox="0 0 180 112" role="img" aria-label="${label} ${sub}">
    <path d="M20 90 A70 70 0 0 1 160 90" stroke="#eee" stroke-width="14" fill="none"/>
    <path d="M20 90 A70 70 0 0 1 ${cx + r * Math.cos(a)} ${cy - r * Math.sin(a)}" stroke="var(--gauge)" stroke-width="14" fill="none"/>
    <line x1="${cx}" y1="${cy}" x2="${cx + (r - 18) * Math.cos(a)}" y2="${cy - (r - 18) * Math.sin(a)}" stroke="var(--accent)" stroke-width="2.5"/><circle cx="${cx}" cy="${cy}" r="4" fill="var(--accent)"/>
    <text x="0" y="108" font-size="10" fill="var(--ink-3)">${label}</text><text x="180" y="108" font-size="11" font-weight="600" text-anchor="end">${sub}</text></svg>`
}
function modifyDrawer() {
  const M = S.mod, c = byId(M.cid)
  return `<div class="scrim" data-a="closemod"></div><aside class="drawer" role="dialog" aria-modal="true" aria-labelledby="mh">
    <div class="row"><h2 id="mh">Modify bandwidth</h2><span class="sp"></span><button class="icb" data-a="closemod" aria-label="Close">${I('x')}</button></div>
    <p class="k">Circuit ${c.id} · ${c.addr} · using ${c.cur} of ${c.port} Mbps</p>
    <h3>Circuit settings</h3>
    <div class="gauges"><div><span class="k">Port speed</span>${gauge(M.port, 100, `Now ${c.port} Mbps`, `${M.port} Mbps`)}</div><div><span class="k">EF real-time CAR</span>${gauge(M.car, 1000, `Now ${c.car} kbps`, `${M.car} kbps`)}</div></div>
    <div class="row" style="align-items:flex-start;gap:16px"><label class="field" style="flex:1">Port speed<select id="mp">${SPEEDS.map(s => `<option value="${s}" ${M.port === s ? 'selected' : ''}>${s} Mbps</option>`).join('')}</select></label>
      <label class="field" style="flex:1">EF real-time CAR<select id="mc">${CARS.map(s => `<option value="${s}" ${M.car === s ? 'selected' : ''}>${s} kbps</option>`).join('')}</select></label></div>
    ${M.port <= c.cur ? `<p class="tag t-amber" style="padding:8px 10px">This circuit already uses ${c.cur} Mbps. A lower port speed may slow it down.</p>` : ''}
    <div class="field"><span>Scheduling</span><button class="toggle" role="switch" aria-checked="${M.sched}" data-a="sched"><i></i>Schedule the change for later</button></div>
    ${M.sched ? `<div class="row" style="gap:16px"><label class="field" style="flex:1">Date and time<input type="datetime-local" id="md" value="2026-03-21T00:00"></label><label class="field" style="flex:1">Time zone<select><option>GMT-6 Central</option><option>GMT-5 Eastern</option><option>GMT+0 London</option></select></label></div>` : ''}
    <div class="row" style="margin-top:auto"><button class="btn p" data-a="submitorder" ${M.port === c.port && M.car === c.car ? 'disabled' : ''}>Submit order</button><button class="btn" data-a="closemod">Cancel</button></div></aside>`
}
function confirmModal() {
  const M = S.mod, c = byId(M.cid)
  return `<div class="scrim"></div><div class="modal small" role="alertdialog" aria-modal="true" aria-labelledby="coh" style="display:flex;flex-direction:column;gap:14px">
    <h2 id="coh">Confirm order</h2>
    <div class="card" style="padding:14px 16px"><div class="row"><span class="k" style="width:140px">Circuit</span><b>${c.id}</b></div><div class="row"><span class="k" style="width:140px">Port speed</span><span>${c.port} Mbps → <b>${M.port} Mbps</b></span></div><div class="row"><span class="k" style="width:140px">EF real-time CAR</span><span>${c.car} kbps → <b>${M.car} kbps</b></span></div><div class="row"><span class="k" style="width:140px">When</span><span>${M.sched ? 'Scheduled, 21 March 2026, 00:00 GMT-6' : 'Straight away'}</span></div></div>
    <p class="muted">By submitting this order, your monthly charges may change in line with your contract. These changes may affect network performance if they do not match the technical and business rules for your network. You can make one successful bandwidth change per site in 24 hours.</p>
    <p><b>Select Accept to agree to these changes.</b></p>
    <div class="row"><button class="btn p" data-a="accept">Accept</button><button class="btn" data-a="cancelconfirm">Cancel</button></div></div>`
}

/* ---------- chat ---------- */
function chatPanel() {
  return `<section class="chat" role="dialog" aria-label="Chat with us"><div class="ch">${I('chat')}<span style="margin-left:8px">Chat with us</span><button data-a="closechat" aria-label="Close chat">${I('x')}</button></div>
    <div class="cb" id="cb">${S.chat.map(m => `<div class="msg ${m.u ? 'u' : 'a'}">${m.t}</div>`).join('')}
    ${S.chat.length < 3 ? `<div class="qr">${['My routing check failed', 'How do I modify bandwidth?', 'Talk to a person'].map(q => `<button data-cq="${q}">${q}</button>`).join('')}</div>` : ''}</div>
    <form id="chf"><label for="ci" style="position:absolute;left:-9999px">Message</label><input id="ci" placeholder="Type a message"><button class="btn p sm" style="margin:6px" type="submit">Send</button></form></section>`
}
const chatReply = q => /rout|fail/i.test(q) ? 'A failed routing check is usually a hold timer expiry while the router restarts. Wait a minute and select Retest. If it fails again, I can open a ticket with your circuit ID filled in.' : /bandwidth|speed/i.test(q) ? 'Open the circuit, go to Bandwidth utilisation and select Modify bandwidth. You can apply the change now or schedule it.' : /person|human|agent/i.test(q) ? 'Connecting you to a network specialist. Your circuit and the last test results are shared with them, so you won’t need to repeat anything.' : 'I can help with activation, bandwidth changes and orders. What are you trying to do?'

/* ---------- what's new and tour ---------- */
const whatsNew = () => `<div class="scrim"></div><div class="wn2" role="dialog" aria-modal="true" aria-labelledby="wnh">
  <img class="wn-art" src="wn-photo.webp" alt="">
  <div class="wn-txt"><button class="icb wn-x" data-a="closewn" aria-label="Close">${I('x')}</button>
    <h2 id="wnh">What’s New!</h2>
    <p>Vertex Enterprise Connect (VEC) has been updated with some new exciting features. Read below to know more about them or take an interactive tour further to locate them.</p>
    <p class="wn-h">New Features:</p>
    <ul><li>New well-structured global navigation menu with a trendy dark theme</li><li>All new network manager Dashboard in VEC to support dynamic network manager functions</li><li>Redesigned Notification-Center with actionable alerts</li><li>Dedicated menu (shown as Bento icon) for all product tools and its functions</li></ul>
    <label class="wn-chk"><input type="checkbox"> Do not show the message again</label>
    <div class="wn-cta"><button class="btn p" data-a="tour">Start the interactive tour</button><button class="btn" data-a="closewn">Remind me later</button></div></div></div>`
/* The four tour steps, words as in the frames. */
const TOUR = [
  { el: '#topnav', t: 'Navigation', d: 'New dark theme navigation with additional menu item ‘Secure Messaging’. Access secure messaging now from any section in VEC.' },
  { el: '#mega-dash', t: 'DNM dashboard', d: 'All new network manager Dashboard in VEC to support dynamic network manager functions.', menu: true },
  { el: '#bell', t: 'Alerts & Notifications', d: 'Dedicated section and real time alerts of all your important actions and notifications.' },
  { el: '#bento', t: 'Bento menu', d: 'One space for all product tools and their key functions. It also supports request access feature for new product tools.' },
]
function coach() {
  const n = S.tour, s = TOUR[n - 1], el = $(s.el); if (!el) return ''
  const r = el.getBoundingClientRect(), w = Math.min(540, innerWidth - 24), cx = r.left + r.width / 2
  const left = Math.max(12, Math.min(innerWidth - w - 12, cx - w / 2)), last = n === TOUR.length
  return `<div class="spot" aria-hidden="true" style="top:${r.top - 6}px;left:${r.left - 8}px;width:${r.width + 16}px;height:${r.height + 12}px"></div>
  <div class="coach2" role="dialog" aria-labelledby="coach-h" style="top:${r.bottom + 18}px;left:${left}px;width:${w}px;--ax:${cx - left - 8}px">
    <h3 id="coach-h">${s.t}</h3><p>${s.d}</p>
    <div class="row">${last ? '' : '<button class="link" data-a="endtour">Skip</button>'}<span class="sp"></span>
      ${n > 1 ? '<button class="link" data-a="prevtour">Previous</button>' : ''}
      ${last ? '<button class="link" data-a="endtour">Got it</button>' : '<button class="nx" data-a="nexttour">Next ›</button>'}</div>
    <span class="sr">Step ${n} of ${TOUR.length}</span></div>`
}

/* ---------- render ---------- */
function render() {
  const app = $('#app'), sc = { x: window.scrollX, y: window.scrollY }
  if (S.tour) { S.menu = !!TOUR[S.tour - 1].menu; sc.y = 0 }
  const body = { home, dash, circuits, orders, reports: reportsView, help }[S.view]()
  const A = S.act
  app.innerHTML = chrome() + body
    + (S.notif ? notifPanel() : '')
    + (S.push ? `<div class="push" role="status"><span class="st pending"></span><span><b>${count('pending')} circuits need activation</b><br><span class="k">The oldest is overdue by 5 days.</span><br><button class="link" data-go="circuits" data-f="pending">Review now</button></span><button class="icb" data-a="unpush" aria-label="Dismiss">${I('x')}</button></div>` : '')
    + (A && !A.min ? activationModal() : '')
    + (A && A.min ? `<div class="mintoast" role="status"><div class="row"><b>Activating ${A.cid}</b><span class="sp"></span><button class="icb" data-a="restore" aria-label="Open activation">${I('max')}</button></div>
        <div class="prog"><i style="width:${Math.round(((A.passed.length + (A.pct || 0) / 100) / CHECKS.length) * 100)}%"></i></div>
        <span class="k">${A.err ? 'A check needs your attention.' : A.group === 3 ? 'Tests passed. Confirm to finish.' : `About ${Math.max(2, 18 - A.passed.length * 3)} minutes remaining`}</span></div>` : '')
    + (S.mod && !S.confirm ? modifyDrawer() : '') + (S.confirm ? confirmModal() : '')
    + (S.chat ? chatPanel() : '') + (S.wn ? whatsNew() : '')
    + (S.toast ? `<div class="toast" role="status">${S.toast}</div>` : '')
    + '<button class="feedback" data-a="noop">Feedback</button>'
  if (S.tour) app.insertAdjacentHTML('beforeend', coach())
  window.scrollTo(sc.x, sc.y)
  const cb = $('#cb'); if (cb) cb.scrollTop = cb.scrollHeight
}

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-a],[data-go],[data-cid],[data-tab],[data-col],[data-unit],[data-hq],[data-cq]')
  if (!t) { if (S.menu && !S.tour && !e.target.closest('.mega')) { S.menu = false; render() } return }
  if (t.dataset.go) { const o = {}; if (t.dataset.f) o.filter = t.dataset.f; if (t.dataset.c) o.cid = t.dataset.c; o.tab = t.dataset.t || (t.dataset.go === 'circuits' && !t.dataset.c ? 'overview' : S.tab); if (t.dataset.go === 'help') { o.helpRes = ''; o.helpQ = '' } S.push = false; return go(t.dataset.go, o) }
  if (t.dataset.cid) { S.cid = t.dataset.cid; S.tab = 'overview'; return render() }
  if (t.dataset.tab) { S.tab = t.dataset.tab; return render() }
  if (t.dataset.col) { S.menuCol = t.dataset.col; return render() }
  if (t.dataset.unit) { S.unit = t.dataset.unit; return render() }
  if (t.dataset.hq) { S.helpQ = t.dataset.hq; S.helpRes = t.dataset.hq; S.helpOpen = false; return render() }
  if (t.dataset.cq) return chatSend(t.dataset.cq)
  const a = t.dataset.a, A = S.act
  switch (a) {
    case 'noop': return toast('Not part of this prototype')
    case 'menu': S.menu = !S.menu; S.notif = false; return render()
    case 'notif': S.notif = !S.notif; S.menu = false; S.push = false; return render()
    case 'unpush': S.push = false; return render()
    case 'wn': S.wn = true; return render()
    case 'closewn': S.wn = false; return render()
    case 'tour': S.wn = false; S.tour = 1; return render()
    case 'nexttour': S.tour = Math.min(TOUR.length, S.tour + 1); return render()
    case 'prevtour': S.tour = Math.max(1, S.tour - 1); return render()
    case 'endtour': S.tour = 0; S.menu = false; return render()
    case 'shortcuts': return toast('Shortcuts: Activate · Modify bandwidth · Order summary')
    case 'unbanner': S.banner = ''; return render()
    case 'dl': return toast('Report downloaded (sample)')
    case 'copy': return toast('Copied to clipboard')
    case 'activate': clearTimeout(actT); S.act = { cid: t.dataset.c, group: 0, cur: -1, passed: [], pct: 0, cfgOk: false }; S.cid = t.dataset.c; return render()
    case 'runtests': return startChecks()
    case 'retest': clearTimeout(actT); A.err = false; A.retried = true; A.side = false; A.shown = false; A.running = true; A.pct = 0; return tick()
    case 'netset': A.side = !A.side; return render()
    case 'minimise': A.min = true; render(); return toast('Activation keeps running. You can carry on.')
    case 'restore': A.min = false; return render()
    case 'closeact': clearTimeout(actT); S.act = null; return render()
    case 'backcfg': A.group = 0; A.yes = undefined; return render()
    case 'confirm': A.done = true; return render()
    case 'finish': { const c = byId(A.cid); c.st = 'active'; c.cur = 0.4; S.act = null; S.banner = `Circuit ${c.id} has been activated successfully.`; S.cid = c.id; S.filter = 'all'; S.tab = 'overview'; return go('circuits') }
    case 'helpdoc': if (A) A.min = true; S.helpQ = 'Why did my activation fail?'; S.helpRes = S.helpQ; return go('help')
    case 'chat': S.chat = S.chat || [{ t: 'Hi Tim. I can see your circuits and recent tests. How can I help?' }]; if (A && A.err) { S.chat.push({ u: 1, t: `Routing check failed on ${A.cid}` }); S.chat.push({ t: chatReply('routing failed') }) } return render()
    case 'closechat': S.chat = null; return render()
    case 'modify': { const c = byId(t.dataset.c); S.mod = { cid: c.id, port: c.port, car: c.car, sched: false }; return render() }
    case 'closemod': S.mod = null; return render()
    case 'sched': S.mod.sched = !S.mod.sched; return render()
    case 'submitorder': S.confirm = true; return render()
    case 'cancelconfirm': S.confirm = false; return render()
    case 'accept': { const M = S.mod, c = byId(M.cid), no = String(3267418 + S.nOrders)
      S.newOrder = { no, sid: 'SI-' + c.svc, c: c.id, st: M.sched ? 'Scheduled' : 'Completed', created: '2026/03/12 10:20', sched: M.sched ? '2026/03/21 00:00' : '-', speed: M.port + ' Mbps', type: 'Bandwidth change' }
      S.nOrders++; if (!M.sched) { c.port = M.port; c.car = M.car }
      S.mod = null; S.confirm = false; S.banner = M.sched ? `The bandwidth change for ${c.id} is scheduled. Your order number is ${no}.` : `Your bandwidth for circuit ${c.id} is upgraded. Your order number ${no} has been created.`
      S.cid = c.id; S.tab = 'orders'; S.filter = 'all'; return go('circuits') }
  }
})
document.addEventListener('change', e => {
  const t = e.target
  if ((t.id === 'dq' || t.id === 'dq2') && byId(t.value.trim().toUpperCase())) return go('circuits', { cid: t.value.trim().toUpperCase(), filter: 'all', tab: t.id === 'dq2' ? 'bw' : 'overview' })
  if (t.id === 'cf') { S.filter = t.value; return render() }
  if (t.id === 'rdone') { S.act.cfgOk = t.checked; return render() }
  if (t.name === 'cf') { S.act.yes = t.value === 'y'; if (S.act.yes) S.act.done = true; return render() }
  if (t.id === 'mp') { S.mod.port = +t.value; return render() }
  if (t.id === 'mc') { S.mod.car = +t.value; return render() }
  if (t.id === 'mo') { S.month = t.value; return render() }
  if (t.dataset.ser) { S.series[t.dataset.ser] = t.checked; return render() }
})
document.addEventListener('input', e => {
  const t = e.target
  if (t.id === 'hq') { S.helpQ = t.value; S.helpOpen = true; render(); const n = $('#hq'); n.focus(); n.setSelectionRange(n.value.length, n.value.length) }
  if (t.id === 'oq') { S.oq = t.value; render(); const n = $('#oq'); n.focus(); n.setSelectionRange(n.value.length, n.value.length) }
})
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && (e.target.id === 'dq' || e.target.id === 'dq2')) { const v = e.target.value.trim().toUpperCase(), c = CIRCUITS.find(x => x.id.includes(v)); if (c) go('circuits', { cid: c.id, filter: 'all', tab: 'overview' }); else toast('No circuit matches that ID') }
  if (e.key === 'Escape') { if (S.tour) { S.tour = 0; S.menu = false; render() } else if (S.menu || S.notif) { S.menu = S.notif = false; render() } else if (S.confirm) { S.confirm = false; render() } else if (S.mod) { S.mod = null; render() } else if (S.chat) { S.chat = null; render() } else if (S.wn) { S.wn = false; render() } }
})
document.addEventListener('submit', e => {
  e.preventDefault()
  if (e.target.id === 'hf') { S.helpRes = S.helpQ || HELPQ[0]; S.helpOpen = false; render() }
  if (e.target.id === 'chf') { const v = $('#ci').value.trim(); if (v) chatSend(v) }
})
function chatSend(q) { S.chat.push({ u: 1, t: q }); render(); setTimeout(() => { S.chat && S.chat.push({ t: chatReply(q) }); render() }, reduce ? 0 : 600) }
window.addEventListener('resize', () => { if (S.tour) render() })

/* deep links for the case study: ?view=dash|circuits|help, ?flow=activate|modify */
const P = new URLSearchParams(location.search)
if (P.has('embed') || P.get('view') || P.get('flow') || P.get('tour')) S.wn = false
if (P.get('view')) S.view = P.get('view')
if (P.get('tour')) { S.view = 'home'; S.tour = 1 }
if (P.get('flow') === 'activate') { S.view = 'circuits'; S.filter = 'pending'; S.act = { cid: 'C0008580', group: 0, cur: -1, passed: [], pct: 0, cfgOk: false } }
if (P.get('flow') === 'modify') { S.view = 'circuits'; S.cid = 'C0001320'; S.tab = 'bw' }
render()

/* ---------- demo mode: ?demo=activate|modify|help plays one flow on its own, with a ghost cursor, and loops ---------- */
const DEMO = P.get('demo')
if (DEMO) (async () => {
  document.body.classList.add('demo')
  S.wn = false; S.tour = 0
  const sleep = ms => new Promise(r => setTimeout(r, ms))
  let paused = false
  const post = m => { try { parent.postMessage(Object.assign({ type: 'nm:demo', flow: DEMO }, m), '*') } catch (e) {} }
  addEventListener('message', e => { const d = e.data || {}; if (d.type === 'nm:pause') paused = true; if (d.type === 'nm:play') paused = false })
  const g = document.createElement('div'); g.className = 'ghost'; g.innerHTML = '<i></i><svg viewBox="0 0 22 22"><path d="M3 2l15 7.5-6.3 1.7L9.6 18z" fill="#0F1115" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>'; document.body.appendChild(g)
  const gate = async () => { while (paused) await sleep(150) }
  const find = (sel, txt) => [...document.querySelectorAll(sel)].find(e => !txt || e.textContent.replace(/\s+/g, ' ').includes(txt))
  const wait = async (sel, txt, ms = 4000) => { const t = Date.now(); let el; while (!(el = find(sel, txt)) && Date.now() - t < ms) await sleep(80); return el }
  const until = async (fn, ms = 20000) => { const t = Date.now(); while (!fn() && Date.now() - t < ms) { await gate(); await sleep(120) } }
  const rest = async ms => { const t = Date.now(); while (Date.now() - t < ms) { await gate(); await sleep(100) } }
  const to = async el => { if (!el) return; const r = el.getBoundingClientRect(); g.style.transform = `translate(${r.left + Math.min(r.width / 2, 70)}px,${r.top + r.height / 2}px)`; await sleep(700) }
  const click = async (sel, txt, after = 800) => { await gate(); const el = await wait(sel, txt); if (!el) return
    const r = el.getBoundingClientRect(); if (r.bottom > innerHeight - 8 || r.top < 60) { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); await sleep(550) }
    await to(el); g.classList.add('press'); await sleep(140); const live = find(sel, txt) || el; live.click(); await sleep(after); g.classList.remove('press') }
  const setv = async (sel, v, ev = 'change', after = 700) => { await gate(); const el = await wait(sel); if (!el) return; await to(el); el.value = v; el.dispatchEvent(new Event(ev, { bubbles: true })); await sleep(after) }
  const tick = async (sel, after = 700) => { await gate(); const el = await wait(sel); if (!el) return; await to(el); el.checked = true; el.dispatchEvent(new Event('change', { bubbles: true })); await sleep(after) }
  const type = async (sel, text) => { await gate(); let el = await wait(sel); if (!el) return; await to(el); for (let i = 1; i <= text.length; i++) { el = $(sel); el.value = text.slice(0, i); el.dispatchEvent(new Event('input', { bubbles: true })); await sleep(70) } }
  const FLOWS = {
    activate: {
      start: () => { S.view = 'dash'; S.filter = 'pending'; S.act = null; S.mod = null; S.chat = null; S.banner = '' },
      steps: [
        ['Start from the dashboard', 'Service activation sits at the top. The circuits waiting for activation are listed, each with one button.', async () => { await rest(2200); await click('[data-a=activate]', null, 1400) }],
        ['Configure the router', 'The activation window shows the network path and the details to put into the router.', async () => { await rest(2400); await tick('#rdone', 900); await click('[data-a=runtests]', null, 800) }],
        ['Every check, in plain words', 'Circuit, device and provider edge checks run one at a time, each with its own result.', async () => { await until(() => S.act && S.act.err, 25000); await rest(1000) }],
        ['A failure you can recover from', 'The routing check fails once. The panel explains why, and offers a retest, live chat and the help documents.', async () => { await rest(2200); await click('[data-a=retest]', null, 900) }],
        ['Retest, and the rest pass', 'After the retest the remaining checks run, and the window shows what was confirmed.', async () => { await until(() => S.act && S.act.group === 3, 25000); await rest(1200) }],
        ['Confirm, and the circuit is live', 'One confirmation activates the circuit. The dashboard shows it active at once.', async () => { await tick('input[name=cf][value=y]', 1500); await click('[data-a=finish]', null, 800); await rest(2600) }],
      ] },
    modify: {
      start: () => { S.view = 'circuits'; S.cid = 'C0001320'; S.tab = 'bw'; S.act = null; S.mod = null; S.confirm = false; S.banner = ''; S.chat = null; S.filter = 'all' },
      steps: [
        ['See the circuit running hot', 'Utilisation sits beside the circuit, so the case for a change is visible before anyone opens a form.', async () => { await rest(2800); await click('[data-a=modify]', null, 1300) }],
        ['Set the new speeds on gauges', 'Port speed and EF real-time CAR show their new value on a gauge, against what the circuit has now.', async () => { const m = S.mod, c = byId(m.cid); const up = SPEEDS.find(x => x > c.port) || c.port; await setv('#mp', String(up), 'change', 1300); const upc = CARS.find(x => x > c.car) || c.car; await setv('#mc', String(upc), 'change', 1500) }],
        ['Apply now, or schedule', 'A toggle sets the change for a later time, and a warning shows if the new speed is below current use.', async () => { await click('[data-a=sched]', null, 1700); await click('[data-a=sched]', null, 900) }],
        ['Confirm the order', 'The order is summarised, with its effect, before anything is sent.', async () => { await click('[data-a=submitorder]', null, 1800); await click('[data-a=accept]', null, 900) }],
        ['The new order, on top', 'The banner gives the order number, and the order is already at the top of the list.', async () => { await rest(3200) }],
      ] },
    help: {
      start: () => { S.view = 'help'; S.helpQ = ''; S.helpRes = ''; S.helpOpen = false; S.act = null; S.mod = null; S.chat = null; S.banner = '' },
      steps: [
        ['Help lives inside the tool', 'Quick guides for the common jobs sit on the help home, in the same space as the circuits.', async () => { await rest(2800) }],
        ['Type a question, see suggestions', 'Suggested questions appear as you type, written the way customers ask them.', async () => { await type('#hq', 'Why did my activation'); await rest(1400) }],
        ['Pick one, get contextual results', 'The answer opens with the steps, the welcome kit and a short video.', async () => { await click('[data-hq]', null, 2600) }],
        ['Still stuck? Chat with someone', 'Live chat is one click away, already knows the circuit and offers the likely questions.', async () => { await click('[data-a=chat]', null, 1500); await click('[data-cq]', null, 1800); await rest(1800) }],
      ] },
  }
  const F = FLOWS[DEMO]; if (!F) return
  post({ ev: 'ready', total: F.steps.length, steps: F.steps.map(s => [s[0], s[1]]) })
  for (;;) {
    F.start(); S.demoReset = 1; render(); window.scrollTo(0, 0); g.style.transform = 'translate(700px,420px)'; await sleep(900)
    for (let i = 0; i < F.steps.length; i++) { await gate(); post({ ev: 'step', i, total: F.steps.length }); await F.steps[i][2]() }
    await rest(900); document.body.classList.add('leaving'); await sleep(600); document.body.classList.remove('leaving')
  }
})()
})()
