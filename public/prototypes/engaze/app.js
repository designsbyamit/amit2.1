// Engaze, the workplace companion: rebuilt to match the shipped screens.
// One conversation in seven moments: greeting, to-dos, trainings, benefits, a drafted leave email, a flight reimbursement, a thank-you.
// Illustrative data throughout. Esha is a design archetype from the case study, not a real person.
// ?embed=1 shows only the companion and listens for {type:'engaze:goto',step} from the case study page.
(() => {
const EMBED = new URLSearchParams(location.search).has('embed')
if (EMBED) document.documentElement.classList.add('embed')
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

const MARK = `<svg class="mk" viewBox="0 0 113 129" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M55.1 0.4 L54.2 0.6 L51.6 2.1 L49.6 3.0 L47.5 4.9 L44.0 6.2 L42.0 7.9 L40.1 8.8 L37.8 10.5 L34.9 11.8 L32.9 13.4 L29.8 14.5 L29.0 15.0 L27.6 16.5 L26.9 17.0 L25.9 18.0 L25.5 18.6 L25.1 20.1 L25.1 21.4 L25.0 21.5 L25.0 26.8 L25.1 26.9 L25.1 27.9 L25.0 28.0 L25.0 68.1 L24.9 68.2 L24.9 69.6 L24.5 70.4 L23.1 71.6 L22.5 71.9 L21.4 71.9 L20.8 71.5 L19.9 70.5 L19.5 69.1 L19.5 28.2 L19.4 28.1 L19.4 27.5 L18.9 26.4 L17.4 24.5 L16.6 24.0 L15.6 23.9 L14.5 24.4 L13.0 25.9 L12.5 26.8 L12.2 27.6 L12.2 30.4 L12.1 30.5 L12.1 35.1 L12.2 35.2 L12.1 61.9 L11.8 63.1 L11.1 64.4 L10.2 65.1 L9.4 65.1 L8.6 64.8 L8.0 64.1 L7.2 63.0 L6.8 61.1 L6.8 35.4 L6.4 33.5 L6.0 32.5 L5.2 31.6 L4.4 31.2 L2.4 31.2 L1.2 31.6 L0.6 32.2 L0.1 33.8 L0.1 61.8 L0.2 61.9 L0.2 62.6 L0.1 62.8 L0.1 66.8 L0.2 66.9 L0.2 67.5 L0.6 68.4 L1.4 69.1 L2.9 70.0 L4.4 71.2 L7.0 72.8 L8.2 73.9 L9.2 74.5 L12.0 75.5 L14.2 77.2 L17.2 78.6 L18.8 79.8 L20.0 80.4 L21.9 81.0 L24.1 83.1 L27.1 84.2 L29.1 85.9 L30.4 86.5 L31.2 86.8 L32.5 87.4 L34.5 88.8 L37.1 89.9 L38.8 91.2 L41.6 92.9 L43.2 94.2 L44.9 95.1 L45.8 96.0 L46.0 97.1 L45.5 99.0 L44.8 99.8 L44.0 100.0 L42.6 100.0 L41.5 99.6 L40.1 98.4 L36.4 96.8 L34.9 95.5 L32.4 94.4 L29.8 92.4 L27.0 91.2 L24.9 89.6 L22.5 88.4 L20.4 86.9 L16.8 85.4 L14.9 83.8 L12.1 82.2 L10.6 81.1 L7.2 79.8 L5.5 78.2 L4.2 77.9 L2.8 78.2 L1.8 78.8 L1.0 79.5 L0.5 80.6 L0.4 82.0 L0.6 82.8 L1.1 83.4 L2.9 84.5 L3.9 85.4 L7.2 87.2 L8.9 88.6 L11.9 89.9 L14.2 91.6 L17.2 93.0 L18.6 94.1 L19.9 94.8 L21.8 95.4 L24.1 97.5 L26.0 98.1 L27.0 98.6 L28.6 100.0 L29.6 100.6 L31.9 101.5 L33.4 102.9 L33.9 104.0 L33.9 105.0 L33.6 105.5 L32.9 106.1 L32.0 106.5 L30.8 106.8 L30.6 106.6 L29.9 106.6 L27.5 105.9 L26.4 105.2 L24.9 104.0 L23.6 103.4 L20.9 101.5 L19.6 100.9 L18.2 100.5 L16.9 99.9 L14.6 98.0 L12.2 96.8 L10.9 95.5 L9.9 95.0 L8.4 94.6 L6.9 94.0 L5.6 92.8 L5.0 92.4 L3.9 92.2 L1.8 93.0 L1.0 93.8 L0.5 94.8 L0.4 96.5 L0.6 97.1 L1.5 98.0 L2.4 98.5 L4.4 100.1 L6.6 101.2 L8.8 102.9 L11.2 103.9 L13.8 105.8 L17.2 107.4 L18.8 108.5 L20.1 109.1 L21.8 109.6 L23.9 111.8 L27.5 113.2 L28.9 114.4 L29.9 114.9 L32.0 115.0 L33.1 114.8 L34.2 114.2 L36.0 112.8 L38.6 111.5 L40.8 109.9 L43.5 108.8 L45.1 107.4 L46.1 106.8 L48.6 105.8 L50.4 104.4 L53.6 102.9 L55.9 101.2 L58.2 100.2 L60.9 98.4 L63.2 97.4 L65.5 95.5 L68.5 94.4 L70.6 92.8 L71.8 92.2 L73.5 91.1 L74.9 90.0 L76.0 89.5 L77.5 89.4 L77.6 89.2 L79.2 89.4 L79.8 89.6 L80.5 90.4 L80.8 91.1 L80.8 92.8 L80.4 93.6 L79.9 94.1 L77.6 95.1 L76.2 96.0 L75.1 97.0 L73.0 98.0 L71.0 99.8 L70.0 100.2 L68.4 100.6 L67.1 101.1 L65.5 102.6 L63.0 103.9 L61.0 105.4 L57.9 106.6 L55.8 108.5 L52.6 109.8 L51.2 110.9 L50.0 111.6 L47.5 112.4 L45.5 114.2 L43.1 115.5 L42.1 116.6 L41.5 118.1 L41.4 119.2 L41.6 119.9 L42.5 120.6 L44.2 121.2 L45.2 121.2 L48.2 120.4 L49.2 119.8 L50.5 118.6 L53.8 117.1 L55.4 115.9 L58.2 114.6 L60.1 113.1 L63.0 111.6 L65.1 110.0 L68.9 108.5 L70.4 107.2 L72.9 105.9 L74.9 104.4 L75.6 104.0 L77.1 103.6 L78.9 103.6 L79.9 104.0 L80.4 104.5 L80.8 105.5 L80.6 107.5 L80.0 108.4 L78.6 109.1 L77.2 109.6 L74.9 111.5 L72.6 112.6 L70.8 114.2 L68.0 115.1 L67.0 115.6 L65.8 116.9 L62.6 118.4 L61.0 119.8 L59.5 120.5 L58.5 120.8 L57.8 121.1 L54.6 124.1 L54.2 124.9 L54.2 126.1 L54.9 127.9 L55.9 128.8 L57.2 128.9 L58.6 128.5 L59.6 128.0 L61.1 126.9 L63.2 125.8 L64.6 124.6 L66.1 123.9 L67.2 123.6 L68.8 123.0 L70.2 121.8 L73.1 120.1 L74.6 118.9 L77.6 117.6 L80.2 115.6 L83.2 114.6 L85.4 112.6 L86.0 112.2 L87.2 110.9 L87.8 109.0 L87.8 90.8 L87.9 90.6 L87.9 86.5 L87.8 86.4 L87.8 78.8 L87.9 78.6 L87.9 77.5 L87.8 77.4 L87.8 73.5 L87.9 73.4 L87.8 61.6 L88.1 60.2 L88.8 59.0 L89.9 57.9 L90.8 57.5 L91.2 57.5 L91.9 57.8 L92.9 58.6 L93.4 59.9 L93.4 61.2 L93.2 61.4 L93.2 65.0 L93.4 65.1 L93.4 70.9 L93.2 71.0 L93.4 93.9 L93.2 94.0 L93.2 96.5 L93.4 96.6 L93.4 101.2 L93.9 102.8 L94.6 103.8 L95.9 105.0 L96.6 105.4 L97.2 105.4 L98.6 104.6 L99.9 103.2 L100.4 102.2 L100.5 101.6 L100.5 81.8 L100.6 81.6 L100.5 68.0 L100.9 66.6 L101.5 65.4 L102.5 64.4 L103.6 64.5 L104.9 65.5 L105.4 66.4 L105.8 67.8 L105.8 69.5 L105.9 69.6 L105.9 80.6 L106.0 80.8 L106.0 93.5 L106.1 93.6 L106.1 94.5 L106.5 96.2 L106.9 97.0 L107.4 97.5 L108.1 97.9 L110.5 97.8 L111.4 97.4 L112.1 96.5 L112.5 95.1 L112.5 93.9 L112.6 93.8 L112.6 66.6 L112.8 66.5 L112.8 65.1 L112.6 65.0 L112.6 62.0 L112.2 61.0 L111.4 60.1 L110.5 59.6 L109.0 58.4 L106.4 57.0 L103.8 54.9 L100.9 53.8 L99.2 52.4 L95.9 50.8 L94.4 49.6 L93.1 49.0 L91.0 48.2 L88.8 46.1 L85.4 44.8 L83.4 43.1 L80.4 41.8 L79.1 40.9 L77.6 40.1 L76.0 39.5 L73.5 37.6 L71.2 36.4 L69.6 35.0 L68.0 34.2 L67.4 33.8 L66.9 32.6 L67.0 31.4 L67.4 30.5 L68.1 29.8 L69.1 29.5 L70.0 29.5 L71.1 29.9 L72.9 31.4 L75.1 32.1 L76.1 32.6 L78.4 34.4 L81.0 35.5 L82.6 36.8 L86.2 38.4 L87.5 39.4 L89.6 40.6 L92.8 42.9 L94.9 43.8 L97.0 45.2 L100.6 47.1 L102.0 48.1 L105.5 49.5 L107.1 51.0 L107.8 51.4 L108.4 51.5 L109.4 51.4 L110.6 50.9 L112.0 49.5 L112.5 48.2 L112.5 47.0 L112.1 46.2 L111.6 45.8 L109.9 44.8 L108.2 43.4 L106.2 42.4 L103.8 40.5 L101.0 39.4 L98.9 37.8 L95.8 36.4 L93.9 35.0 L92.9 34.5 L91.2 34.0 L90.5 33.5 L89.8 32.5 L88.9 31.8 L87.6 31.2 L86.5 31.0 L85.1 30.2 L83.5 28.9 L81.5 27.8 L80.0 26.2 L79.2 25.0 L79.2 24.1 L80.1 23.2 L81.4 22.8 L82.8 22.8 L85.6 23.8 L88.6 25.9 L89.9 26.5 L92.4 28.4 L95.1 29.5 L97.2 31.1 L100.5 32.6 L102.1 33.9 L105.9 35.4 L107.2 36.8 L108.5 37.1 L109.4 37.0 L111.1 36.2 L111.8 35.6 L112.4 34.5 L112.5 32.8 L112.2 32.1 L111.6 31.4 L110.4 30.6 L108.8 29.2 L105.6 27.6 L103.6 26.0 L100.9 24.9 L99.1 23.5 L97.5 22.6 L95.6 21.9 L94.0 20.6 L93.0 20.1 L91.1 19.5 L90.4 19.0 L88.6 17.2 L86.6 16.6 L85.6 16.1 L83.9 14.8 L82.9 14.2 L81.8 14.1 L81.6 14.2 L79.9 14.4 L78.5 14.9 L77.0 16.1 L74.2 17.6 L72.5 19.0 L71.2 19.6 L69.9 20.0 L68.8 20.5 L65.8 22.8 L64.1 23.5 L62.2 24.9 L59.9 25.9 L57.0 28.0 L53.9 29.4 L52.0 30.8 L49.6 31.8 L47.5 33.6 L44.2 34.9 L42.4 36.4 L40.4 37.5 L38.0 39.1 L36.6 39.6 L35.0 39.6 L33.9 39.2 L33.1 38.6 L32.6 37.2 L32.6 36.1 L32.9 35.6 L33.5 35.0 L36.1 33.6 L37.8 32.4 L39.9 31.5 L41.9 29.6 L42.5 29.2 L45.2 28.4 L47.4 26.6 L50.0 25.4 L52.0 23.9 L55.8 22.4 L57.5 21.0 L60.0 19.6 L61.8 18.4 L64.6 17.0 L67.1 15.2 L69.9 14.0 L71.1 12.9 L71.6 11.5 L71.6 10.5 L71.2 9.5 L70.4 8.6 L68.6 7.8 L67.4 7.8 L64.1 9.0 L62.0 10.6 L59.2 11.9 L57.1 13.5 L54.5 14.6 L51.6 16.5 L49.6 17.4 L48.0 18.9 L47.2 19.4 L43.8 20.8 L42.1 22.1 L40.0 23.2 L38.2 24.6 L37.0 25.2 L35.2 25.6 L33.8 25.5 L33.0 25.1 L32.4 24.2 L32.2 23.0 L32.8 21.5 L33.6 20.6 L35.5 19.6 L37.5 18.1 L39.9 17.1 L42.1 15.1 L45.9 13.8 L47.1 12.6 L49.9 11.1 L51.5 9.9 L53.2 9.0 L55.0 8.5 L55.8 8.1 L56.9 7.1 L57.8 6.0 L58.4 4.9 L58.6 3.9 L58.5 2.4 L58.2 1.6 L57.5 0.8 L56.8 0.4Z M55.8 36.9 L57.1 36.9 L59.9 37.8 L63.5 40.1 L64.6 40.5 L65.9 41.1 L67.4 42.2 L70.8 43.8 L72.9 45.8 L75.9 46.9 L77.6 48.2 L79.5 49.2 L80.2 49.9 L80.8 50.9 L80.9 52.5 L81.0 52.6 L81.0 68.0 L80.9 68.1 L80.6 71.5 L80.2 73.4 L79.8 74.4 L79.0 75.2 L78.4 76.4 L77.2 79.5 L73.8 83.1 L72.8 83.8 L71.1 85.2 L69.9 85.9 L67.2 86.8 L65.5 88.2 L62.5 89.8 L60.9 91.1 L56.8 92.6 L55.5 92.6 L53.2 92.0 L52.0 91.4 L50.4 90.0 L47.4 88.8 L45.1 86.9 L44.0 86.4 L41.9 85.8 L41.2 85.4 L40.0 84.1 L39.2 83.6 L36.6 82.5 L34.8 81.1 L33.0 80.2 L32.2 79.5 L31.9 78.6 L31.9 78.0 L31.8 77.9 L31.8 61.4 L32.0 60.1 L32.1 57.9 L32.5 56.0 L33.1 54.8 L34.0 53.6 L35.4 50.2 L37.9 47.9 L38.2 47.2 L39.0 46.5 L40.5 45.5 L41.9 44.1 L42.6 43.6 L45.8 42.4 L47.1 41.2 L49.8 39.9 L52.1 38.1Z "/></svg>`
const sv = (d, v = '0 0 20 20') => `<svg class="i" viewBox="${v}" fill="none" stroke="currentColor" aria-hidden="true">${d}</svg>`
const I = {
  dots: sv('<circle cx="10" cy="4.5" r="1.3" fill="currentColor" stroke="none"/><circle cx="10" cy="10" r="1.3" fill="currentColor" stroke="none"/><circle cx="10" cy="15.5" r="1.3" fill="currentColor" stroke="none"/>'),
  expand: sv('<path d="M3.5 7.5v-4h4M16.5 7.5v-4h-4M3.5 12.5v4h4M16.5 12.5v4h-4"/>'),
  shrink: sv('<path d="M7.5 3.5v4h-4M12.5 3.5v4h4M7.5 16.5v-4h-4M12.5 16.5v-4h4"/>'),
  speaker: sv('<path d="M3.5 8v4h3l4 3.5v-11l-4 3.5zM13.5 7.5a3.5 3.5 0 010 5M15.5 5.5a6.5 6.5 0 010 9"/>'),
  copy: sv('<rect x="7" y="7" width="9.5" height="9.5" rx="1.8"/><path d="M13 7V4.8A1.3 1.3 0 0011.7 3.5H4.8A1.3 1.3 0 003.5 4.8v6.9A1.3 1.3 0 004.8 13H7"/>'),
  up: sv('<path d="M6.5 9l3-6c1.2 0 2 .9 2 2v2.5h3.7a1.5 1.5 0 011.5 1.8l-1.1 5.5a1.5 1.5 0 01-1.5 1.2H6.5zM6.5 9H3.5v8h3"/>'),
  down: sv('<path d="M13.5 11l-3 6c-1.2 0-2-.9-2-2v-2.5H4.8a1.5 1.5 0 01-1.5-1.8l1.1-5.5A1.5 1.5 0 015.9 4h7.6zM13.5 11h3V3h-3"/>'),
  clip: sv('<path d="M15 9.5l-5.3 5.3a3.3 3.3 0 01-4.7-4.7l5.6-5.6a2.2 2.2 0 013.1 3.1l-5.5 5.5a1.1 1.1 0 01-1.6-1.6l5-5"/>'),
  mic: sv('<rect x="7.5" y="2.5" width="5" height="9.5" rx="2.5"/><path d="M4.5 9.5a5.5 5.5 0 0011 0M10 15v2.5"/>'),
  send: sv('<path d="M3.5 3.8l13 6.2-13 6.2 2.2-6.2zM5.7 10h6"/>'),
  check: sv('<path d="M4 10.5l3.5 3.5L16 6"/>'),
  chev: sv('<path d="M5 8l5 5 5-5"/>'),
  cal: sv('<rect x="3.5" y="4.5" width="13" height="12" rx="2"/><path d="M3.5 8.5h13M7 3v3M13 3v3M7 11.5h1M10 11.5h1M13 11.5h1M7 14h1M10 14h1"/>'),
  x: sv('<path d="M5 5l10 10M15 5L5 15"/>'),
  restart: sv('<path d="M4 10a6 6 0 1 0 2-4.5M4 4v3h3"/>'),
  spark: sv('<path d="M10 3l1.6 4.4L16 9l-4.4 1.6L10 15l-1.6-4.4L4 9l4.4-1.6z"/>'),
  bell: sv('<path d="M5 14V9a5 5 0 0110 0v5l1.5 1.5h-13zM8.5 17.5h3"/>'),
  heart: sv('<path d="M10 16s-6-3.6-6-8a3.3 3.3 0 016-1.8A3.3 3.3 0 0116 8c0 4.4-6 8-6 8z"/>'),
  coin: sv('<ellipse cx="10" cy="6" rx="6" ry="2.5"/><path d="M4 6v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V6M4 10v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4"/>'),
  bolt: sv('<path d="M11 2.5L4.5 11H10l-1 6.5L15.5 9H10z"/>'),
}

/* ---------- illustrations for the prompt carousel (the middle one is the shipped artwork) ---------- */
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
const TRAIN_ART = (a, b) => `<svg viewBox="0 0 233 128" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="t${a}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="233" height="128" fill="url(#t${a})"/><g fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.2"><circle cx="170" cy="64" r="34"/><circle cx="170" cy="64" r="20"/><path d="M30 40h60M30 52h44M30 88h70M30 100h52"/><path d="M136 64h-30M204 64h22M170 30V8M170 98v22"/></g><circle cx="170" cy="64" r="6" fill="#fff"/></svg>`

/* ---------- data ---------- */
const ME = { n: 'Esha Sharma', f: 'Esha', role: 'Senior Dev Lead', i: 'ES' }
const PROMPTS = [
  { t: 'Start my reimbursement for travel bills.', go: 'reimburse', art: ART_BILLS },
  { t: 'Show my tasks for the day, and plan my to-dos.', go: 'todos', art: '<img src="ill-tasks.webp" alt="">' },
  { t: 'What’s my leave balance to plan for a trip?', go: 'balance', art: ART_TRIP },
]
const TASKS = [
  { t: 'Raise procurement request', d: '15/03', tag: 'Project work', tone: '' },
  { t: 'Job requisition approval', d: '16/03', tag: 'Recruitment', tone: '' },
  { t: 'Training for essentials of Gen AI', d: '21/03', tag: 'Learning', tone: 'g' },
]
const TRAININGS = [
  { t: 'Gen AI and LLMs', d: '12/03', tag: 'Mandatory', tone: '', art: '<img src="training-genai.webp" alt="Three colleagues at a laptop">' },
  { t: 'Essentials of Gen AI', d: '21/03', tag: 'Assigned', tone: 'g', art: TRAIN_ART('#1B2766', '#3B57C8') },
  { t: 'Prompting for everyday work', d: '28/03', tag: 'Recommended', tone: 'g', art: TRAIN_ART('#3A2B86', '#7C64E6') },
]
const EMAIL = `Team,

I’ll be on leave from Apr 19th to Apr 24th, 2024. Urgent tasks are completed, and the team is briefed on ongoing projects, ready to assist with any immediate needs. I’ll have limited email access during this time but will respond promptly upon my return on Apr 25th.

Best,
Esha`

/* The seven moments, in the order of the shipped flow. */
const STEPS = [
  { id: 'greet', label: 'Greeting' },
  { id: 'todos', label: 'To-dos', ask: 'Show my to-dos for today?' },
  { id: 'trainings', label: 'Trainings', ask: 'Ok, any new trainings for me?' },
  { id: 'benefits', label: 'Benefits', ask: 'What benefits do I have?' },
  { id: 'email', label: 'Leave email', ask: 'I’m on leave from Apr 19th to 24th. Draft an email for my team.' },
  { id: 'reimburse', label: 'Reimbursement', ask: 'I need a reimbursement for the flight tickets for the official trip to Japan.' },
  { id: 'thanks', label: 'Thank you', ask: 'Thanks!! you are best 😉' },
]
const ASK = Object.fromEntries(STEPS.filter(s => s.ask).map(s => [s.id, s.ask]))
ASK.balance = 'What’s my leave balance to plan for a trip?'
const NEXT = {
  greet: ['todos', 'trainings', 'benefits'],
  todos: ['trainings'], trainings: ['benefits'], benefits: ['email'], balance: ['email'],
  email: [], sent: ['reimburse'], discarded: ['email', 'reimburse'],
  reimburse: [], amount: [], done: ['thanks'], later: ['thanks'], thanks: ['restart'], hi: ['todos', 'benefits'], fallback: ['todos', 'trainings', 'benefits', 'reimburse'],
}
const CHIP = { todos: 'My to-dos for today', trainings: 'Any new trainings for me?', benefits: 'What benefits do I have?', email: 'Draft my leave email', reimburse: 'Reimburse my Japan flight tickets', thanks: 'Thanks!! you are best 😉', restart: 'Start over' }
const route = t => {
  t = t.toLowerCase()
  if (/thank|you are (the )?best|awesome|great job/.test(t)) return 'thanks'
  if (/reimburs|ticket|flight|bill|expense|claim/.test(t)) return 'reimburse'
  if (/balance|how many (days|leaves)|plan .*trip/.test(t)) return 'balance'
  if (/email|draft|out.of.office|ooo|on leave|\bleave\b/.test(t)) return 'email'
  if (/train|learn|course/.test(t)) return 'trainings'
  if (/benefit|perk|insurance|parental/.test(t)) return 'benefits'
  if (/to-?do|task|due|plan my day|priorit/.test(t)) return 'todos'
  if (/^(hi|hello|hey)\b/.test(t)) return 'hi'
  return 'fallback'
}

/* ---------- state ---------- */
let S, uid, clock, busyT = []
const reset = () => { busyT.forEach(clearTimeout); busyT = []; S = { msgs: [], busy: false, next: NEXT.greet, wide: false, menu: false, step: 0, waitUpload: false }; uid = 1; clock = 0 }
const time = () => `12:${String(clock).padStart(2, '0')} pm`
const later = (fn, ms) => { if (S.instant) return fn(); const id = setTimeout(fn, reduce ? Math.min(ms, 250) : ms); busyT.push(id) }

/* ---------- rendering ---------- */
const $ez = document.getElementById('ez'), $portal = document.getElementById('portal'), $fab = document.getElementById('fab')
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))

function shell() {
  $ez.innerHTML = `
  <header class="hd">${MARK}<b>Engaze</b><span class="sp"></span>
    <button class="hb x-exp" type="button" data-a="wide" aria-label="${S.wide ? 'Make smaller' : 'Expand'}">${S.wide ? I.shrink : I.expand}</button>
    <button class="hb" type="button" data-a="menu" aria-label="More options" aria-haspopup="menu" aria-expanded="false">${I.dots}</button>
  </header>
  <div class="sc" id="sc"><div class="list" id="list" role="log" aria-live="polite"></div></div>
  <div class="next" id="next" aria-label="Suggestions"></div>
  <form class="in" id="in" autocomplete="off">
    <label class="sr" for="q">Ask Engaze</label>
    <input id="q" placeholder="Ask me anything" enterkeyhint="send">
    <button class="ib" type="button" data-a="attach" aria-label="Attach a file">${I.clip}</button>
    <button class="ib mic" type="button" data-a="mic" aria-label="Speak">${I.mic}</button>
    <button class="ib snd" type="submit" aria-label="Send">${I.send}</button>
  </form>`
  $ez.dataset.state = 'greet'
  greeting()
  nextRow()
}

function greeting() {
  const g = document.createElement('div')
  g.className = 'greet'
  g.innerHTML = `<div class="car" id="car">${PROMPTS.map((p, i) => `<button class="pc" type="button" data-a="ask" data-go="${p.go}" data-i="${i}"><span class="art">${p.art}</span><p>${p.t}</p></button>`).join('')}</div>
  <p class="disc">Responses generated by AI, never share sensitive information, read <a href="#" data-a="privacy">privacy</a> for more.</p>`
  list().appendChild(g)
  bot('greet', {}, false)
  requestAnimationFrame(() => { const c = document.getElementById('car'), m = c && c.children[1]; if (m) c.scrollLeft = m.offsetLeft - (c.clientWidth - m.clientWidth) / 2; const sc = document.getElementById('sc'); if (sc) sc.scrollTop = 0 })
}
const list = () => document.getElementById('list')
const ctl = m => `<div class="ctl"><span class="av-bot">${MARK}</span><span class="sp"></span>
  <button class="cb" type="button" data-a="speak" data-id="${m.id}" aria-label="Read aloud" aria-pressed="${!!m.speak}">${I.speaker}</button>
  <button class="cb" type="button" data-a="copy" data-id="${m.id}" aria-label="Copy">${I.copy}</button>
  <button class="cb" type="button" data-a="rate" data-v="up" data-id="${m.id}" aria-label="Helpful" aria-pressed="${m.rate === 'up'}">${I.up}</button>
  <button class="cb" type="button" data-a="rate" data-v="down" data-id="${m.id}" aria-label="Not helpful" aria-pressed="${m.rate === 'down'}">${I.down}</button></div>`
const chipDate = (d, tone) => `<span class="dt ${tone}">${I.cal}${d}</span>`

const BODY = {
  greet: () => `<p>Hi! 👋 I’m Engaze, your workplace bestie!<br>Feel free to ask me anything, and also get things done.</p>`,
  hi: () => `<p>Hi ${ME.f}! 👋 What can I get done for you today?</p>`,
  tasks: m => `<p>Here are tasks due for you -</p><div class="tasks">${TASKS.map((t, i) => `<div class="tk ${m.done?.[i] ? 'done' : ''}"><div class="row"><button class="rd" type="button" data-a="task" data-id="${m.id}" data-i="${i}" aria-label="Mark ${esc(t.t)} done" aria-pressed="${!!m.done?.[i]}">${I.check}</button><span class="tt">${t.t}</span></div><hr><div class="meta">${chipDate(t.d, t.tone)}<span class="tg">${t.tag}</span></div></div>`).join('')}</div>`,
  trainings: () => `<p>Alrighty! You have Gen AI learning as your priority, some of the assigned ones and recommended trainings for you 👇</p><p class="trh">Trainings for you (${TRAININGS.length})</p><div class="trs">${TRAININGS.map(t => `<div class="tr"><div class="ph">${t.art}</div><small>MyLearnings</small><b>${t.t}</b><hr><div class="meta" style="display:flex;justify-content:space-between;align-items:center">${chipDate(t.d, t.tone)}<span class="tg">${t.tag}</span></div></div>`).join('')}</div>`,
  benefits: () => `<p>Here’s a quick look at the benefits and perks available to you.</p><div class="ben"><h4>Benefits</h4><div class="fun"><div><b>$80k</b> - Insurance</div><div><b>12 Days</b> - Leaves</div><div><b>$20k</b> - Parental</div><div>Miscellaneous</div></div></div>
    <ol class="ol"><li>Comprehensive health insurance &amp; retirement plans.</li><li>Flexible schedules &amp; generous leave policies for work-life balance.</li><li>Maternity, paternity leave &amp; adoption assistance.</li><li>Employee assistance programs for well-being support.</li></ol>`,
  balance: () => `<p>You have 12 days of leave left this year, ${ME.f}. Planning something nice? Pick your dates and I’ll draft the email for your team.</p><dl class="kv"><dt>Earned leave</dt><dd>8 days</dd><dt>Casual leave</dt><dd>4 days</dd></dl>`,
  email: m => `<button class="em-h" type="button" data-a="fold" data-id="${m.id}" aria-expanded="${!m.fold}"><span>Here you go:</span>${I.chev}</button>${m.fold ? '' : `<div class="em">${EMAIL}</div>`}`,
  sent: () => `<p>Sent! Your team has it. Enjoy the break 🌴</p>`,
  discarded: () => `<p>Discarded. Want me to try again with a different tone?</p>`,
  upload: m => `<p>Of course! Just upload your flight tickets, and I’ll get the reimbursement process started for you.</p>${m.file === 'ok' ? `<div class="file"><span class="ok">${I.check}</span><span>Japan tickets.pdf</span><small>(4.35 MB)</small></div>` : m.file === 'load' ? `<div class="file"><span class="spin" aria-hidden="true"></span><span>Japan tickets.pdf</span><small>Reading…</small></div>` : `<button class="drop" type="button" data-a="upload">${I.clip}Upload flight tickets</button>`}`,
  amount: () => `<p>According to the document uploaded, the total expense for both sides of the tickets is 40,000 rupees.</p>`,
  done: () => `<p>Fantastic! Your reimbursement will be credited to you within <b>7 to 8 working days</b>. We’ve also created a service ticket, <a class="link" href="#" data-a="ticket">SR89129</a>, where you can track the status of your reimbursement. Happy travels!</p>`,
  later: () => `<p>No problem. Your tickets stay here whenever you’re ready to claim.</p>`,
  blush: () => `<p>Aw, You’re making me blush! 😊 Always here to lend a hand! 🌟</p>`,
  fallback: () => `<p>I can help with your to-dos, trainings, benefits, leave and reimbursements. Try one of these:</p>`,
}
const ACTS = {
  email: m => m.acted ? '' : `<div class="acts"><button class="pill p" type="button" data-a="send" data-id="${m.id}">Send</button><button class="pill s" type="button" data-a="discard" data-id="${m.id}">Discard</button></div>`,
  amount: m => m.acted ? '' : `<div class="acts"><button class="pill p" type="button" data-a="claim" data-id="${m.id}">Submit claim</button><button class="pill s" type="button" data-a="notnow" data-id="${m.id}">Not now</button></div>`,
}
const inner = m => m.who === 'me'
  ? `<div class="bub">${esc(m.text)}<time>${m.time}</time></div><span class="av-me" aria-label="${ME.n}">${ME.i}</span>`
  : `<div class="bub">${BODY[m.k](m)}<time>${m.time}</time></div>${ctl(m)}${ACTS[m.k] ? ACTS[m.k](m) : ''}`

function put(m, anim) {
  S.msgs.push(m)
  const el = document.createElement('div')
  el.className = `m ${m.who === 'me' ? 'me' : 'bot'} ${anim && !S.instant ? 'a' : ''}`
  el.id = 'm' + m.id
  el.innerHTML = inner(m)
  list().appendChild(el)
  scroll(m.who === 'me' ? 'end' : el)
  return m
}
const upd = m => { const el = document.getElementById('m' + m.id); if (el) el.innerHTML = inner(m) }
const bot = (k, extra = {}, anim = true) => put({ id: uid++, who: 'bot', k, time: time(), ...extra }, anim)
const me = text => put({ id: uid++, who: 'me', text, time: time() }, true)
function scroll(target) {
  const sc = document.getElementById('sc'); if (!sc) return
  requestAnimationFrame(() => {
    if (target === 'end' || S.instant) sc.scrollTop = sc.scrollHeight
    else { const prev = target.previousElementSibling, lift = prev && prev.classList.contains('me') ? Math.min(prev.offsetHeight + 16, 140) : 12; sc.scrollTop = Math.min(target.offsetTop - lift, sc.scrollHeight) }
  })
}
function typing(on) {
  const t = document.getElementById('typing')
  if (!on) { t && t.remove(); return }
  if (t || S.instant) return
  const el = document.createElement('div'); el.id = 'typing'; el.className = 'm bot a'
  el.innerHTML = `<div class="typing" aria-label="Engaze is typing"><i></i><i></i><i></i></div><div class="ctl"><span class="av-bot">${MARK}</span></div>`
  list().appendChild(el); scroll('end')
}
function busy(on) { S.busy = on; document.getElementById('in').classList.toggle('busy', on) }
function nextRow(keys = S.next) {
  S.next = keys
  const n = document.getElementById('next'); if (!n) return
  n.innerHTML = keys.map(k => `<button type="button" data-a="${k === 'restart' ? 'restart' : 'ask'}" data-go="${k}">${k === 'restart' ? I.restart : I.spark}${CHIP[k]}</button>`).join('')
}
const toast = t => { const o = $ez.querySelector('.toast'); o && o.remove(); const el = document.createElement('div'); el.className = 'toast'; el.textContent = t; $ez.appendChild(el); setTimeout(() => el.remove(), 1800) }

/* ---------- the conversation ---------- */
function ask(text, go) {
  if (S.busy) return
  go = go || route(text)
  if (go === 'restart') return restart()
  $ez.dataset.state = 'chat'
  clock = Math.min(clock + 1, 59)
  me(text); nextRow([]); busy(true)
  later(() => typing(true), 380)
  later(() => { typing(false); reply(go) }, 1500)
}
function reply(go) {
  const k = { todos: 'tasks', trainings: 'trainings', benefits: 'benefits', balance: 'balance', email: 'email', reimburse: 'upload', thanks: 'blush', hi: 'hi' }[go] || 'fallback'
  const m = bot(k)
  busy(false)
  if (k === 'upload') { S.waitUpload = m; if (S.instant) return upload(); nextRow([]) }
  else nextRow(NEXT[go] || NEXT.fallback)
  const i = STEPS.findIndex(s => s.id === go); if (i > 0) post(i)
}
function upload() {
  const m = S.waitUpload; if (!m || m.file) return
  S.waitUpload = false
  m.file = 'load'; upd(m); busy(true)
  later(() => { m.file = 'ok'; upd(m); typing(true) }, 900)
  later(() => { typing(false); clock = Math.min(clock + 1, 59); const a = bot('amount'); busy(false); if (S.instant) claim(a) }, 2100)
}
function claim(m) {
  m.acted = true; upd(m); busy(true)
  later(() => typing(true), 300)
  later(() => { typing(false); bot('done'); busy(false); nextRow(NEXT.done) }, 1400)
}
function restart() { reset(); shell(); post(0) }
function post(step) { S.step = step; if (EMBED && parent !== window) parent.postMessage({ type: 'engaze:step', step }, '*') }

/* Jump to a moment: everything before it plays instantly, the moment itself plays live. */
function goto(step) {
  reset(); shell()
  S.instant = true
  for (let i = 1; i < step; i++) {
    const s = STEPS[i]
    ask(s.ask, s.id)
    if (s.id === 'email') { const m = S.msgs[S.msgs.length - 1]; m.acted = true; upd(m); clock++; bot('sent') }
  }
  S.instant = false
  if (step > 0) ask(STEPS[step].ask, STEPS[step].id); else post(0)
}

/* ---------- events ---------- */
$ez.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) return
  const a = b.dataset.a, m = S.msgs.find(x => x.id === +b.dataset.id)
  if (a === 'privacy' || a === 'ticket') e.preventDefault()
  if (a === 'ask') return ask(ASK[b.dataset.go] || CHIP[b.dataset.go], b.dataset.go)
  if (a === 'restart') return restart()
  if (a === 'wide') { S.wide = !S.wide; $ez.classList.toggle('wide', S.wide); b.innerHTML = S.wide ? I.shrink : I.expand; b.setAttribute('aria-label', S.wide ? 'Make smaller' : 'Expand'); return }
  if (a === 'menu') { const o = $ez.querySelector('.menu'); if (o) { o.remove(); b.setAttribute('aria-expanded', 'false'); return } b.setAttribute('aria-expanded', 'true'); const el = document.createElement('div'); el.className = 'menu'; el.setAttribute('role', 'menu'); el.innerHTML = `<button type="button" role="menuitem" data-a="restart">${I.restart}Start a new conversation</button>${EMBED ? '' : `<button type="button" role="menuitem" data-a="close">${I.x}Close Engaze</button>`}`; $ez.appendChild(el); return }
  if (a === 'close') return toggle(false)
  if (a === 'privacy') return toast('Your conversations stay within your organisation.')
  if (a === 'ticket') return toast('Service ticket SR89129 · status: submitted')
  if (a === 'attach') { if (S.waitUpload) return upload(); return toast('Attach a file when Engaze asks for one.') }
  if (a === 'upload') return upload()
  if (a === 'mic') { if (S.busy) return; const f = document.getElementById('in'), q = document.getElementById('q'); f.classList.add('rec'); q.placeholder = 'Listening…'; setTimeout(() => { f.classList.remove('rec'); q.placeholder = 'Ask me anything'; const k = S.next.find(x => x !== 'restart'); if (k) { q.value = ASK[k] || CHIP[k]; f.classList.add('has'); q.focus() } }, 1400); return }
  if (!m) return
  if (a === 'speak') { m.speak = !m.speak; b.setAttribute('aria-pressed', m.speak); if (m.speak) setTimeout(() => { m.speak = false; b.setAttribute('aria-pressed', 'false') }, 2400); return }
  if (a === 'copy') { const t = document.querySelector(`#m${m.id} .bub`).innerText.replace(/\n?\d+:\d+ pm$/, ''); navigator.clipboard?.writeText(t).catch(() => {}); return toast('Copied') }
  if (a === 'rate') { m.rate = m.rate === b.dataset.v ? null : b.dataset.v; upd(m); if (m.rate) toast('Thanks for the feedback'); return }
  if (a === 'task') { m.done = m.done || {}; m.done[b.dataset.i] = !m.done[b.dataset.i]; upd(m); return }
  if (a === 'fold') { m.fold = !m.fold; upd(m); return }
  if (a === 'send' || a === 'discard') { if (S.busy) return; m.acted = true; upd(m); busy(true); later(() => typing(true), 300); later(() => { typing(false); clock++; bot(a === 'send' ? 'sent' : 'discarded'); busy(false); nextRow(NEXT[a === 'send' ? 'sent' : 'discarded']) }, 1200); return }
  if (a === 'claim') { if (!S.busy) claim(m); return }
  if (a === 'notnow') { m.acted = true; upd(m); clock++; bot('later'); nextRow(NEXT.later); return }
})
$ez.addEventListener('submit', e => { e.preventDefault(); const q = document.getElementById('q'), v = q.value.trim(); if (!v || S.busy) return; q.value = ''; e.target.classList.remove('has'); ask(v) })
$ez.addEventListener('input', e => { if (e.target.id === 'q') e.target.form.classList.toggle('has', !!e.target.value.trim()) })
document.addEventListener('keydown', e => { if (e.key === 'Escape') { const o = $ez.querySelector('.menu'); if (o) o.remove() } })
document.addEventListener('click', e => { const o = $ez.querySelector('.menu'); if (o && !e.target.closest('.menu,[data-a=menu]')) o.remove() })

/* ---------- the workplace portal around it (desktop) ---------- */
const ring = (v, l) => { const c = 2 * Math.PI * 40; return `<div class="ring"><svg viewBox="0 0 96 96" aria-hidden="true"><circle class="track" cx="48" cy="48" r="40" fill="none" stroke-width="6"/><circle class="val" cx="48" cy="48" r="40" fill="none" stroke-width="6" stroke-linecap="round" stroke-dasharray="${c * v / 100} ${c}" transform="rotate(-90 48 48)"/><text x="48" y="53" text-anchor="middle" font-size="15" font-weight="600" fill="currentColor">${v}%</text></svg>${l}</div>` }
function portal() {
  $portal.innerHTML = `
  <div class="p-top"><span class="p-brand">${MARK}Workplace Engaze</span><span class="p-sp"></span>
    <button class="p-ic" type="button" aria-label="Notifications">${I.bell}</button>
    <span class="p-me"><span class="av-me">${ME.i}</span><span><b>${ME.n}</b><small>${ME.role}</small></span></span></div>
  <div class="p-grid">
    <section class="p-card p-intro"><h1>${I.bolt}Introducing Engaze</h1><p class="lead">You can ask anything about topics like -</p>
      <div class="p-topics"><button type="button" data-go="todos">Priorities and Performance</button><button type="button" data-go="balance">Timesheet and Leaves</button><button type="button" data-go="trainings">Trainings</button><button type="button" data-go="hi">Onboarding</button><button type="button" data-go="benefits">Compensation and Benefits</button></div>
      <form class="p-ask" id="pask"><span class="lab">${MARK}AskEngaze</span><label class="sr" for="pq">Ask Engaze</label><input id="pq" placeholder="e.g. What are my benefits?"><button type="submit">Ask</button></form></section>
    <section class="p-card"><h2><i></i>Productivity</h2><p class="lead">Chargeability (CHG)</p><div class="rings">${ring(95.4, 'MTD')}${ring(87.2, 'YTD')}</div></section>
    <section class="p-card"><h2><i></i>My Benefits</h2><div class="p-ben"><div>${I.heart}Family Care</div><div>${I.coin}Financial Wellness</div></div>
      <div class="p-tk" style="margin-top:20px"><span><b>Design suite installation</b><small>Assigned to IT desk</small></span><span class="st">In progress</span></div></section>
    <section class="p-card p-wide"><h2><i></i>My Apps</h2><div class="apps">${['Mail', 'Files', 'Docs', 'Sheets', 'Slides', 'Chat', 'Notes', 'Tickets', 'Travel'].map(n => `<span><i></i>${n}</span>`).join('')}</div></section>
  </div>`
  $portal.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (!b) return; toggle(true); const g = b.dataset.go; ask(g === 'hi' ? 'Hi! What do I need for onboarding?' : ASK[g], g === 'hi' ? 'fallback' : g) })
  document.getElementById('pask').addEventListener('submit', e => { e.preventDefault(); const q = document.getElementById('pq'), v = q.value.trim() || 'What are my benefits?'; q.value = ''; toggle(true); ask(v) })
}
function toggle(open) {
  const isOpen = !$ez.classList.contains('closed')
  open = open === undefined ? !isOpen : open
  $ez.classList.toggle('closed', !open)
  $fab.innerHTML = open ? I.x : MARK
  $fab.setAttribute('aria-label', open ? 'Close Engaze' : 'Open Engaze')
  $fab.setAttribute('aria-expanded', open)
}
$fab.addEventListener('click', () => toggle())

/* ---------- boot ---------- */
reset(); shell()
if (!EMBED) { portal(); toggle(true) }
window.addEventListener('message', e => { const d = e.data; if (d && d.type === 'engaze:goto' && Number.isInteger(d.step)) goto(Math.max(0, Math.min(STEPS.length - 1, d.step))) })
if (EMBED && parent !== window) parent.postMessage({ type: 'engaze:ready', steps: STEPS.map(s => s.label) }, '*')
const st = +new URLSearchParams(location.search).get('step'); if (st) goto(st)
})()
