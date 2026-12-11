import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import './v3.css'

const B = import.meta.env.BASE_URL
const SRC = `${B}prototypes/order-confirmations/index.html?demo=1`
const STILL = `${B}images/case-studies/sap-agentic-proto/buyer-review.webp`
const STILL_ALT = 'The differences screen of the prototype: each flag with both values, a severity and the agent’s reason'
const VW = 1440

interface Step { t: string; x: string }

/** The prototype itself, playing one order on a loop with a ghost cursor. What it says underneath follows the step it is on. */
const NEAR = '300px 0px'
const FOCUS = '-20% 0px'

/** Any prototype with a ?demo=1 mode can play here: it posts {type: `${ns}:demo`, ev: 'ready' | 'step'} and listens for `${ns}:play` and `${ns}:pause`. */
export default function FlowLoop({ fallback, src = SRC, ns = 'oc', still = STILL, stillAlt = STILL_ALT, stillW = 2880, stillH = 1798, title = 'The supplier order assistant prototype, playing one order' }: { fallback: Step[]; src?: string; ns?: string; still?: string; stillAlt?: string; stillW?: number; stillH?: number; title?: string }) {
  const reduce = useReducedMotion()
  const wrap = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  const near = useInView(wrap, { once: true, margin: NEAR })
  const inView = useInView(wrap, { margin: FOCUS })
  const [scale, setScale] = useState(0.6)
  const [steps, setSteps] = useState<Step[]>(fallback)
  const [cur, setCur] = useState(-1)
  const [paused, setPaused] = useState(false)
  const [key, setKey] = useState(0)

  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const ro = new ResizeObserver(() => setScale(el.clientWidth / VW))
    ro.observe(el)
    setScale(el.clientWidth / VW)
    return () => ro.disconnect()
  }, [reduce])

  useEffect(() => {
    const on = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow) return
      const d = e.data || {}
      if (d.type !== `${ns}:demo`) return
      if (d.ev === 'ready' && Array.isArray(d.steps)) setSteps(d.steps.map((s: [string, string]) => ({ t: s[0], x: s[1] })))
      if (d.ev === 'step') { setCur(d.i); setKey(k => k + 1) }
    }
    window.addEventListener('message', on)
    return () => window.removeEventListener('message', on)
  }, [ns])

  const play = inView && !paused
  const tell = () => frame.current?.contentWindow?.postMessage({ type: play ? `${ns}:play` : `${ns}:pause` }, '*')
  useEffect(tell, [play])

  if (reduce) {
    return (
      <figure className="fl">
        <div className="fl-stage"><div className="fl-win"><img className="fl-still ui-shot" src={still} alt={stillAlt} width={stillW} height={stillH} loading="lazy" decoding="async" /></div></div>
        <ol className="fl-steps">{steps.map((s, i) => <li key={s.t}><p className="text-label text-ink-3">{String(i + 1).padStart(2, '0')}</p><p className="text-title text-white mt-s10">{s.t}</p><p className="text-body text-ink-2 mt-s10">{s.x}</p></li>)}</ol>
      </figure>
    )
  }
  const s = steps[Math.max(cur, 0)]
  return (
    <figure className="fl">
      <div className="fl-stage">
        <div className="fl-win" ref={wrap} style={{ height: 860 * scale }} aria-hidden="true">
          {near && <iframe ref={frame} className="fl-frame" src={src} title={title} tabIndex={-1} onLoad={tell} style={{ transform: `scale(${scale})` }} />}
        </div>
      </div>
      <div className="fl-bar" aria-hidden="true">
        {steps.map((_, i) => <span key={i} className="fl-seg" data-done={i < cur} data-on={i === cur && play}><i /></span>)}
      </div>
      <figcaption className="fl-cap">
        <div className="fl-txt" key={key} aria-live="polite">
          <p className="text-label text-signal-ink">Step {Math.max(cur, 0) + 1} of {steps.length}</p>
          <p className="text-title text-white mt-s10">{s.t}</p>
          <p className="text-body text-ink-2 mt-s10 max-w-measure-xl">{s.x}</p>
        </div>
        <button type="button" className="fl-toggle" aria-pressed={paused} aria-label={paused ? 'Play the loop' : 'Pause the loop'} title={paused ? 'Play' : 'Pause'} onClick={() => setPaused(v => !v)}>
          {paused
            ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
            : <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4.2" height="14" rx="1" fill="currentColor" /><rect x="13.8" y="5" width="4.2" height="14" rx="1" fill="currentColor" /></svg>}
        </button>
      </figcaption>
    </figure>
  )
}
