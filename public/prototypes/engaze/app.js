// Engaze: an HCM application with the companion over it. Closed, a launcher; open, a panel over the HCM; maximised, the workspace.
// One conversation is shared by panel and workspace. Illustrative data throughout. Esha is a design archetype from the case study, not a real person.
// ?embed=1 reports {type:"engaze:step",step} and listens for {type:"engaze:goto",step} from the case study page.
(() => {
const DEMO = new URLSearchParams(location.search).has("demo")
// ?solo=1: the companion alone, filling the frame, always open (the case page uses it to show one conversation at a time)
const SOLO = new URLSearchParams(location.search).has("solo")
if (SOLO) document.documentElement.classList.add("solo")
const EMBED = DEMO || new URLSearchParams(location.search).has("embed")
if (EMBED) document.documentElement.classList.add("embed")
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches

const MARK = `<svg class="mk" viewBox="0 0 113 129" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M55.1 0.4 L54.2 0.6 L51.6 2.1 L49.6 3.0 L47.5 4.9 L44.0 6.2 L42.0 7.9 L40.1 8.8 L37.8 10.5 L34.9 11.8 L32.9 13.4 L29.8 14.5 L29.0 15.0 L27.6 16.5 L26.9 17.0 L25.9 18.0 L25.5 18.6 L25.1 20.1 L25.1 21.4 L25.0 21.5 L25.0 26.8 L25.1 26.9 L25.1 27.9 L25.0 28.0 L25.0 68.1 L24.9 68.2 L24.9 69.6 L24.5 70.4 L23.1 71.6 L22.5 71.9 L21.4 71.9 L20.8 71.5 L19.9 70.5 L19.5 69.1 L19.5 28.2 L19.4 28.1 L19.4 27.5 L18.9 26.4 L17.4 24.5 L16.6 24.0 L15.6 23.9 L14.5 24.4 L13.0 25.9 L12.5 26.8 L12.2 27.6 L12.2 30.4 L12.1 30.5 L12.1 35.1 L12.2 35.2 L12.1 61.9 L11.8 63.1 L11.1 64.4 L10.2 65.1 L9.4 65.1 L8.6 64.8 L8.0 64.1 L7.2 63.0 L6.8 61.1 L6.8 35.4 L6.4 33.5 L6.0 32.5 L5.2 31.6 L4.4 31.2 L2.4 31.2 L1.2 31.6 L0.6 32.2 L0.1 33.8 L0.1 61.8 L0.2 61.9 L0.2 62.6 L0.1 62.8 L0.1 66.8 L0.2 66.9 L0.2 67.5 L0.6 68.4 L1.4 69.1 L2.9 70.0 L4.4 71.2 L7.0 72.8 L8.2 73.9 L9.2 74.5 L12.0 75.5 L14.2 77.2 L17.2 78.6 L18.8 79.8 L20.0 80.4 L21.9 81.0 L24.1 83.1 L27.1 84.2 L29.1 85.9 L30.4 86.5 L31.2 86.8 L32.5 87.4 L34.5 88.8 L37.1 89.9 L38.8 91.2 L41.6 92.9 L43.2 94.2 L44.9 95.1 L45.8 96.0 L46.0 97.1 L45.5 99.0 L44.8 99.8 L44.0 100.0 L42.6 100.0 L41.5 99.6 L40.1 98.4 L36.4 96.8 L34.9 95.5 L32.4 94.4 L29.8 92.4 L27.0 91.2 L24.9 89.6 L22.5 88.4 L20.4 86.9 L16.8 85.4 L14.9 83.8 L12.1 82.2 L10.6 81.1 L7.2 79.8 L5.5 78.2 L4.2 77.9 L2.8 78.2 L1.8 78.8 L1.0 79.5 L0.5 80.6 L0.4 82.0 L0.6 82.8 L1.1 83.4 L2.9 84.5 L3.9 85.4 L7.2 87.2 L8.9 88.6 L11.9 89.9 L14.2 91.6 L17.2 93.0 L18.6 94.1 L19.9 94.8 L21.8 95.4 L24.1 97.5 L26.0 98.1 L27.0 98.6 L28.6 100.0 L29.6 100.6 L31.9 101.5 L33.4 102.9 L33.9 104.0 L33.9 105.0 L33.6 105.5 L32.9 106.1 L32.0 106.5 L30.8 106.8 L30.6 106.6 L29.9 106.6 L27.5 105.9 L26.4 105.2 L24.9 104.0 L23.6 103.4 L20.9 101.5 L19.6 100.9 L18.2 100.5 L16.9 99.9 L14.6 98.0 L12.2 96.8 L10.9 95.5 L9.9 95.0 L8.4 94.6 L6.9 94.0 L5.6 92.8 L5.0 92.4 L3.9 92.2 L1.8 93.0 L1.0 93.8 L0.5 94.8 L0.4 96.5 L0.6 97.1 L1.5 98.0 L2.4 98.5 L4.4 100.1 L6.6 101.2 L8.8 102.9 L11.2 103.9 L13.8 105.8 L17.2 107.4 L18.8 108.5 L20.1 109.1 L21.8 109.6 L23.9 111.8 L27.5 113.2 L28.9 114.4 L29.9 114.9 L32.0 115.0 L33.1 114.8 L34.2 114.2 L36.0 112.8 L38.6 111.5 L40.8 109.9 L43.5 108.8 L45.1 107.4 L46.1 106.8 L48.6 105.8 L50.4 104.4 L53.6 102.9 L55.9 101.2 L58.2 100.2 L60.9 98.4 L63.2 97.4 L65.5 95.5 L68.5 94.4 L70.6 92.8 L71.8 92.2 L73.5 91.1 L74.9 90.0 L76.0 89.5 L77.5 89.4 L77.6 89.2 L79.2 89.4 L79.8 89.6 L80.5 90.4 L80.8 91.1 L80.8 92.8 L80.4 93.6 L79.9 94.1 L77.6 95.1 L76.2 96.0 L75.1 97.0 L73.0 98.0 L71.0 99.8 L70.0 100.2 L68.4 100.6 L67.1 101.1 L65.5 102.6 L63.0 103.9 L61.0 105.4 L57.9 106.6 L55.8 108.5 L52.6 109.8 L51.2 110.9 L50.0 111.6 L47.5 112.4 L45.5 114.2 L43.1 115.5 L42.1 116.6 L41.5 118.1 L41.4 119.2 L41.6 119.9 L42.5 120.6 L44.2 121.2 L45.2 121.2 L48.2 120.4 L49.2 119.8 L50.5 118.6 L53.8 117.1 L55.4 115.9 L58.2 114.6 L60.1 113.1 L63.0 111.6 L65.1 110.0 L68.9 108.5 L70.4 107.2 L72.9 105.9 L74.9 104.4 L75.6 104.0 L77.1 103.6 L78.9 103.6 L79.9 104.0 L80.4 104.5 L80.8 105.5 L80.6 107.5 L80.0 108.4 L78.6 109.1 L77.2 109.6 L74.9 111.5 L72.6 112.6 L70.8 114.2 L68.0 115.1 L67.0 115.6 L65.8 116.9 L62.6 118.4 L61.0 119.8 L59.5 120.5 L58.5 120.8 L57.8 121.1 L54.6 124.1 L54.2 124.9 L54.2 126.1 L54.9 127.9 L55.9 128.8 L57.2 128.9 L58.6 128.5 L59.6 128.0 L61.1 126.9 L63.2 125.8 L64.6 124.6 L66.1 123.9 L67.2 123.6 L68.8 123.0 L70.2 121.8 L73.1 120.1 L74.6 118.9 L77.6 117.6 L80.2 115.6 L83.2 114.6 L85.4 112.6 L86.0 112.2 L87.2 110.9 L87.8 109.0 L87.8 90.8 L87.9 90.6 L87.9 86.5 L87.8 86.4 L87.8 78.8 L87.9 78.6 L87.9 77.5 L87.8 77.4 L87.8 73.5 L87.9 73.4 L87.8 61.6 L88.1 60.2 L88.8 59.0 L89.9 57.9 L90.8 57.5 L91.2 57.5 L91.9 57.8 L92.9 58.6 L93.4 59.9 L93.4 61.2 L93.2 61.4 L93.2 65.0 L93.4 65.1 L93.4 70.9 L93.2 71.0 L93.4 93.9 L93.2 94.0 L93.2 96.5 L93.4 96.6 L93.4 101.2 L93.9 102.8 L94.6 103.8 L95.9 105.0 L96.6 105.4 L97.2 105.4 L98.6 104.6 L99.9 103.2 L100.4 102.2 L100.5 101.6 L100.5 81.8 L100.6 81.6 L100.5 68.0 L100.9 66.6 L101.5 65.4 L102.5 64.4 L103.6 64.5 L104.9 65.5 L105.4 66.4 L105.8 67.8 L105.8 69.5 L105.9 69.6 L105.9 80.6 L106.0 80.8 L106.0 93.5 L106.1 93.6 L106.1 94.5 L106.5 96.2 L106.9 97.0 L107.4 97.5 L108.1 97.9 L110.5 97.8 L111.4 97.4 L112.1 96.5 L112.5 95.1 L112.5 93.9 L112.6 93.8 L112.6 66.6 L112.8 66.5 L112.8 65.1 L112.6 65.0 L112.6 62.0 L112.2 61.0 L111.4 60.1 L110.5 59.6 L109.0 58.4 L106.4 57.0 L103.8 54.9 L100.9 53.8 L99.2 52.4 L95.9 50.8 L94.4 49.6 L93.1 49.0 L91.0 48.2 L88.8 46.1 L85.4 44.8 L83.4 43.1 L80.4 41.8 L79.1 40.9 L77.6 40.1 L76.0 39.5 L73.5 37.6 L71.2 36.4 L69.6 35.0 L68.0 34.2 L67.4 33.8 L66.9 32.6 L67.0 31.4 L67.4 30.5 L68.1 29.8 L69.1 29.5 L70.0 29.5 L71.1 29.9 L72.9 31.4 L75.1 32.1 L76.1 32.6 L78.4 34.4 L81.0 35.5 L82.6 36.8 L86.2 38.4 L87.5 39.4 L89.6 40.6 L92.8 42.9 L94.9 43.8 L97.0 45.2 L100.6 47.1 L102.0 48.1 L105.5 49.5 L107.1 51.0 L107.8 51.4 L108.4 51.5 L109.4 51.4 L110.6 50.9 L112.0 49.5 L112.5 48.2 L112.5 47.0 L112.1 46.2 L111.6 45.8 L109.9 44.8 L108.2 43.4 L106.2 42.4 L103.8 40.5 L101.0 39.4 L98.9 37.8 L95.8 36.4 L93.9 35.0 L92.9 34.5 L91.2 34.0 L90.5 33.5 L89.8 32.5 L88.9 31.8 L87.6 31.2 L86.5 31.0 L85.1 30.2 L83.5 28.9 L81.5 27.8 L80.0 26.2 L79.2 25.0 L79.2 24.1 L80.1 23.2 L81.4 22.8 L82.8 22.8 L85.6 23.8 L88.6 25.9 L89.9 26.5 L92.4 28.4 L95.1 29.5 L97.2 31.1 L100.5 32.6 L102.1 33.9 L105.9 35.4 L107.2 36.8 L108.5 37.1 L109.4 37.0 L111.1 36.2 L111.8 35.6 L112.4 34.5 L112.5 32.8 L112.2 32.1 L111.6 31.4 L110.4 30.6 L108.8 29.2 L105.6 27.6 L103.6 26.0 L100.9 24.9 L99.1 23.5 L97.5 22.6 L95.6 21.9 L94.0 20.6 L93.0 20.1 L91.1 19.5 L90.4 19.0 L88.6 17.2 L86.6 16.6 L85.6 16.1 L83.9 14.8 L82.9 14.2 L81.8 14.1 L81.6 14.2 L79.9 14.4 L78.5 14.9 L77.0 16.1 L74.2 17.6 L72.5 19.0 L71.2 19.6 L69.9 20.0 L68.8 20.5 L65.8 22.8 L64.1 23.5 L62.2 24.9 L59.9 25.9 L57.0 28.0 L53.9 29.4 L52.0 30.8 L49.6 31.8 L47.5 33.6 L44.2 34.9 L42.4 36.4 L40.4 37.5 L38.0 39.1 L36.6 39.6 L35.0 39.6 L33.9 39.2 L33.1 38.6 L32.6 37.2 L32.6 36.1 L32.9 35.6 L33.5 35.0 L36.1 33.6 L37.8 32.4 L39.9 31.5 L41.9 29.6 L42.5 29.2 L45.2 28.4 L47.4 26.6 L50.0 25.4 L52.0 23.9 L55.8 22.4 L57.5 21.0 L60.0 19.6 L61.8 18.4 L64.6 17.0 L67.1 15.2 L69.9 14.0 L71.1 12.9 L71.6 11.5 L71.6 10.5 L71.2 9.5 L70.4 8.6 L68.6 7.8 L67.4 7.8 L64.1 9.0 L62.0 10.6 L59.2 11.9 L57.1 13.5 L54.5 14.6 L51.6 16.5 L49.6 17.4 L48.0 18.9 L47.2 19.4 L43.8 20.8 L42.1 22.1 L40.0 23.2 L38.2 24.6 L37.0 25.2 L35.2 25.6 L33.8 25.5 L33.0 25.1 L32.4 24.2 L32.2 23.0 L32.8 21.5 L33.6 20.6 L35.5 19.6 L37.5 18.1 L39.9 17.1 L42.1 15.1 L45.9 13.8 L47.1 12.6 L49.9 11.1 L51.5 9.9 L53.2 9.0 L55.0 8.5 L55.8 8.1 L56.9 7.1 L57.8 6.0 L58.4 4.9 L58.6 3.9 L58.5 2.4 L58.2 1.6 L57.5 0.8 L56.8 0.4Z M55.8 36.9 L57.1 36.9 L59.9 37.8 L63.5 40.1 L64.6 40.5 L65.9 41.1 L67.4 42.2 L70.8 43.8 L72.9 45.8 L75.9 46.9 L77.6 48.2 L79.5 49.2 L80.2 49.9 L80.8 50.9 L80.9 52.5 L81.0 52.6 L81.0 68.0 L80.9 68.1 L80.6 71.5 L80.2 73.4 L79.8 74.4 L79.0 75.2 L78.4 76.4 L77.2 79.5 L73.8 83.1 L72.8 83.8 L71.1 85.2 L69.9 85.9 L67.2 86.8 L65.5 88.2 L62.5 89.8 L60.9 91.1 L56.8 92.6 L55.5 92.6 L53.2 92.0 L52.0 91.4 L50.4 90.0 L47.4 88.8 L45.1 86.9 L44.0 86.4 L41.9 85.8 L41.2 85.4 L40.0 84.1 L39.2 83.6 L36.6 82.5 L34.8 81.1 L33.0 80.2 L32.2 79.5 L31.9 78.6 L31.9 78.0 L31.8 77.9 L31.8 61.4 L32.0 60.1 L32.1 57.9 L32.5 56.0 L33.1 54.8 L34.0 53.6 L35.4 50.2 L37.9 47.9 L38.2 47.2 L39.0 46.5 L40.5 45.5 L41.9 44.1 L42.6 43.6 L45.8 42.4 L47.1 41.2 L49.8 39.9 L52.1 38.1Z "/></svg>`
const MARK_D = MARK.match(/ d="([^"]+)"/)[1]
const sv = (d, v = '0 0 20 20') => `<svg class="i" viewBox="${v}" fill="none" stroke="currentColor" aria-hidden="true">${d}</svg>`
const I = {
  check: sv('<path d="M4 10.5l3.5 3.5L16 6"/>'),
  plus: sv('<path d="M10 4v12M4 10h12"/>'),
  spark: sv('<path d="M10 3l1.6 4.4L16 9l-4.4 1.6L10 15l-1.6-4.4L4 9l4.4-1.6z"/>'),
  clock: sv('<circle cx="10" cy="10" r="7"/><path d="M10 6v4.2l2.8 1.6"/>'),
  arrow: sv('<path d="M4 10h11M11 5.5l4.5 4.5-4.5 4.5"/>'),
  up: sv('<path d="M10 16V4.5M5 9.5l5-5 5 5"/>'),
  undo: sv('<path d="M7 5.5L3.5 9 7 12.5M4 9h7a4.5 4.5 0 010 9H9"/>'),
  shield: sv('<path d="M10 2.8l5.8 2.3v4.3c0 3.7-2.5 6.5-5.8 7.5-3.3-1-5.8-3.8-5.8-7.5V5.1z"/>'),
  menu: sv('<path d="M3.5 5.5h13M3.5 10h13M3.5 14.5h13"/>'),
  info: sv('<circle cx="10" cy="10" r="7"/><path d="M10 9v4.5M10 6.4v.1"/>'),
  x: sv('<path d="M5 5l10 10M15 5L5 15"/>'),
  dots: sv('<circle cx="10" cy="4.5" r="1.3" fill="currentColor" stroke="none"/><circle cx="10" cy="10" r="1.3" fill="currentColor" stroke="none"/><circle cx="10" cy="15.5" r="1.3" fill="currentColor" stroke="none"/>'),
  expand: sv('<path d="M3.5 7.5v-4h4M16.5 7.5v-4h-4M3.5 12.5v4h4M16.5 12.5v4h-4"/>'),
  shrink: sv('<path d="M7.5 3.5v4h-4M12.5 3.5v4h4M7.5 16.5v-4h-4M12.5 16.5v-4h4"/>'),
  restart: sv('<path d="M4 10a6 6 0 1 0 2-4.5M4 4v3h3"/>'),
  search: sv('<circle cx="9" cy="9" r="5.5"/><path d="M13.2 13.2L17 17"/>'),
  bell: sv('<path d="M5 14V9a5 5 0 0110 0v5l1.5 1.5h-13zM8.5 17.5h3"/>'),
  home: sv('<path d="M3.5 9.5L10 4l6.5 5.5V16a1 1 0 01-1 1h-3.5v-4.5h-4V17H4.5a1 1 0 01-1-1z"/>'),
  user: sv('<circle cx="10" cy="7" r="3"/><path d="M4 16.5c.8-3 3.2-4.5 6-4.5s5.2 1.5 6 4.5"/>'),
  wallet: sv('<rect x="3" y="5.5" width="14" height="10.5" rx="2"/><path d="M3 8.5h14M13 12h1.5"/>'),
  cal: sv('<rect x="3.5" y="4.5" width="13" height="12" rx="2"/><path d="M3.5 8.5h13M7 3v3M13 3v3"/>'),
  learn: sv('<path d="M2.5 8L10 4l7.5 4-7.5 4z"/><path d="M5.5 10v3.5c1.2 1.2 2.8 1.8 4.5 1.8s3.3-.6 4.5-1.8V10"/>'),
  target: sv('<circle cx="10" cy="10" r="6.5"/><circle cx="10" cy="10" r="2.6"/>'),
  heart: sv('<path d="M10 16s-6-3.6-6-8a3.3 3.3 0 016-1.8A3.3 3.3 0 0116 8c0 4.4-6 8-6 8z"/>'),
  coin: sv('<ellipse cx="10" cy="6" rx="6" ry="2.5"/><path d="M4 6v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V6M4 10v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4"/>'),
}

const ART_BILLS = `<svg viewBox="0 0 188 188" aria-hidden="true"><defs><linearGradient id="bg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EFEEFD"/><stop offset="1" stop-color="#B7BAEF"/></linearGradient></defs><rect width="188" height="188" fill="url(#bg1)"/>
<g transform="rotate(-8 92 108)"><rect x="52" y="52" width="76" height="104" rx="6" fill="#fff"/><path d="M52 150l8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 10 8V150z" fill="#fff"/><rect x="62" y="66" width="40" height="6" rx="3" fill="#1E2350"/><rect x="62" y="82" width="56" height="4" rx="2" fill="#D9D6F4"/><rect x="62" y="92" width="48" height="4" rx="2" fill="#D9D6F4"/><rect x="62" y="102" width="52" height="4" rx="2" fill="#D9D6F4"/><rect x="62" y="122" width="26" height="5" rx="2.5" fill="#1E2350"/><rect x="96" y="120" width="22" height="9" rx="3" fill="#E8D9F4"/></g>
<g transform="rotate(10 140 120)"><rect x="112" y="84" width="54" height="70" rx="5" fill="#E8D9F4"/><rect x="120" y="94" width="30" height="5" rx="2.5" fill="#1E2350"/><rect x="120" y="106" width="38" height="3.5" rx="1.75" fill="#fff"/><rect x="120" y="114" width="32" height="3.5" rx="1.75" fill="#fff"/></g>
<g><ellipse cx="60" cy="160" rx="22" ry="7" fill="#1E2350"/><rect x="38" y="146" width="44" height="14" fill="#1E2350"/><ellipse cx="60" cy="146" rx="22" ry="7" fill="#3A3F7A"/><ellipse cx="60" cy="146" rx="13" ry="3.6" fill="none" stroke="#B7BAEF" stroke-width="1.5"/></g>
<circle cx="40" cy="44" r="17" fill="#fff"/><rect x="38" y="33" width="4" height="14" rx="2" fill="#6A57E8"/><circle cx="40" cy="53" r="2.4" fill="#6A57E8"/></svg>`
const ART_TRIP = `<svg viewBox="0 0 188 188" aria-hidden="true"><defs><linearGradient id="bg3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EFEEFD"/><stop offset="1" stop-color="#B7BAEF"/></linearGradient></defs><rect width="188" height="188" fill="url(#bg3)"/>
<g fill="#fff"><ellipse cx="54" cy="96" rx="34" ry="10"/><ellipse cx="68" cy="88" rx="18" ry="12"/><ellipse cx="150" cy="78" rx="30" ry="8"/><ellipse cx="160" cy="71" rx="14" ry="9"/></g>
<g transform="rotate(-14 120 40)"><path d="M70 42c0-4 4-6 10-6h70c8 0 16 3 18 6s-10 6-18 6H80c-6 0-10-2-10-6z" fill="#fff"/><path d="M110 40l-14-24h10l26 24zM110 44l-10 18h9l20-18zM78 40l-8-12h6l12 12z" fill="#DCD9F5"/><g fill="#1E2350"><circle cx="122" cy="40" r="1.6"/><circle cx="130" cy="40" r="1.6"/><circle cx="138" cy="40" r="1.6"/><circle cx="146" cy="40" r="1.6"/><path d="M160 38c3 0 6 1.5 6.5 3.5h-6.5z"/></g></g>
<g><rect x="58" y="112" width="56" height="56" rx="8" fill="#1E2350"/><path d="M74 112v-8a4 4 0 014-4h16a4 4 0 014 4v8" fill="none" stroke="#1E2350" stroke-width="5"/><rect x="68" y="112" width="6" height="56" fill="#E8D9F4"/><rect x="98" y="112" width="6" height="56" fill="#E8D9F4"/><circle cx="68" cy="170" r="4" fill="#3A3F7A"/><circle cx="104" cy="170" r="4" fill="#3A3F7A"/></g>
<g transform="rotate(8 142 138)"><rect x="118" y="110" width="50" height="54" rx="6" fill="#fff"/><rect x="118" y="110" width="50" height="14" rx="6" fill="#6A57E8"/><rect x="118" y="118" width="50" height="6" fill="#6A57E8"/><g fill="#D9D6F4"><rect x="126" y="132" width="8" height="7" rx="1.5"/><rect x="139" y="132" width="8" height="7" rx="1.5"/><rect x="152" y="132" width="8" height="7" rx="1.5"/><rect x="126" y="144" width="8" height="7" rx="1.5"/></g><rect x="139" y="144" width="21" height="7" rx="1.5" fill="#1E2350"/></g></svg>`

/* ---------- data (illustrative: Esha is a design archetype from the case study, not a real person) ---------- */
const ME = { n: 'Esha Sharma', f: 'Esha', role: 'Senior Dev Lead', i: 'ES' }
const ASK = {
  leave: 'I need a sick leave for today.',
  ooo: 'Set an out-of-office for today',
  balance: 'My leave balance',
  ctc: 'Show my CTC breakup',
  feedback: 'Write a feedback for Arjun',
  tax: 'Compare the tax regimes for me',
  rule: 'Show the earned leave rule',
}
const TITLE = { leave: 'Sick leave today', ooo: 'Out-of-office', balance: 'My leave balance', ctc: 'My CTC breakup', feedback: 'Feedback for Arjun', tax: 'Old or new tax regime', rule: 'Earned leave rule' }
const EARLIER = ['Cab reimbursement, Pune', 'My learning plan', 'Update my address']
const SEES = ['Leave balances and history', 'Payslips and tax declarations', 'Company policies', 'Your calendar, today only']
const REMEMBERS = ['You prefer short answers', 'You work from the Pune office']
const OOO_TEXT = 'I’m out sick today and back tomorrow. For anything urgent on the platform release, please reach Manoj.'
const FEEDBACK_LONG = 'Arjun, thank you for taking the lead on the release checklist this quarter. It cut the handover questions the team had been getting, and the notes were easy to follow. One thing to carry forward: share the plan a day earlier, so reviewers have time to comment before the freeze.'
const FEEDBACK_SHORT = 'Arjun, thank you for leading the release checklist this quarter. The handover questions dropped and the notes were easy to follow. Next time, share the plan a day earlier so reviewers can comment before the freeze.'

/* The moments of the demo, for the case study to jump between. */
const STEPS = ['Home', 'Companion', 'Checks', 'Proposal', 'Applied', 'Maximised', 'Turned on']

/* HCM modules, and what the companion offers on each */
const MODULES = [
  ['home', 'Home', 'home'], ['profile', 'Profile', 'user'], ['payroll', 'Payroll and Finance', 'wallet'], ['leave', 'Leave and Absence', 'cal'],
  ['time', 'Time and Attendance', 'clock'], ['skills', 'Skill Development', 'learn'], ['perf', 'Performance', 'target'], ['benefits', 'Benefits', 'heart'],
]
const CHIPS = {
  home: ['leave', 'balance', 'ctc', 'feedback'], profile: ['balance', 'feedback', 'rule', 'leave'], payroll: ['ctc', 'tax', 'balance', 'leave'],
  leave: ['leave', 'balance', 'rule', 'ooo'], time: ['leave', 'balance', 'ooo', 'rule'], skills: ['feedback', 'balance', 'leave', 'rule'],
  perf: ['feedback', 'leave', 'ctc', 'balance'], benefits: ['ctc', 'tax', 'balance', 'rule'],
}
const TASKS = [['Raise procurement request', 'Due today', 'Project work', ''], ['Job requisition approval', 'Due Wednesday', 'Recruitment', ''], ['Training for essentials of Gen AI', 'Due Friday', 'Learning', 'g']]

/* what follows each answer */
const NEXT = {
  leave: [], applied: ['ooo'], undone: ['leave'], ooo: [], on: ['balance', 'ctc'], discarded: ['balance'],
  balance: ['ctc', 'feedback'], ctc: ['balance', 'feedback'], tax: ['rule', 'balance'], rule: ['balance', 'tax'], feedback: ['balance', 'ctc'],
  hi: ['leave', 'balance'], fallback: ['leave', 'balance', 'ctc', 'feedback'],
}
const route = t => {
  t = t.toLowerCase()
  if (/out.of.office|ooo|auto.?reply/.test(t)) return 'ooo'
  if (/sick|unwell|not well|fever|leave (for )?today|day off/.test(t)) return 'leave'
  if (/balance|how many (days|leaves)|time off/.test(t)) return 'balance'
  if (/ctc|salary|payslip|breakup|\bpay\b/.test(t)) return 'ctc'
  if (/feedback|review for/.test(t)) return 'feedback'
  if (/tax|regime/.test(t)) return 'tax'
  if (/lapse|earned|carry|\brule\b|polic/.test(t)) return 'rule'
  if (/^(hi|hello|hey)\b/.test(t)) return 'hi'
  return 'fallback'
}

/* ---------- state ---------- */
let S, uid, timers = []
const world = () => ({ sick: 5, applied: 0, ooo: false, tasks: [false, false, false] })
const chat = () => ({ msgs: [], busy: false, next: [], title: '' })
const reset = () => { timers.forEach(t => { clearTimeout(t); clearInterval(t) }); timers = []; S = { ...world(), ...chat(), page: 'home', mode: 'closed', drawer: '', instant: false }; uid = 1 }
const later = (fn, ms) => { if (S.instant) return fn(); timers.push(setTimeout(fn, reduce ? Math.min(ms, 200) : ms)) }
const $ = id => document.getElementById(id)
const $hcm = $('hcm'), $ez = $('ez'), $mx = $('mx'), $fab = $('fab')
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
const inr = n => '₹' + n.toLocaleString('en-IN')
const narrow = () => matchMedia('(max-width:759px)').matches
const post = step => { if (EMBED && parent !== window) parent.postMessage({ type: 'engaze:step', step }, '*') }

/* ---------- the HCM application ---------- */
const bars = rows => `<div class="rows lv">${rows.map(([l, n, of]) => `<div class="rw"><span>${l}</span><b>${n} of ${of} left</b><span class="bar"><i style="transform:scaleX(${n / of})"></i></span></div>`).join('')}</div>`
const leaveRows = () => bars([['Sick leave', S.sick, 12], ['Casual leave', 4, 10], ['Earned leave', 11, 18]])
const list = items => `<ul class="ls">${items.map(([t, s, r, tone]) => `<li><span class="lt"><b>${t}</b><small>${s}</small></span>${r ? `<span class="chip ${tone || ''}">${r}</span>` : ''}</li>`).join('')}</ul>`
const link = (label, m) => `<button class="lk" type="button" data-a="nav" data-m="${m}">${label}${I.arrow}</button>`
const askLink = (label, go) => `<button class="lk" type="button" data-a="open-ask" data-go="${go}">${label}${I.arrow}</button>`
const bc = (title, body, cls = '', extra = '') => `<section class="bc ${cls}"><div class="bc-h"><h3>${title}</h3>${extra}</div>${body}</section>`
const ring = (v, t) => { const c = 2 * Math.PI * 30; return `<div class="ring"><svg viewBox="0 0 72 72" aria-hidden="true"><circle class="track" cx="36" cy="36" r="30" fill="none" stroke-width="7"/><circle class="val" cx="36" cy="36" r="30" fill="none" stroke-width="7" stroke-linecap="round" stroke-dasharray="${c * v} ${c}" transform="rotate(-90 36 36)"/></svg><div>${t}</div></div>` }
const todo = () => `<ul class="ls">${TASKS.map(([t, d, tag, tone], i) => `<li class="${S.tasks[i] ? 'done' : ''}"><button class="ck-b" type="button" data-a="task" data-i="${i}" aria-pressed="${S.tasks[i]}" aria-label="Mark ${t} done">${I.check}</button><span class="lt"><b>${t}</b><small>${tag}</small></span><span class="chip ${tone}">${d}</span></li>`).join('')}</ul>`
const leaveNote = () => S.applied ? `<p class="strip-p">${I.check}Sick leave applied for ${S.applied === 1 ? 'today' : 'today and tomorrow'}</p>` : ''

const PAGES = {
  home: () => `<h1>Home<small>What needs you today, in one place.</small></h1><div class="bento">
    <section class="bc gr c2"><svg class="mk" viewBox="0 0 113 129" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${MARK_D}"/></svg><h2>Good morning, ${ME.f}.</h2><p>Three tasks are due this week.${S.ooo ? ' Your out-of-office is on until tomorrow, 9 am.' : ' Ask Engaze about leave, pay, tax or policies, and it will check with you before it acts.'}</p></section>
    ${bc('Time off', leaveRows() + leaveNote(), '', link('Leave', 'leave'))}
    ${bc('Last payslip', `<span class="big">${inr(152800)}</span><span class="sub">Net pay, credited to your account</span><span class="mut">Fixed pay, variable pay and deductions are in the full payslip.</span>`, '', link('Payroll', 'payroll'))}
    ${bc('My tasks', todo(), 'c2 r2', `<span class="mut">${S.tasks.filter(Boolean).length} of 3 done</span>`)}
    ${bc('Worth a look', `<div class="look"><button type="button" data-a="open-ask" data-go="tax"><span class="tile">${I.spark}</span><span><b>You could save about ₹24,000 in tax</b><small>The new regime fits your declarations better.</small></span></button><button type="button" data-a="open-ask" data-go="rule"><span class="tile w">${I.clock}</span><span><b>One earned leave day lapses on 31 December</b><small>Ten more carry forward into next year.</small></span></button></div>`, 'c2', `<span class="chip v">From Engaze</span>`)}
    ${bc('Learning', ring(.4, '<b>Essentials of Gen AI</b><span class="sub">40% done, due Friday</span>'), '', link('Skills', 'skills'))}
    ${bc('Goals', ring(4 / 6, '<b>4 of 6 on track</b><span class="sub">Mid-year check-in is next</span>'), '', link('Performance', 'perf'))}
    ${bc('Today', `<ol class="tl"><li><time>09:30</time><span><b>Platform stand-up</b><small>Platform team</small></span></li><li><time>11:00</time><span><b>Release sync</b><small>Manoj Kumar</small></span></li><li><time>15:00</time><span><b>Hiring panel</b><small>Job requisition review</small></span></li></ol>${S.ooo ? '<p class="mut">Engaze has your out-of-office on for today.</p>' : ''}`, 'c2')}
    ${bc('Benefits', `<div class="tiles"><div>${I.heart}Family Care</div><div>${I.coin}Financial Wellness</div><div>${I.shield}Health cover</div><div>${I.learn}Learning budget</div></div>`, 'c2', link('Benefits', 'benefits'))}
  </div>`,
  profile: () => `<h1>Profile<small>${ME.n}, ${ME.role}</small></h1><div class="hgrid">
    ${bc('Work', list([['Role', ME.role], ['Team', 'Platform team'], ['Location', 'Pune office'], ['Manager', 'Manoj Kumar']]))}
    ${bc('Skills', `<div class="tiles"><div>Release planning</div><div>Code review</div><div>Mentoring</div><div>Hiring</div></div>`)}
    ${bc('Documents', list([['Offer letter', 'Signed', 'On file', 'g'], ['Tax declaration', 'Submitted for this year', 'On file', 'g'], ['Policy acknowledgements', 'One is waiting for you', 'To do']]))}
  </div>`,
  payroll: () => `<h1>Payroll and Finance<small>Pay, tax and reimbursements.</small></h1><div class="hgrid">
    ${bc('Last payslip', `<span class="big">${inr(152800)}</span><span class="sub">Net pay, credited to your account</span>`)}
    ${bc('Cost to company', `<span class="big">${inr(3200000)}</span><span class="sub">A year, illustrative</span>${askLink('Break it down with Engaze', 'ctc')}`)}
    ${bc('Tax', list([['Regime', 'Old regime', 'Declared'], ['Declarations', 'Submitted for this year', 'On file', 'g']]) + askLink('Compare the regimes', 'tax'))}
    ${bc('Reimbursements', list([['Cab reimbursement, Pune', 'Claimed last month', 'Paid', 'g'], ['Internet bill', 'Waiting for a bill', 'To do']]), 'c2')}
  </div>`,
  leave: () => `<h1>Leave and Absence<small>Balances, requests and the policies behind them.</small></h1><div class="hgrid">
    ${bc('Balances', leaveRows() + leaveNote())}
    ${bc('Requests', list([...(S.applied ? [['Sick leave', S.applied === 1 ? 'Today' : 'Today and tomorrow', 'Applied', 'g']] : []), ['Casual leave', 'Two days, last month', 'Approved', 'g'], ['Earned leave', 'Planned for next quarter', 'Not requested', 'n']]) + askLink('Request leave with Engaze', 'leave'))}
    ${bc('Policy in brief', list([['Earned leave', 'Up to 10 days carry forward into next year'], ['Sick leave', 'One day does not need a medical certificate']]) + askLink('Show the earned leave rule', 'rule'))}
  </div>`,
  time: () => `<h1>Time and Attendance<small>This week at a glance.</small></h1><div class="hgrid">
    ${bc('Hours this week', `<div class="rows lv">${[['Monday', 8], ['Tuesday', 8.5], ['Wednesday', 7.5], ['Thursday', 8], ['Friday', 0]].map(([d, h]) => `<div class="rw"><span>${d}</span><b>${h ? h + ' h' : 'Ahead'}</b><span class="bar"><i style="transform:scaleX(${h / 9})"></i></span></div>`).join('')}</div>`)}
    ${bc('Timesheet', list([['This week', 'Fills in from your calendar', 'Open', 'n'], ['Last week', 'Approved by Manoj Kumar', 'Approved', 'g']]))}
    ${bc('Attendance', list([['Work location', 'Pune office'], ['Regularisation', 'Nothing waiting', 'Clear', 'g']]))}
  </div>`,
  skills: () => `<h1>Skill Development<small>What to learn next.</small></h1><div class="hgrid">
    ${bc('In progress', ring(.4, '<b>Essentials of Gen AI</b><span class="sub">40% done, due Friday</span>'))}
    ${bc('Assigned', list([['Gen AI and LLMs', 'MyLearnings', 'Mandatory'], ['Essentials of Gen AI', 'MyLearnings', 'Assigned', 'g']]))}
    ${bc('Recommended', list([['Prompting for everyday work', 'MyLearnings', 'Recommended', 'g'], ['Giving useful feedback', 'MyLearnings', 'Recommended', 'g']]))}
  </div>`,
  perf: () => `<h1>Performance<small>Goals and feedback for this cycle.</small></h1><div class="hgrid">
    ${bc('Goals', ring(4 / 6, '<b>4 of 6 on track</b><span class="sub">Two need a look</span>'))}
    ${bc('Feedback', list([['From Manoj Kumar', 'On the release checklist', 'New', 'g'], ['For Arjun', 'Not written yet', 'To do']]) + askLink('Write feedback with Engaze', 'feedback'))}
    ${bc('Cycle', list([['Mid-year check-in', 'Next', 'Soon', 'n'], ['Year-end review', 'Later in the cycle', 'Later', 'n']]))}
  </div>`,
  benefits: () => `<h1>Benefits<small>What is available to you.</small></h1><div class="hgrid">
    ${bc('Cover', list([['Health insurance', 'Family floater', 'Active', 'g'], ['Retirement plan', 'Employer contribution', 'Active', 'g']]))}
    ${bc('Family and time', list([['Parental leave', 'Maternity, paternity and adoption support'], ['Flexible schedules', 'Agree them with your manager']]))}
    ${bc('Wellbeing and money', `<div class="tiles"><div>${I.heart}Family Care</div><div>${I.coin}Financial Wellness</div></div>`)}
  </div>`,
}

function shellHcm() {
  $hcm.innerHTML = `
  <aside class="nv" aria-label="Modules">
    <div class="brand">${MARK}<b>Engaze</b></div>
    <ul>${MODULES.map(([id, label, ic]) => `<li><button type="button" data-a="nav" data-m="${id}" aria-current="${S.page === id ? 'page' : 'false'}">${I[ic]}${label}</button></li>`).join('')}</ul>
    <div class="who"><span class="av-me" aria-hidden="true">${ME.i}</span><span><b>${ME.n}</b><small>${ME.role}</small></span></div>
  </aside>
  <div class="hm">
    <header class="tp">
      <button class="hb menu" type="button" data-a="navmenu" aria-label="Modules">${I.menu}</button>
      <form class="gs" id="gs" autocomplete="off">${I.search}<label class="sr" for="gq">Search or ask Engaze</label><input id="gq" placeholder="Search, or ask Engaze"></form>
      <span class="sp"></span>
      <button class="hb" type="button" aria-label="Notifications" style="position:relative">${I.bell}<i class="dot"></i></button>
      <span class="av-me" aria-hidden="true">${ME.i}</span>
    </header>
    <main class="pg" id="pg"><div class="pg-in" id="pgin"></div></main>
  </div>
  <div class="scrim-n" data-a="navmenu"></div>`
  page()
}
function page() {
  const pg = $('pg'), top = pg ? pg.scrollTop : 0
  $('pgin').innerHTML = PAGES[S.page]()
  pg.scrollTop = top
  $hcm.querySelectorAll('.nv li button').forEach(b => b.setAttribute('aria-current', b.dataset.m === S.page ? 'page' : 'false'))
}
function navTo(m) {
  S.page = m; document.body.dataset.nav = ''; page(); $('pg').scrollTop = 0
  if (!S.msgs.length) welcome()
}

/* ---------- the companion: one conversation, shown in the panel or maximised ---------- */
function shellCompanion() {
  $ez.innerHTML = `
  <header class="hd">${MARK}<b>Engaze</b><span class="sp"></span>
    <button class="hb x-exp" type="button" data-a="max" aria-label="Maximise Engaze">${I.expand}</button>
    <button class="hb x-cls" type="button" data-a="close" aria-label="Close Engaze">${I.x}</button>
    <button class="hb" type="button" data-a="menu" aria-label="More options" aria-haspopup="menu" aria-expanded="false">${I.dots}</button>
  </header>
  <div class="eb" id="eb"></div>`
  const cv = document.createElement('div')
  cv.className = 'cv is-co'; cv.id = 'cv'
  cv.innerHTML = `
    <div class="sc" id="sc"><div class="list" id="list" role="log" aria-live="polite"></div></div>
    <div class="next" id="next" aria-label="Suggestions"></div>
    <form class="in" id="in" autocomplete="off">
      <span class="av-bot" aria-hidden="true">${MARK}</span>
      <label class="sr" for="q">Ask Engaze</label>
      <input id="q" placeholder="Ask about leave, pay, tax or policies" enterkeyhint="send">
      <button class="snd" type="submit" aria-label="Send">${I.up}</button>
    </form>
    <p class="fine">Only you can see this conversation. Engaze confirms before it acts for you.</p>`
  $('eb').appendChild(cv)
}
function shellMax() {
  $mx.dataset.drawer = ''
  $mx.innerHTML = `
  <aside class="sb" id="sb" aria-label="Conversations">
    <div class="brand">${MARK}<b>Engaze</b></div>
    <button class="newc" type="button" data-a="restart">${I.plus}New conversation</button>
    <nav class="hist" id="hist"></nav>
    <div class="who"><span class="av-me" aria-hidden="true">${ME.i}</span><span><b>${ME.n}</b><small>${ME.role}</small></span></div>
  </aside>
  <main class="mn" id="mn">
    <header class="tb">
      <button class="hb menu-b" type="button" data-a="drawer" data-side="left" aria-label="Conversations">${I.menu}</button>
      <span class="brand">${MARK}<b>Engaze</b></span><span class="sp" style="flex:1"></span>
      <button class="hb info-b" type="button" data-a="drawer" data-side="right" aria-label="Your time off and what Engaze knows">${I.info}</button>
      <button class="hb mini-b" type="button" data-a="min" aria-label="Minimise to the companion">${I.shrink}</button>
    </header>
    <div id="mnHost" style="display:grid;min-height:0"></div>
  </main>
  <aside class="rc" id="rc" aria-label="Your time off and what Engaze knows"></aside>
  <div class="scrim" data-a="drawer-close"></div>`
  hist(); rail()
}
function hist() { const h = $('hist'); if (h) h.innerHTML = `<h3>Today</h3><span class="it on">${S.title || 'New conversation'}</span><h3>Earlier</h3>${EARLIER.map(t => `<span class="it">${t}</span>`).join('')}` }
function rail() {
  const r = $('rc'); if (!r) return
  r.innerHTML = `
  <button class="hb close" type="button" data-a="drawer-close" aria-label="Close">${I.x}</button>
  <section class="rcard"><h3>Your time off</h3>${leaveRows()}</section>
  <section class="rcard"><h3>What Engaze can see</h3><ul>${SEES.map(t => `<li><i></i>${t}</li>`).join('')}</ul></section>
  <section class="rcard"><h3>What Engaze remembers</h3><ul>${REMEMBERS.map(t => `<li><i></i>${t}</li>`).join('')}</ul></section>`
}
const WCARDS = {
  tax: ['You could save about ₹24,000 in tax', ART_BILLS], rule: ['One earned leave day lapses on 31 December', ART_TRIP],
  leave: [ASK.leave, '<img src="ill-tasks.webp" alt="">'], balance: [ASK.balance, ART_TRIP], ctc: [ASK.ctc, ART_BILLS], feedback: [ASK.feedback, '<img src="ill-tasks.webp" alt="">'], ooo: [ASK.ooo, ART_TRIP],
}
function welcome() {
  document.getElementById('wl')?.remove()
  const w = document.createElement('section')
  w.className = 'wl'; w.id = 'wl'
  const keys = ['tax', 'rule', ...(CHIPS[S.page] || CHIPS.home)]
  w.innerHTML = `<div class="car" id="car">${keys.map(k => `<button class="pc" type="button" data-a="ask" data-go="${k}"><span class="art">${WCARDS[k][1]}</span><p>${WCARDS[k][0]}</p></button>`).join('')}</div>
    <p class="disc">Responses generated by AI. Never share sensitive information.</p>
    <div class="gb"><div class="bub"><b>Good morning, ${ME.f}.</b> Two things are worth a look today: the tax saving and the earned leave day. Or ask me anything about your leave, pay or policies.</div><span class="av-bot" aria-hidden="true">${MARK}</span></div>`
  $('list').prepend(w)
  $('sc').scrollTop = 0
  const car = $('car'); if (car) car.scrollLeft = 0
}
function hideWelcome() {
  const w = $('wl'); if (!w) return
  if (S.instant) return w.remove()
  w.classList.add('out'); setTimeout(() => w.remove(), 180)
}

/* ---------- messages ---------- */
const checkRow = t => `<li>${I.check}${t}</li>`
const PEOPLE = `<p class="line">I’ll tell <span class="av-s" aria-hidden="true">M</span> <b>Manoj Kumar</b>, your manager, and the <b>Platform team</b></p>`
const CARDS = {
  leave(m) {
    const d = m.days, after = S.sick - d
    if (m.stage === 'applied') return `<div class="cd ok-c"><span class="bd">${I.check}</span><span class="tx"><b>Sick leave applied for ${d === 1 ? 'today' : 'today and tomorrow'}</b><small>Approved within policy. Manoj and the Platform team know you’re out.</small></span>${m.secs > 0 ? `<button class="und" type="button" data-a="undo" data-id="${m.id}">${I.undo}<span>Undo · <span id="u${m.id}">${m.secs}</span>s</span></button>` : ''}</div>`
    if (m.stage === 'undone') return `<div class="cd"><p class="note-c">Undone. Your sick leave balance is back to ${S.sick} days, and nothing else changes.</p></div>`
    const busy = m.stage === 'applying'
    return `<div class="cd"><div class="cd-h"><span class="tg">Sick leave</span><span class="tg o">Leave policy §3.2</span></div>
      <dl class="fx"><div><dt>When</dt><dd>${d === 1 ? 'Today' : 'Today and tomorrow'}</dd></div><div><dt>Length</dt><dd>${d} day${d > 1 ? 's' : ''}</dd></div><div><dt>Balance after</dt><dd>${after} of 12 days</dd></div></dl>
      ${m.edit ? `<div class="stepper"><span>Days</span><button type="button" data-a="days" data-d="-1" data-id="${m.id}" aria-label="One day less"${d <= 1 ? ' disabled' : ''}>−</button><b>${d}</b><button type="button" data-a="days" data-d="1" data-id="${m.id}" aria-label="One day more"${d >= 2 || d >= S.sick ? ' disabled' : ''}>+</button></div>` : ''}
      ${PEOPLE}
      <p class="strip">${I.shield}Within policy.${d === 1 ? ' One day doesn’t need a medical certificate.' : ''}</p>
      <div class="acts"><button class="pill p" type="button" data-a="apply" data-id="${m.id}"${busy ? ' disabled' : ''}>${busy ? 'Applying…' : 'Apply sick leave'}</button><button class="pill s" type="button" data-a="change" data-id="${m.id}"${busy ? ' disabled' : ''}>${m.edit ? 'Done' : 'Change'}</button></div></div>`
  },
  ooo(m) {
    if (m.state === 'discarded') return ''
    if (m.state === 'on') return `<div class="cd"><div class="cd-h"><span class="tg n">Out-of-office</span><small>Today until tomorrow, 9 am</small></div><div class="msg-box">${OOO_TEXT}</div><p class="strip">${I.check}Out-of-office is on until tomorrow, 9 am.</p></div>`
    return `<div class="cd"><div class="cd-h"><span class="tg n">Out-of-office</span><small>Today until tomorrow, 9 am</small></div><div class="msg-box">${OOO_TEXT}</div>
      <div class="acts"><button class="pill p" type="button" data-a="turnon" data-id="${m.id}">Turn it on</button><button class="pill s" type="button" data-a="discard" data-id="${m.id}">Discard</button></div></div>`
  },
  balance() {
    const row = (l, n, of) => `<div class="rw"><span>${l}</span><b>${n} of ${of} left</b><span class="bar"><i style="transform:scaleX(${n / of})"></i></span></div>`
    return `<div class="cd"><div class="rows">${row('Sick leave', S.sick, 12)}${row('Casual leave', 4, 10)}${row('Earned leave', 11, 18)}</div><p class="note-c">One earned leave day lapses on 31 December. Ten more carry forward into next year.</p></div>`
  },
  ctc() {
    const row = (l, n, p) => `<div class="rw"><span>${l}</span><b>${inr(n)}</b><span class="bar"><i style="transform:scaleX(${p / 100})"></i></span></div>`
    return `<div class="cd"><div class="cd-h"><span class="tg">Cost to company</span><small>${inr(3200000)} a year</small></div><div class="rows">${row('Fixed pay', 1984000, 62)}${row('Variable pay', 576000, 18)}${row('Benefits and retirement', 640000, 20)}</div><p class="note-c">Illustrative figures for this prototype.</p></div>`
  },
  tax() {
    return `<div class="cd"><div class="cd-h"><span class="tg">Tax, this year</span><small>From your declarations</small></div><div class="cmp"><div><small>Old regime</small><b>${inr(312000)}</b></div><div class="best"><small>New regime</small><b>${inr(288000)}</b></div></div><p class="note-c">About ${inr(24000)} less with the new regime. I won’t change your regime without asking.</p></div>`
  },
  feedback(m) {
    return `<div class="cd"><div class="cd-h"><span class="tg">Feedback</span><small>For Arjun</small></div><div class="msg-box">${m.short ? FEEDBACK_SHORT : FEEDBACK_LONG}</div><div class="acts"><button class="pill p" type="button" data-a="copy" data-id="${m.id}">Copy draft</button><button class="pill s" type="button" data-a="shorter" data-id="${m.id}"${m.short ? ' disabled' : ''}>${m.short ? 'Shortened' : 'Make it shorter'}</button></div></div>`
  },
}
const TEXT = {
  leave: 'Sorry you’re unwell, Esha. Rest up. I’ve got sick leave ready for today. Have a look before I apply it.',
  balance: 'Here’s where your leave stands, Esha.',
  ctc: 'Here’s your CTC breakup for this year.',
  tax: 'Here’s the comparison, using the declarations you’ve already made.',
  rule: 'Earned leave carries forward up to 10 days into the next year. Anything above that lapses on 31 December. You have 11 earned days left, so 1 day lapses unless you use it.',
  feedback: 'Here’s a first draft for Arjun. Edit it, or ask me to make it shorter.',
  hi: `Hi ${ME.f}. What can I get done for you today?`,
  fallback: 'I can help with your leave, pay, tax and company policies, and I check with you before I act. Try one of these.',
}
const botHtml = m => {
  const shown = (m.checks || []).slice(0, m.n || 0)
  const empty = !shown.length && !m.t && !m.c
  const rv = k => (m.last === k ? ' rv' : '')
  const card = m.c && CARDS[m.k] ? CARDS[m.k](m) : ''
  return `<div class="bt"><span class="av-bot" aria-hidden="true">${MARK}</span><div class="bb">
    ${empty ? '<div class="typing" aria-label="Engaze is working"><i></i><i></i><i></i></div>' : ''}
    ${shown.length ? `<ul class="ck">${shown.map((t, i) => `<li class="${rv('c' + i).trim()}">${I.check}${t}</li>`).join('')}</ul>` : ''}
    ${m.t ? `<div class="bub${rv('t')}">${m.text}</div>` : ''}
    ${card ? `<div class="${rv('card').trim()}">${card}</div>` : ''}
  </div></div>`
}
const html = m => m.who === 'me' ? `<div class="bub">${esc(m.text)}</div>` : botHtml(m)
function put(m, anim = true) {
  S.msgs.push(m)
  const el = document.createElement('div')
  el.className = `m ${m.who === 'me' ? 'me' : 'bot'} ${anim && !S.instant ? 'a' : ''}`
  el.id = 'm' + m.id
  el.innerHTML = html(m)
  $('list').appendChild(el)
  end()
  return m
}
const upd = m => { const el = $('m' + m.id); if (el) el.innerHTML = html(m); m.last = null; end() }
function end() { const sc = $('sc'); if (!sc) return; requestAnimationFrame(() => { sc.scrollTop = sc.scrollHeight }) }
const busy = on => { S.busy = on; $('in').classList.toggle('busy', on) }
function nextRow(keys) {
  S.next = keys
  const n = $('next'); if (!n) return
  n.innerHTML = keys.map(k => `<button type="button" data-a="ask" data-go="${k}">${I.spark}${ASK[k]}</button>`).join('')
}
const toast = t => { const host = S.mode === 'max' ? $('mn') : $ez; const o = host.querySelector('.toast'); o && o.remove(); const el = document.createElement('div'); el.className = 'toast'; el.textContent = t; host.appendChild(el); setTimeout(() => el.remove(), 1800) }

/* ---------- modes: closed, panel over the HCM, maximised ---------- */
function setMode(m) {
  if (m === 'max' && narrow()) m = 'panel'
  if (SOLO) m = 'panel'
  S.mode = m; document.body.dataset.mode = m
  const cv = $('cv')
  const host = m === 'max' ? $('mnHost') : $('eb')
  if (cv.parentElement !== host) host.appendChild(cv)
  cv.classList.toggle('is-mx', m === 'max'); cv.classList.toggle('is-co', m !== 'max')
  $ez.classList.toggle('closed', m !== 'panel')
  $mx.classList.toggle('on', m === 'max')
  $fab.innerHTML = m === 'closed' ? MARK : I.x
  $fab.setAttribute('aria-label', m === 'closed' ? 'Open Engaze' : 'Close Engaze')
  $fab.setAttribute('aria-expanded', m !== 'closed')
  document.querySelector('.menu')?.remove()
  if (!S.msgs.length) $('sc').scrollTop = 0; else end()
  if (m !== 'closed' && !S.instant && !EMBED) setTimeout(() => $('q')?.focus({ preventScroll: true }), 340)
}
function openPanel() { if (S.mode === 'closed') { setMode('panel'); if (!S.msgs.length) post(1) } }

/* ---------- the conversation ---------- */
function ask(text, go) {
  if (S.busy) return
  go = go || route(text)
  hideWelcome()
  if (!S.title && TITLE[go]) { S.title = TITLE[go]; hist() }
  put({ id: uid++, who: 'me', text })
  nextRow([]); busy(true)
  later(() => answer(go), 350)
}
function answer(go) {
  const checks = {
    leave: ['Sick leave, for today', `${S.sick} of 12 days left`, 'What the policy allows', 'Manoj and the Platform team'],
    ooo: ['Looked at your calendar for today', 'Matched the tone of your last out-of-office'],
  }[go]
  const m = put({ id: uid++, who: 'bot', k: go === 'leave' || go === 'ooo' ? go : (TEXT[go] ? go : 'fallback'), checks, n: 0, t: 0, c: 0, text: TEXT[go === 'ooo' ? 'x' : go] || '', days: 1, stage: 'card', state: 'draft', secs: 30 })
  if (go === 'leave') post(2)
  if (go === 'ooo') post(5)
  const done = key => { busy(false); nextRow(NEXT[key]) }
  if (checks) {
    checks.forEach((_, i) => later(() => { m.n = i + 1; m.last = 'c' + i; upd(m) }, 450 + i * 420))
    const after = 450 + checks.length * 420
    if (go === 'leave') later(() => { m.t = 1; m.last = 't'; upd(m) }, after + 300)
    later(() => { m.c = 1; m.last = 'card'; upd(m); done(go); if (go === 'leave') post(3) }, after + (go === 'leave' ? 700 : 300))
  } else {
    later(() => { m.t = 1; m.c = 1; m.last = 'card'; upd(m); done(m.k) }, 750)
  }
  return m
}
function apply(m) {
  if (S.busy || m.stage !== 'card') return
  m.stage = 'applying'; upd(m); busy(true)
  later(() => {
    S.sick -= m.days; S.applied = m.days; m.stage = 'applied'; m.secs = 30; m.last = 'card'; upd(m); rail(); page(); busy(false); nextRow(NEXT.applied); post(4)
    if (!S.instant) timers.push(setInterval(() => { if (m.stage !== 'applied' || m.secs <= 0) return; m.secs--; const u = $('u' + m.id); if (m.secs > 0 && u) u.textContent = m.secs; else upd(m) }, 1000))
  }, 850)
}
function undo(m) {
  if (m.stage !== 'applied') return
  S.sick += m.days; S.applied = 0; m.stage = 'undone'; upd(m); rail(); page(); nextRow(NEXT.undone)
}
function turnOn(m) {
  if (S.busy || m.state !== 'draft') return
  m.state = 'on'; S.ooo = true; m.last = 'card'; upd(m); page(); nextRow(NEXT.on); post(6)
}
/* A new conversation clears the thread; the HCM data (balances, tasks) stays as it is. */
function newChat() {
  timers.forEach(t => { clearTimeout(t); clearInterval(t) }); timers = []
  Object.assign(S, chat()); $('list').innerHTML = ''; welcome(); hist(); nextRow([]); busy(false)
}
/* Back to the start of the demo: HCM home, companion closed, every balance as it was. */
function boot() {
  reset(); shellHcm(); shellCompanion(); shellMax(); welcome(); nextRow([]); setMode('closed')
}
const quick = fn => { S.instant = true; fn(); S.instant = false; S.busy = false; busy(false) }

/* Jump to a moment: everything before it plays instantly, the moment itself plays live. */
function goto(step) {
  boot()
  if (step <= 0) return post(0)
  setMode('panel'); post(1)
  if (step === 1) return
  if (step === 2) return ask(ASK.leave, 'leave')
  quick(() => ask(ASK.leave, 'leave'))
  const m = S.msgs.find(x => x.k === 'leave')
  if (step === 3) return post(3)
  if (step === 4) return apply(m)
  quick(() => apply(m))
  setMode('max')
  if (step === 5) return ask(ASK.ooo, 'ooo')
  quick(() => ask(ASK.ooo, 'ooo'))
  turnOn(S.msgs.find(x => x.k === 'ooo'))
}

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) { document.querySelector('.menu')?.remove(); return }
  const a = b.dataset.a, m = S.msgs.find(x => x.id === +b.dataset.id)
  if (a !== 'menu') document.querySelector('.menu')?.remove()
  if (a === 'nav') return navTo(b.dataset.m)
  if (a === 'navmenu') { document.body.dataset.nav = document.body.dataset.nav === 'open' ? '' : 'open'; return }
  if (a === 'open') { openPanel(); return }
  if (a === 'open-ask') { openPanel(); return ask(ASK[b.dataset.go], b.dataset.go) }
  if (a === 'ask') { $mx.dataset.drawer = ''; return ask(ASK[b.dataset.go], b.dataset.go) }
  if (a === 'max') return setMode('max')
  if (a === 'min') return setMode('panel')
  if (a === 'close') return setMode('closed')
  if (a === 'restart') { $mx.dataset.drawer = ''; return newChat() }
  if (a === 'reset') return boot()
  if (a === 'menu') {
    const o = $ez.querySelector('.menu'); if (o) { o.remove(); b.setAttribute('aria-expanded', 'false'); return }
    b.setAttribute('aria-expanded', 'true')
    const el = document.createElement('div'); el.className = 'menu'; el.setAttribute('role', 'menu')
    el.innerHTML = `<button type="button" role="menuitem" data-a="restart">${I.restart}Start a new conversation</button><button type="button" role="menuitem" data-a="close">${I.x}Close Engaze</button>${EMBED ? '' : `<button type="button" role="menuitem" data-a="reset">${I.restart}Reset the prototype</button>`}`
    $ez.appendChild(el); return
  }
  if (a === 'drawer') { $mx.dataset.drawer = $mx.dataset.drawer === b.dataset.side ? '' : b.dataset.side; return }
  if (a === 'drawer-close') { $mx.dataset.drawer = ''; return }
  if (a === 'task') { S.tasks[+b.dataset.i] = !S.tasks[+b.dataset.i]; return page() }
  if (!m) return
  if (a === 'apply') return apply(m)
  if (a === 'undo') return undo(m)
  if (a === 'change') { m.edit = !m.edit; return upd(m) }
  if (a === 'days') { m.days = Math.max(1, Math.min(2, S.sick, m.days + +b.dataset.d)); return upd(m) }
  if (a === 'turnon') return turnOn(m)
  if (a === 'discard') { m.state = 'discarded'; m.c = 0; m.text = 'Discarded. Nothing was turned on.'; m.t = 1; m.last = 't'; upd(m); nextRow(NEXT.discarded); return }
  if (a === 'shorter') { m.short = true; upd(m); return }
  if (a === 'copy') { navigator.clipboard?.writeText(m.short ? FEEDBACK_SHORT : FEEDBACK_LONG).catch(() => {}); return toast('Copied') }
})
document.addEventListener('submit', e => {
  e.preventDefault()
  if (e.target.id === 'gs') { const q = $('gq'), v = q.value.trim(); q.value = ''; openPanel(); if (v) ask(v); return }
  const q = $('q'), v = q.value.trim(); if (!v || S.busy) return; q.value = ''; e.target.classList.remove('has'); ask(v)
})
document.addEventListener('input', e => { if (e.target.id === 'q') e.target.form.classList.toggle('has', !!e.target.value.trim()) })
document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (document.querySelector('.menu')) return document.querySelector('.menu').remove(); if ($mx.dataset.drawer) { $mx.dataset.drawer = ''; return } if (S.mode === 'max') setMode('panel'); else if (S.mode === 'panel') setMode('closed') })
$fab.addEventListener('click', () => { if (S.mode === 'closed') openPanel(); else setMode('closed') })

/* ---------- boot ---------- */
boot()
window.addEventListener('message', e => { const d = e.data; if (d && d.type === 'engaze:goto' && Number.isInteger(d.step)) goto(Math.max(0, Math.min(STEPS.length - 1, d.step))) })
if (EMBED && parent !== window) parent.postMessage({ type: 'engaze:ready', steps: STEPS }, '*')
const st = +new URLSearchParams(location.search).get('step'); if (st) goto(st)

/* One kind of question, asked on its own: the case page uses this to show each type of interaction. */
window.addEventListener('message', e => { const d = e.data; if (d && d.type === 'engaze:ask' && ASK[d.go]) { boot(); setMode('panel'); later(() => ask(ASK[d.go], d.go), 250) } })

/* ---------- demo mode: ?demo=1 plays one working morning on a loop, with a ghost cursor on the real controls ---------- */
if (DEMO) (async () => {
  document.documentElement.classList.add('demo')
  const sleep = ms => new Promise(r => setTimeout(r, ms))
  let paused = false
  const send = m => { try { parent.postMessage(Object.assign({ type: 'engaze:demo' }, m), '*') } catch (_) {} }
  addEventListener('message', e => { const d = e.data || {}; if (d.type === 'engaze:pause') paused = true; if (d.type === 'engaze:play') paused = false })
  const g = document.createElement('div'); g.className = 'ghost'
  g.innerHTML = '<i></i><svg viewBox="0 0 22 22" aria-hidden="true"><path d="M3 2l15 7.5-6.3 1.7L9.6 18z" fill="#14152B" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>'
  document.body.appendChild(g)
  const gate = async () => { while (paused) await sleep(150) }
  const rest = async ms => { const t = Date.now(); while (Date.now() - t < ms) { await gate(); await sleep(100) } }
  const seen = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden' }
  const find = (sel, txt) => [...document.querySelectorAll(sel)].filter(seen).filter(e => !txt || e.textContent.includes(txt)).pop()
  const wait = async (sel, txt, ms = 6000) => { const t = Date.now(); let el; while (!(el = find(sel, txt)) && Date.now() - t < ms) await sleep(80); return el }
  const to = async el => { if (!el) return; const r = el.getBoundingClientRect(); g.style.transform = `translate(${r.left + Math.min(r.width / 2, 70)}px,${r.top + r.height / 2}px)`; await sleep(650) }
  const click = async (sel, txt, after = 700) => { await gate(); const el = await wait(sel, txt); if (!el) return; el.scrollIntoView({ block: 'nearest' }); await to(el); g.classList.add('press'); await sleep(140); el.click(); g.classList.remove('press'); await rest(after) }
  const type = async (go, after) => {
    await gate(); const q = await wait('#q'); if (!q) return
    await to(q); q.focus({ preventScroll: true }); q.value = ''
    for (const ch of ASK[go]) { await gate(); q.value += ch; q.form.classList.add('has'); await sleep(34) }
    await rest(300); await to(find('.snd')); g.classList.add('press'); await sleep(140); q.value = ''; q.form.classList.remove('has'); g.classList.remove('press'); ask(ASK[go], go); await rest(after)
  }
  const STEPS = [
    ['The HCM home', 'Esha starts on the home page she already uses. Leave, pay, tasks and learning, with Engaze one tap away.', async () => { await rest(2200); await click('#fab', null, 1400) }],
    ['Informational', 'She asks for her leave balance. A short answer, with where it came from.', async () => { await type('balance', 2600) }],
    ['Transactional', 'She needs a sick day. Engaze checks the balance, the policy and who to tell, then prepares the leave.', async () => { await type('leave', 4200) }],
    ['Confirm before acting', 'Nothing happens until she applies it. The balance behind the panel updates, and undo stays open.', async () => { await click('[data-a=apply]', null, 2600) }],
    ['The workspace', 'She expands Engaze into the full workspace. The same conversation comes with her.', async () => { await click('[data-a=max]', null, 1600) }],
    ['Visualisation', 'Her pay, broken down, in the shape that makes it easiest to read.', async () => { await type('ctc', 3000) }],
    ['Generative', 'An out-of-office drafted in her tone, from her calendar. She turns it on.', async () => { await type('ooo', 3400); await click('[data-a=turnon]', null, 2000) }],
    ['Back to the page', 'Everything she did shows where she works: one day less of sick leave, and the out-of-office on.', async () => { await click('[data-a=min]', null, 900); await click('[data-a=close]', null, 3200) }],
  ]
  send({ ev: 'ready', steps: STEPS.map(s => [s[0], s[1]]) })
  for (;;) {
    boot(); g.style.transform = 'translate(70vw,70vh)'; await sleep(600)
    for (let i = 0; i < STEPS.length; i++) { await gate(); send({ ev: 'step', i }); await STEPS[i][2]() }
    await rest(400); document.documentElement.classList.add('leaving'); await sleep(500); document.documentElement.classList.remove('leaving')
  }
})()
})()
