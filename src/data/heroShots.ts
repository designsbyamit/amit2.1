// The picture under each case title. Where a case has an annotated screen, the pins describe only what is visible on it.
// x and y are percentages of the picture. Cases without an entry show their cover, clean and unmarked.
export interface HeroPin { x: number; y: number; title: string; body: string }
export interface HeroShot { src: string; w: number; h: number; alt: string; pins: HeroPin[] }

const B = import.meta.env.BASE_URL
const img = (n: string) => `${B}images/hero/${n}.webp`

export const heroShots: Record<string, HeroShot> = {
  'sap-agentic': {
    src: img('sap-agentic'), w: 1800, h: 1124,
    alt: 'The order confirmation screen: the fields the agent read, each with a confidence, beside the supplier’s own document',
    pins: [
      { x: 38, y: 15, title: 'Risk and status first', body: 'The order opens with its risk and what is waiting for a person.' },
      { x: 59.5, y: 18.3, title: 'One confidence for the whole reading', body: 'How sure the agent is about everything it read.' },
      { x: 65.5, y: 52.6, title: 'Confidence on every field', body: 'The least certain values are marked red and amber, so they are checked first.' },
      { x: 83, y: 78, title: 'The supplier’s document alongside', body: 'What the agent read sits beside the original, ready to compare.' },
      { x: 50, y: 71.5, title: 'Lines matched to the purchase order', body: 'Each line is matched by material number and carries its own confidence.' },
      { x: 92, y: 8.5, title: 'A person confirms', body: 'Nothing moves on until someone confirms the validation.' },
    ],
  },
  'sap-search': {
    src: img('sap-search'), w: 1600, h: 1000,
    alt: 'A search for “purchase” returning a summary line, filters and results from different areas, each with an action on the row',
    pins: [
      { x: 50, y: 21, title: 'One search box', body: 'The same field, wherever the person is working.' },
      { x: 50, y: 37, title: 'What needs you today', body: 'A single line that says how many items wait for an action.' },
      { x: 27, y: 45, title: 'Filters by kind of work', body: 'Orders, travel and contracts sit one tap away.' },
      { x: 16.5, y: 62, title: 'Results from different areas', body: 'Each result says what it is, its status and where it belongs.' },
      { x: 84.5, y: 62, title: 'The action sits on the row', body: 'Approve, follow up or open, without leaving the list.' },
    ],
  },
  'airline-app': {
    src: img('airline-app'), w: 1081, h: 736,
    alt: 'Three booking screens: fare choice, seats and extras, and the seat map',
    pins: [
      { x: 16.4, y: 33, title: 'Fares side by side', body: 'Each fare lists baggage, change fee and cancellation fee in the same order.' },
      { x: 26.5, y: 90.6, title: 'One action to confirm', body: 'A single button confirms the fare.' },
      { x: 49.9, y: 42.8, title: 'Seats and extras in one list', body: 'Seat, baggage, Wi-Fi and fast track are added from the same place.' },
      { x: 59.5, y: 89.6, title: 'The total stays in view', body: 'The trip summary and the next step wait at the bottom.' },
      { x: 83.5, y: 50.8, title: 'A seat map with a legend', body: 'Seats are chosen on the plane itself.' },
    ],
  },
}
