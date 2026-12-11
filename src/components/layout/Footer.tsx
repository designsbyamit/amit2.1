import { useMatch } from 'react-router-dom'
import { useContact } from '../contact/ContactProvider'
import { clarityEnabled, reopenChoice } from '../../lib/clarity'

export default function Footer() {
  const { open } = useContact()
  // On a short story, the call-to-action bar sits directly above and carries the divider, so the two read as one piece.
  const story = useMatch('/craft/:id')
  return (
    <footer className={story ? 'py-6' : 'hairline-top py-8'}>
      <div className="container-site flex flex-col-reverse gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <p className="text-label text-ink-3">© {new Date().getFullYear()} Amit Kumar Tiwari</p>
          {clarityEnabled && <button type="button" onClick={reopenChoice} className="text-label text-ink-3 hover:text-ink underline underline-offset-4">Analytics choice</button>}
        </div>

        <div className="flex items-center gap-5">
          <a
            href="https://linkedin.com/in/amitkrt"
            target="_blank"
            rel="noopener noreferrer"
            className="tap-target text-ink-3 hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
          <a
            href="https://medium.com/@amitkrt"
            target="_blank"
            rel="noopener noreferrer"
            className="tap-target text-ink-3 hover:text-white transition-colors"
            aria-label="Medium"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
            </svg>
          </a>
          <a
            href="https://topmate.io/amitkrt"
            target="_blank"
            rel="noopener noreferrer"
            className="tap-target text-ink-3 hover:text-white transition-colors"
            aria-label="Topmate"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 2c4.418 0 8 3.582 8 8s-3.582 8-8 8-8-3.582-8-8 3.582-8 8-8zm-1 4v2H7v2h4v6h2v-6h4v-2h-4V8h-2z" />
            </svg>
          </a>
          <button
            type="button"
            onClick={() => open({})}
            className="tap-target text-ink-3 hover:text-white transition-colors"
            aria-label="Contact"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  )
}
