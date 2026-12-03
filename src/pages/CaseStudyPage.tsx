import CaseHero from '../components/case/CaseHero'
import Distinct from '../components/case/Distinct'
import { TagList } from '../components/ds/Tag'
import ZoomImage from '../components/ui/ZoomImage'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { caseStudies } from '../data/work'
import GrainOverlay from '../components/ui/GrainOverlay'

export default function CaseStudyPage() {
  const { id } = useParams<{ id: string }>()
  const cs = caseStudies.find(c => c.id === id)

  if (!cs) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-body text-ink-3 mb-6">Case study not found.</p>
          <Link to="/craft" className="text-label text-ink-3 hover:text-white transition-colors">
            ← Back to Works
          </Link>
        </div>
      </div>
    )
  }

  return (
    <article>
      <CaseHero id={cs.id} crumb={cs.shortTitle} kicker={cs.category} title={cs.title} strap={cs.tagline}
        facts={cs.stats ? cs.stats.slice(0, 4).map(st => [st.label, st.value] as [string, string]) : undefined}>
        {cs.tags && <div className="mt-6"><TagList items={cs.tags.slice(0, 3)} label="Topics" /></div>}
      </CaseHero>

      {cs.distinct && <section className="container-site pb-16 md:pb-20"><Distinct title={cs.distinct.title} body={cs.distinct.body} /></section>}

      {/* Challenge / Approach / Outcome */}
      <section id="challenge" data-rail="Challenge and outcome" className="relative bg-black py-24 px-6 md:px-12">
        <GrainOverlay opacity={0.03} />
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="grid md:grid-cols-3 gap-px grid-hairline">
            {[
              { label: 'Challenge', body: cs.challenge },
              { label: 'Approach', body: cs.approach },
              { label: 'Outcome', body: cs.outcome },
            ].map((block, i) => (
              <motion.div
                key={block.label}
                className="bg-black p-10 md:p-12"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ backgroundColor: 'rgb(var(--ink-rgb) / 0.025)', transition: { duration: 0.2 } }}
                viewport={{ once: true, margin: '-5%' }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="text-overline text-ink-3 mb-5">{block.label}</p>
                <p className="text-body text-ink-3">{block.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Rich sections */}
      {cs.sections && cs.sections.map((section, i) => (
        <motion.section
          key={i}
          id={`part-${i + 1}`}
          data-rail={section.label || undefined}
          className="relative bg-black py-20 md:py-24 px-6 md:px-12 border-t border-white border-opacity-[0.06]"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-5%' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <GrainOverlay opacity={0.02} />
          <div className="relative z-10 mx-auto max-w-7xl">
            <div className="grid md:grid-cols-[1fr_2fr] gap-12 md:gap-20">
              <div>
                {section.label && (
                  <p className="text-overline text-ink-3 mb-3">{section.label}</p>
                )}
                {section.heading && (
                  <h2 className="text-heading text-white">{section.heading}</h2>
                )}
              </div>
              <div>
                <p className="text-body text-ink-3 mb-10">{section.body}</p>
                {section.items && (
                  <div className="grid md:grid-cols-2 gap-px grid-hairline">
                    {section.items.map((item, j) => (
                      <motion.div
                        key={j}
                        className="bg-black p-8"
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        whileHover={{ backgroundColor: 'rgb(var(--ink-rgb) / 0.025)', transition: { duration: 0.2 } }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: j * 0.07 }}
                      >
                        <p className="text-label text-ink-3 mb-3">
                          {String(j + 1).padStart(2, '0')}
                        </p>
                        <p className="text-body text-white mb-2" style={{ fontWeight: 400 }}>
                          {item.title}
                        </p>
                        <p className="text-body text-ink-3">{item.description}</p>
                      </motion.div>
                    ))}
                  </div>
                )}

                {/* Section image */}
                {section.image && (
                  <motion.div
                    className="mt-10 overflow-hidden"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                  >
                    <ZoomImage
                      src={section.image}
                      alt={`${cs.shortTitle}: ${section.heading ?? section.label ?? 'project visual'}`}
                      className="w-full object-cover"
                      
                    />
                  </motion.div>
                )}

                {/* Section image grid */}
                {section.images && section.images.length > 0 && (
                  <div className={`mt-10 grid gap-px grid-hairline ${section.images.length > 1 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
                    {section.images.map((img, j) => (
                      <motion.div
                        key={j}
                        className={`overflow-hidden bg-black ${section.images!.length > 1 && section.images!.length % 2 === 1 && j === section.images!.length - 1 ? 'md:col-span-2' : ''}`}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: j * 0.05 }}
                      >
                        <ZoomImage
                          src={img}
                          alt={`${cs.shortTitle}: ${section.heading ?? section.label ?? 'project visual'} (${j + 1} of ${section.images!.length})`}
                          className="w-full object-cover"
                          
                        />
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.section>
      ))}

      {/* Prototype embed */}
      {cs.prototypeUrl && (
        <section className="relative bg-black section-y px-6 md:px-12 border-t border-white border-opacity-[0.06]">
          <GrainOverlay opacity={0.02} />
          <div className="relative z-10 mx-auto max-w-7xl">
            <div className="grid md:grid-cols-[1fr_2fr] gap-12 md:gap-20 mb-10">
              <div>
                <motion.p
                  className="text-overline text-ink-3 mb-3"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  Prototype
                </motion.p>
                <motion.h2
                  className="text-heading text-white"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  The argument in motion.
                </motion.h2>
              </div>
              <motion.p
                className="text-body text-ink-3 self-end"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                At this level of maturity, the prototype is the argument. Interact with it directly.
              </motion.p>
            </div>
            <motion.div
              className="relative w-full overflow-hidden"
              style={{ paddingBottom: '62.5%', background: 'rgb(var(--ink-rgb) / 0.03)' }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <iframe
                src={cs.prototypeUrl}
                className="absolute inset-0 w-full h-full border-0"
                title={`${cs.title} prototype`}
                allowFullScreen
              />
            </motion.div>
          </div>
        </section>
      )}

      {/* Key highlights */}
      {cs.highlights && (
        <section className="relative bg-black section-y px-6 md:px-12 border-t border-white border-opacity-[0.06]">
          <div className="relative z-10 mx-auto max-w-7xl">
            <div className="grid md:grid-cols-[1fr_2fr] gap-12 md:gap-20">
              <div>
                <p className="text-overline text-ink-3 mb-3">Reflections</p>
                <h2 className="text-heading text-white">Key Learnings</h2>
              </div>
              <ul className="space-y-6">
                {cs.highlights.map((h, i) => (
                  <motion.li
                    key={i}
                    className="flex gap-6"
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                  >
                    <span className="text-label text-ink-3 flex-shrink-0 pt-1">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <p className="text-body text-ink-3">{h}</p>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Testimonial */}
      {cs.testimonial && (
        <section className="relative bg-black section-y px-6 md:px-12 overflow-hidden border-t border-white border-opacity-[0.06]">
          <GrainOverlay opacity={0.04} />
          <div
            className="absolute top-8 left-6 md:left-12 select-none pointer-events-none text-white"
            style={{
              fontSize: 'var(--fs-ghost)',
              fontWeight: 200,
              color: 'rgb(var(--ink-rgb) / 0.04)',
              lineHeight: 0.8,
            }}
          >
            "
          </div>
          <div className="relative z-10 mx-auto max-w-7xl">
            <blockquote className="max-w-4xl">
              <motion.p
                className="text-ink-2"
                style={{
                  fontSize: 'var(--fs-lede)',
                  fontWeight: 300,
                  lineHeight: 1.7,
                  letterSpacing: 'var(--track-snug)',
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                "{cs.testimonial.quote}"
              </motion.p>
              <motion.footer
                className="mt-10 flex items-center gap-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                {cs.testimonial.avatar && (
                  <img
                    src={cs.testimonial.avatar}
                    alt={cs.testimonial.name}
                    className="w-10 h-10 rounded-full object-cover"
                    
                  />
                )}
                <div>
                  <p className="text-body text-white">{cs.testimonial.name}</p>
                  <p className="text-label text-ink-3 mt-1">{cs.testimonial.title}</p>
                </div>
              </motion.footer>
            </blockquote>
          </div>
        </section>
      )}
    </article>
  )
}
