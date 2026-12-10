/**
 * The title of every story, in one place. Amit's table of 7 Dec 2026: the project name, the headline and the subtext.
 * Everything that shows a story's name, headline or one-line subtext reads from here (work.ts, playbacks.ts, CaseHero,
 * films, menus, SEO), so the words cannot drift apart. Change them here and nowhere else.
 */
export interface StoryTitle {
  /** Short project name for menus, crumbs, tiles and links. */
  name: string
  /** The refined headline. */
  headline: string
  /** The one line under the headline. */
  subtext: string
}

export const storyTitles: Record<string, StoryTitle> = {
  'sap-agentic': {
    name: 'Supplier Order Confirmations',
    headline: 'Agentic solution designed to turn weeks of supplier order confirmations into hours.',
    subtext: 'Agent-assisted processing reduces turnaround time and churn, with humans retaining control.',
  },
  engaze: {
    name: 'Engaze',
    headline: 'Bringing AI-powered conversations into the employee experience.',
    subtext: 'An enterprise conversational HR assistant with 90% positive feedback in usability testing.',
  },
  'sap-signin': {
    name: 'Unified Sign-in',
    headline: 'Creating one unified sign-in experience across enterprise apps.',
    subtext: 'Bringing consistency to authentication across 15+ top-tier products and 1,500+ apps in total.',
  },
  dnetworx: {
    name: 'Dynamic Network Manager',
    headline: 'Simplifying network management to unlock $5M in savings.',
    subtext: 'Rethinking complex network operations through a more streamlined experience.',
  },
  'sap-search': {
    name: 'Enterprise Search',
    headline: 'AI-powered enterprise search that gets things done.',
    subtext: 'Connecting information, context and action to help people get work done.',
  },
  'sap-collections': {
    name: 'Collections',
    headline: 'Bringing agentic AI to AR collections and scaling across markets.',
    subtext: 'Simplifying accounts receivable workflows through intelligent, agent-led experiences.',
  },
  'airline-app': {
    name: 'Passenger Booking',
    headline: 'Making airline booking effortless.',
    subtext: 'Simplifying the omnichannel travel experience, lifting engagement by 13% and bookings by 16%.',
  },
  'sap-compositional': {
    name: 'Copilot Experience',
    headline: 'Composing an experience optimisation layer for enterprise AI copilots.',
    subtext: 'Optimising conversational interactions to improve the Copilot experience.',
  },
  /** In the table, but there is no page for it on the site yet. Nothing reads this entry until there is one. */
  'ai-for-community': {
    name: 'AI for Community',
    headline: 'Using AI workflows to nurture and grow design communities.',
    subtext: 'How Claude, Codex and other AI tools are reshaping community building.',
  },
}
