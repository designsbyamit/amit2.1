// The picture under each case title: a real screen, whole and unmarked. Cases without an entry show their cover.
export interface HeroShot { src: string; w: number; h: number; alt: string }

const B = import.meta.env.BASE_URL
const img = (n: string) => `${B}images/hero/${n}.webp`

export const heroShots: Record<string, HeroShot> = {
  'sap-agentic': {
    src: img('sap-agentic'), w: 1800, h: 1124,
    alt: 'The order confirmation screen: the fields the agent read, each with a confidence, beside the supplier’s own document',
  },
  'sap-search': {
    src: img('sap-search'), w: 1600, h: 1000,
    alt: 'A search for “purchase” returning a summary line, filters and results from different areas, each with an action on the row',
  },
  'airline-app': {
    src: img('airline-app'), w: 1081, h: 736,
    alt: 'Three booking screens: fare choice, seats and extras, and the seat map',
  },
}
