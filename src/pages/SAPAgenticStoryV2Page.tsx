import CaseHero from '../components/case/CaseHero'
import { PullQuote, Narrative, Closing } from '../components/case/Chapter'
import Accordion from '../components/ds/Accordion'
import { useState } from 'react'
import Tabs from '../components/ds/Tabs'
import { motion } from 'framer-motion'
import { caseStudies } from '../data/work'
import { sapAgenticV2 as S } from '../data/sapAgenticV2'
import { story as T, type Chapter } from '../data/sapAgenticV2Story'
import ContractV2 from '../components/agentic/v2/ContractV2'
import SwimlaneV2 from '../components/agentic/v2/SwimlaneV2'
import FlowDiagramV2 from '../components/agentic/v2/FlowDiagramV2'
import RiskLogic from '../components/agentic/v2/RiskLogic'
import RiskVisual from '../components/agentic/RiskVisual'
import AutonomyLadder from '../components/agentic/AutonomyLadder'
import SupplierNetwork from '../components/agentic/v3/SupplierNetwork'
import WeekOrder from '../components/agentic/v3/WeekOrder'
import FlowLoop from '../components/agentic/v3/FlowLoop'
import PatternShots from '../components/agentic/v3/PatternShots'

const cs = caseStudies.find(c => c.id === 'sap-agentic')!

function Section({ id, children, tone = 'base', rail }: { id?: string; children: React.ReactNode; tone?: 'base' | 'raised'; rail?: string }) {
  return (
    <section id={id} data-rail={rail} className={`section-y hairline-top ${tone === 'raised' ? 'bg-surface-1' : 'bg-surface-0'}`}>
      <div className="container-site">{children}</div>
    </section>
  )
}

/** Chapter number, the question it answers, and who shaped it when that is worth saying. */
function Head({ c }: { c: Chapter }) {
  return (
    <header className="mb-14 md:mb-16">
      <p className="text-label text-signal-ink">Chapter {c.n}</p>
      <h2 className="text-display-l text-white mt-4 max-w-4xl">{c.title}</h2>
      <p className="text-body-lg text-ink-2 mt-6 max-w-measure-xl">{c.intro}</p>
      {c.together && (
        <dl className="grid sm:grid-cols-2 gap-x-10 gap-y-3 mt-8 max-w-4xl hairline-top pt-5">
          <div><dt className="text-label text-ink-3">Together</dt><dd className="text-body text-ink-2 mt-1">{c.together}</dd></div>
          <div><dt className="text-label text-signal-ink">My impact</dt><dd className="text-body text-white mt-1">{c.drove}</dd></div>
        </dl>
      )}
    </header>
  )
}

/** A named diagram: what it is called, then a line or two on what it shows. */
function Figure({ title, children, intro }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <div className="mt-s120 first:mt-0">
      <h3 className="text-heading text-white">{title}</h3>
      <p className="text-body text-ink-2 mt-3 mb-8 max-w-measure-xl">{intro}</p>
      {children}
    </div>
  )
}

/** One line at the end of a chapter that hands the reader to the next. */
function Bridge({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <a href={`#${to}`} className="mt-s120 hairline-top pt-s40 flex flex-col md:flex-row md:items-baseline gap-s20 md:gap-s60 no-underline group">
      <span className="text-label text-signal-ink shrink-0">Next</span>
      <span className="text-body-lg text-ink-2 max-w-measure-xl">{children}</span>
    </a>
  )
}

export default function SAPAgenticStoryV2Page() {
  const [pat, setPat] = useState('01')
  const C = T.chapters
  const week = T.asis.map(a => ({ t: a.t, d: a.d }))
  const loop = T.loopSteps.map(([t, x]) => ({ t, x }))
  return (
    <div className="bg-surface-0 min-h-screen">
      <CaseHero id={cs.id} crumb="Supplier Order Confirmations" kicker={cs.category} title={cs.title} strap={T.hero.strap} facts={T.hero.facts as [string, string][]} tags={cs.tags} figure={<figure className="m-0"><img className="ui-shot block w-full h-auto" src={`${import.meta.env.BASE_URL}images/hero/agentic-hero.webp`} alt="The supplier order assistant sign-in beside the flow that reads, compares and hands each order confirmation to a person to decide" width={2000} height={1263} fetchPriority="high" decoding="async" /></figure>} filmLabel="Preview the solution" showPrototype={false} wide />

      <Section id="context" tone="raised" rail="The story">
        <div className="grid lg:grid-cols-2 gap-x-s80 gap-y-s60 items-center">
          <div>
            <p className="text-label text-ink-3">{T.context.label}</p>
            <h2 className="text-display-l text-white mt-4">{T.context.title}</h2>
            <div className="mt-8 flex flex-col gap-5 max-w-measure-xl">
              {T.context.paras.map(p => <p key={p} className="text-body-lg text-ink-2">{p}</p>)}
            </div>
          </div>
          <SupplierNetwork />
        </div>
      </Section>

      <Section id={C.problem.id} rail={`1 · ${C.problem.title}`}>
        <Head c={C.problem} />
        <Narrative paras={C.problem.paras ?? []} />
        <Figure title="The slow path, in order" intro="From the day the request went out to the day the supplier is told what to fix. Each step waits for the one before it.">
          <WeekOrder steps={week} start={T.weekStart} end={T.weekEnd} />
          <p className="text-title text-white mt-s60">{T.handoffs}</p>
        </Figure>
        <Bridge to="people">{T.bridges.problem}</Bridge>
      </Section>

      <Section id={C.people.id} tone="raised" rail={`2 · ${C.people.title}`}>
        <Head c={C.people} />
        <div className="grid md:grid-cols-3 gap-4">
          {S.personas.map((p, i) => (
            <motion.article key={p.id} className="card !p-0 overflow-hidden" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}>
              <img src={p.img} alt={`${p.name}, ${p.title}`} width={600} height={600} className="w-full aspect-square object-contain object-center bg-white" loading="lazy" decoding="async" />
              <div className="p-6">
                <p className="text-label text-ink-3">{p.role}</p>
                <p className="v2-item text-white mt-2">{p.name}</p>
                <p className="text-body text-ink-3">{p.title}</p>
                <p className="text-label text-signal-ink mt-6">Their struggle</p>
                <p className="text-body text-ink-2 mt-2">{p.struggle}</p>
                <p className="text-label text-ink-3 mt-6">They own</p>
                <ul className="mt-2 space-y-2">{p.resp.map(r => <li key={r} className="text-body text-ink-2 flex gap-3"><span aria-hidden className="text-ink-3">-</span>{r}</li>)}</ul>
              </div>
            </motion.article>
          ))}
        </div>
        <PullQuote>{T.peopleQuote}</PullQuote>
        <Bridge to="contract">{T.bridges.people}</Bridge>
      </Section>

      <Section id={C.contract.id} rail={`3 · ${C.contract.title}`}>
        <Head c={C.contract} />
        <Narrative paras={T.contractNarrative} />
        <Figure title={T.principlesTitle} intro={T.principlesIntro}>
          <ol className="grid md:grid-cols-3 gap-x-8">
            {T.principles.map((p, i) => (
              <li key={p.t} className="hairline-top py-6">
                <p className="text-label text-ink-3">{String(i + 1).padStart(2, '0')}</p>
                <p className="v2-item text-white mt-2">{p.t}</p>
                <p className="text-body text-ink-2 mt-2">{p.d}</p>
              </li>
            ))}
          </ol>
        </Figure>
        <Figure title={T.gatesTitle} intro={T.gatesLine}>
          <SwimlaneV2 cols={S.hitl.cols} lanes={S.hitl.lanes as never} legendA={S.hitl.legendA} legendG={S.hitl.legendG} legendH={S.hitl.legendH} />
        </Figure>
        <div className="mt-s120">
          <Accordion items={[{ title: <span className="text-title text-white">{T.contractTitle}, in nine parts</span>, body: <div className="pt-s20 ct-wide"><p className="text-body-sm text-ink-3 mb-s40 max-w-measure-xl">{T.contractIntro}</p><ContractV2 /></div> }]} />
        </div>
        <Bridge to="journey">{T.bridges.contract}</Bridge>
      </Section>

      <Section id={C.journey.id} tone="raised" rail={`4 · ${C.journey.title}`}>
        <Head c={C.journey} />
        <Figure title={T.flowTitle} intro={T.flowIntro}><FlowDiagramV2 /></Figure>
        <Figure title={T.loopTitle} intro={T.loopIntro}><FlowLoop fallback={loop} /></Figure>
        <Figure title={T.riskAppliedTitle} intro={T.riskAppliedIntro}>
          <RiskVisual chain={S.risk.chain} examples={S.risk.examples} orderRisk={S.risk.orderRisk} confidence={S.risk.confidence} note="Real differences from one order in the prototype." />
        </Figure>
        <div className="mt-s80">
          <Accordion items={[{ title: <span className="text-title text-white">{T.rulesTitle}</span>, body: <div className="pt-s20"><RiskLogic formula={T.riskFormula} rows={T.riskRows} /><p className="text-body text-ink-3 mt-6 max-w-measure-xl">{T.riskNote}</p></div> }]} />
        </div>
        <Bridge to="patterns">{T.bridges.journey}</Bridge>
      </Section>

      <Section id={C.patterns.id} rail={`5 · ${C.patterns.title}`}>
        <Head c={C.patterns} />
        <Tabs label="Design patterns" variant="chip" value={pat} onChange={setPat} tabs={T.patterns.map(pt => ({ id: pt.n, label: `${pt.n} ${pt.name}` }))}>
          {T.patterns.filter(pt => pt.n === pat).map(pt => (
            <article key={pt.n} id={`pattern-${pt.n}`} className="grid lg:grid-cols-12 gap-x-s80 gap-y-s40 items-start">
              <div className="lg:col-span-5">
                <h3 className="text-heading text-white">{pt.name}</h3>
                <dl className="mt-s40 flex flex-col gap-s30">
                  <div><dt className="text-label text-ink-3">The problem</dt><dd className="text-body text-ink-2 mt-s10">{pt.problem}</dd></div>
                  <div><dt className="text-label text-ink-3">The decision</dt><dd className="text-body text-ink-2 mt-s10">{pt.decision}</dd></div>
                  <div><dt className="text-label text-ink-3">Where else</dt><dd className="text-body text-ink-2 mt-s10">{pt.reuse}</dd></div>
                </dl>
              </div>
              <div className="lg:col-span-7"><PatternShots key={pt.n} frames={pt.frames} name={pt.name} /></div>
            </article>
          ))}
        </Tabs>
        <Bridge to="next">{T.bridges.patterns}</Bridge>
      </Section>

      <Section id={C.next.id} tone="raised" rail={`6 · ${C.next.title}`}>
        <Head c={C.next} />
        <AutonomyLadder levels={S.autonomy.levels as never} next={T.next.list} />
        <div className="mt-s120 max-w-measure-xl">
          <p className="text-label text-ink-3 mb-s30">{T.next.madeTitle}</p>
          <p className="text-body-lg text-ink-2">{T.next.madeBody}</p>
        </div>
      </Section>

      <Closing id="closing" label={T.closing.label} title={T.closing.title} body={T.closing.body} />
    </div>
  )
}
