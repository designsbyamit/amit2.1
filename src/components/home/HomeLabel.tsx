import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

/** The label that opens every home section, in the style of the page breadcrumbs. */
export function SectionLabel({ id, children }: { id: string; children: ReactNode }) {
  return <h2 id={id} className="home-label text-body-lg text-ink-3 mb-8 md:mb-10">{children}</h2>
}

/** The closing link of every home section, bottom right. */
export function SectionMore({ to, children }: { to: string; children: ReactNode }) {
  return (
    <div className="flex justify-end mt-8 md:mt-10">
      <Link to={to} className="btn btn-ghost">{children} &rarr;</Link>
    </div>
  )
}
