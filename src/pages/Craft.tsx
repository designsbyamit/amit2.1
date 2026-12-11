import PageHeader from '../components/ui/PageHeader'
import WorksBento from '../components/sections/WorksBento'
import WorksCTA from '../components/sections/WorksCTA'
import { Link } from 'react-router-dom'
import { labs } from '../data/ia'
import StoryField from '../components/ds/StoryField'
import { shortStories } from '../data/shortStories'

export default function Craft() {
  return (
    <div className="voice-sans">
      <PageHeader
        label="Works"
        title="Work that matters at scale."
        subtitle="This work goes beyond the solutions delivered. It reflects how I approach complexity, bring business and user needs together, and help teams make thoughtful decisions when the answers aren’t obvious."
        image="/images/about/works-focus.webp" imagePosition="45% 34%" mono imageAlt="Amit presenting a user flow on a wall screen"
      />

      <WorksBento />

      {/* Short stories: one page each. Hidden while none are published. */}
      {shortStories.length > 0 && <section id="short-stories" className="hairline-top section-y scroll-mt-24" aria-labelledby="ss-h">
        <div className="container-site">
          <div className="grid-site gap-y-4 mb-10 md:mb-12">
            <h2 id="ss-h" className="col-span-4 md:col-span-3 text-overline text-ink-3">Short stories</h2>
            <p className="col-span-4 md:col-span-8 text-body-lg text-ink-2 max-w-2xl">Smaller projects, told on one page each.</p>
          </div>
          <ul className="grid md:grid-cols-3 gap-4">
            {shortStories.map(s => (
              <li key={s.slug}>
                <Link to={`/craft/stories/${s.slug}`} className="group card !p-0 flex flex-col h-full overflow-hidden hover:bg-surface-1 transition-colors">
                  <StoryField slug={s.slug} tone={s.tone} />
                  <div className="p-6 flex flex-col gap-3 flex-1">
                    <h3 className="text-title text-ink">{s.title}</h3>
                    {s.meta && <p className="text-label text-ink-3">{s.meta.join(' · ')}</p>}
                    <p className="text-label text-ink-3 group-hover:text-ink mt-auto pt-2">Read &rarr;</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>}

      {/* Inside the Kiln: ideas being explored, one card each */}
      <section id="labs" className="hairline-top section-y scroll-mt-24" aria-labelledby="labs-h">
        <div className="container-site">
          <div className="grid-site gap-y-4 mb-10 md:mb-12">
            <h2 id="labs-h" className="col-span-4 md:col-span-3 text-title text-ink">Inside the Kiln</h2>
            <p className="col-span-4 md:col-span-8 text-body-lg text-ink-2 max-w-2xl">Ideas I’m firing right now. Each one is still taking shape.</p>
          </div>
          <ul className="grid md:grid-cols-3 gap-6">
            {labs.map(l => (
              <li key={l.id} className="card !p-0 overflow-hidden flex flex-col">
                <div className="bg-surface-1 aspect-[16/10] grid place-items-center border-b" style={{ borderColor: 'var(--line-1)' }}><LabPictogram id={l.id} /></div>
                <div className="p-6 md:p-8 flex flex-col gap-3 flex-1">
                  <p className="text-label text-signal-ink">Exploring</p>
                  <h3 className="text-title text-ink">{l.title}</h3>
                  <p className="text-body text-ink-2">{l.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <WorksCTA />
    </div>
  )
}

/** Fine-line pictograms for the labs cards, in two colours: the lime and violet viz tokens. Both have light-mode values, so they read in both themes. */
function LabPictogram({ id }: { id: string }) {
  const line = { strokeWidth: 1.75, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  const ink = { ...line, fill: 'none', stroke: 'rgb(var(--ink-rgb) / 0.7)' }
  const dim = { ...line, fill: 'none', stroke: 'rgb(var(--ink-rgb) / 0.3)' }
  const lime = { ...line, stroke: 'rgb(var(--viz-mgr))', fill: 'rgb(var(--viz-mgr) / 0.24)' }
  const violet = { ...line, stroke: 'rgb(var(--viz-res))', fill: 'rgb(var(--viz-res) / 0.22)' }
  return (
    <svg viewBox="0 0 240 150" className="w-3/5 h-auto" aria-hidden="true">
      {id === 'compositional' && <>
        <rect x="52" y="24" width="136" height="102" rx="10" {...dim} />
        <rect x="64" y="36" width="54" height="38" rx="5" {...violet} />
        <rect x="126" y="36" width="50" height="38" rx="5" {...lime} />
        <rect x="64" y="84" width="112" height="30" rx="5" {...ink} />
        <path d="M76 99h28M112 99h20" {...dim} />
        <circle cx="160" cy="99" r="4" {...violet} />
        <path d="M14 75h26M200 75h26" {...dim} strokeDasharray="2 6" />
        <circle cx="40" cy="75" r="3" {...lime} />
        <circle cx="200" cy="75" r="3" {...violet} />
      </>}
      {id === 'maturity' && <>
        <path d="M40 124h160" {...dim} />
        <path d="M40 124h40v-24h40v-24h40v-24h40" {...ink} />
        <rect x="80" y="100" width="40" height="24" {...violet} fillOpacity="0.6" strokeWidth="0" />
        <rect x="120" y="76" width="40" height="48" {...violet} strokeWidth="0" />
        <rect x="160" y="52" width="40" height="72" {...violet} strokeWidth="0" fill="rgb(var(--viz-res) / 0.32)" />
        <path d="M40 124h40v-24h40v-24h40v-24h40" {...ink} />
        <circle cx="200" cy="34" r="9" {...lime} />
        <circle cx="200" cy="34" r="15" {...dim} strokeDasharray="2 4" />
      </>}
      {id === 'shape' && <>
        <rect x="26" y="45" width="58" height="58" rx="3" {...violet} />
        <rect x="97" y="45" width="58" height="58" rx="17" {...dim} strokeDasharray="3 5" />
        <circle cx="205" cy="74" r="29" {...lime} />
        <path d="M88 74h6M159 74h6" {...ink} />
      </>}
    </svg>
  )
}
