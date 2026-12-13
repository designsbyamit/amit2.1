/** Essays published on this site (long-form, with their own page under /perspectives). Perspectives, SEO and the breadcrumb read this list. */
export interface SiteEssay {
  slug: string
  title: string
  /** One or two sentences for cards, search results and link previews. */
  summary: string
  topic: 'AI and the future of design' | 'Leadership' | 'Community and culture' | 'Craft and practice'
  /** Month of publication, YYYY-MM. */
  when: string
  minutes: number
}

export const siteEssays: SiteEssay[] = [
  {
    slug: 'beyond-the-interface',
    title: 'Beyond the interface: what designers need to work on now',
    summary: 'Software is starting to notice, coordinate, decide and act. Five things designers need to work on now: intelligence, orchestration, context, trust and control, and outcomes.',
    topic: 'AI and the future of design',
    when: '2026-12',
    minutes: 10,
  },
]

export const findEssay = (slug: string) => siteEssays.find(e => e.slug === slug)
