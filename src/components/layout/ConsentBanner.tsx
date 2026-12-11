import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { applyChoice, clarityEnabled, getChoice, isExcluded, REOPEN_EVENT, setChoice } from '../../lib/clarity'

/** One small question, asked once. Nothing is recorded until the visitor says yes. Renders nothing while no Clarity ID is set. */
export default function ConsentBanner() {
  const { pathname, search } = useLocation()
  const [open, setOpen] = useState(() => clarityEnabled && getChoice() === null)

  useEffect(() => {
    if (!clarityEnabled) return
    const c = getChoice()
    if (c && !isExcluded(pathname, search)) applyChoice(c)
  }, [pathname, search])

  useEffect(() => {
    const reopen = () => setOpen(true)
    window.addEventListener(REOPEN_EVENT, reopen)
    return () => window.removeEventListener(REOPEN_EVENT, reopen)
  }, [])

  if (!clarityEnabled || !open || isExcluded(pathname, search)) return null
  const choose = (c: 'granted' | 'denied') => { setChoice(c); applyChoice(c); setOpen(false) }

  return (
    <div role="region" aria-label="Analytics choice" style={{ zIndex: 'var(--z-overlay)' }}
      className="fixed bottom-4 left-4 right-4 md:right-auto md:max-w-md rounded-3 border border-[color:var(--line-2)] bg-surface-1 p-5 shadow-2">
      <p className="text-body-sm text-ink-2">Can I see how this site is used? Microsoft Clarity records clicks and scrolling to show me which pages work. It does not capture what you type, and it only starts if you agree.</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" className="btn btn-primary" onClick={() => choose('granted')}>Yes, that's fine</button>
        <button type="button" className="btn btn-secondary" onClick={() => choose('denied')}>No thanks</button>
      </div>
    </div>
  )
}
