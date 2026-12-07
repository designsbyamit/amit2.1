/** Projects that have a film. Others are hidden until they meet the Agentic film's standard (routes stay, unlinked). The film plays in a modal from the short version of the case study. */
import { storyTitles } from './storyTitles'

export const films: Record<string, { to: string; title: string }> = {
  'sap-agentic': { to: '/craft/sap-agentic/film', title: storyTitles['sap-agentic'].name },
  engaze: { to: '/craft/engaze/film', title: storyTitles.engaze.name },
  dnetworx: { to: '/craft/dnetworx/film', title: storyTitles.dnetworx.name },
}
