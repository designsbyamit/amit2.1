import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { addFeedback, readCounts, type FeedbackCounts, type FeedbackKind } from '../../lib/feedback'
import './case-template.css'

/** Where "Steal the framework" goes: the framework behind each case, in Practice. */
const FRAMEWORK: Record<string, string> = {
  'sap-agentic': '/axf/',
  'sap-collections': '/axf/',
  engaze: '/resources/conversation-experience',
  'sap-compositional': '/resources/ai-native-patterns',
  'sap-search': '/resources/ai-native-patterns',
}

/** Three buttons that appear near the end of a case study and stay at the bottom. Each tap is counted per reader. */
export default function CaseFeedback({ id }: { id: string }) {
  const [show, setShow] = useState(false)
  const [counts, setCounts] = useState<FeedbackCounts>(() => readCounts(id))
  const [flash, setFlash] = useState<FeedbackKind | ''>('')
  const framework = FRAMEWORK[id] ?? '/resources'

  useEffect(() => {
    setCounts(readCounts(id))
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setShow(max > 0 && window.scrollY / max > 0.72)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [id])

  const tap = (k: FeedbackKind) => { setCounts(addFeedback(id, k)); setFlash(k); window.setTimeout(() => setFlash(''), 1200) }
  const label = (k: FeedbackKind, text: string) => (
    <>{text}{counts[k] > 0 && <span className="fb__n" aria-label={`you: ${counts[k]}`}>×{counts[k]}</span>}</>
  )
  const stealCls = 'fb__btn'
  return (
    <div className="fb" data-show={show} role="group" aria-label="Tell me what you thought" aria-hidden={!show}>
      <div className="fb__bar">
        <button type="button" className="fb__btn" data-on={flash === 'loved'} tabIndex={show ? 0 : -1} onClick={() => tap('loved')}>{label('loved', 'Loved the story!')}</button>
        <button type="button" className="fb__btn" data-on={flash === 'approach'} tabIndex={show ? 0 : -1} onClick={() => tap('approach')}>{label('approach', 'Great approach!')}</button>
        {framework.startsWith('/axf')
          ? <a href={framework} className={stealCls} tabIndex={show ? 0 : -1} onClick={() => addFeedback(id, 'steal')}>{label('steal', 'Steal the framework!')}</a>
          : <Link to={framework} className={stealCls} tabIndex={show ? 0 : -1} onClick={() => addFeedback(id, 'steal')}>{label('steal', 'Steal the framework!')}</Link>}
      </div>
    </div>
  )
}
