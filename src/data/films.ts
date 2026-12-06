/** Projects that have a film. Others are hidden until they meet the Agentic film's standard (routes stay, unlinked). The film plays in a modal from the short version of the case study. */
export const films: Record<string, { to: string; title: string }> = {
  'sap-agentic': { to: '/craft/sap-agentic/film', title: 'Agentic Order Confirmations' },
  engaze: { to: '/craft/engaze/film', title: 'Engaze · Employee experience' },
}
