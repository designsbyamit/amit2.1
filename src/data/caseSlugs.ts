/** Public addresses for case studies. Most use their id; a few have a cleaner slug so the id never shows in the URL. */
const SLUG_BY_ID: Record<string, string> = { 'sap-agentic': 'agentic' }
const ID_BY_SLUG: Record<string, string> = Object.fromEntries(Object.entries(SLUG_BY_ID).map(([id, slug]) => [slug, id]))

/** The URL slug for a case id. */
export const caseSlug = (id: string) => SLUG_BY_ID[id] ?? id
/** The case id for a URL slug. */
export const caseIdFromSlug = (slug: string) => ID_BY_SLUG[slug] ?? slug
/** The path of a case study, e.g. casePath('sap-agentic', '/details') is /craft/agentic/details. */
export const casePath = (id: string, rest = '') => `/craft/${caseSlug(id)}${rest}`
/** Ids whose old /craft/<id> addresses now redirect to the slug. */
export const renamedCaseIds = Object.keys(SLUG_BY_ID)
