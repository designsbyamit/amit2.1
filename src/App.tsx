import CaseRail from './components/case/CaseRail'
import CaseFeedback from './components/case/CaseFeedback'
import { BrowserRouter, Routes, Route, useLocation, useNavigate, useParams, Navigate } from 'react-router-dom'
import { Suspense, lazy, useEffect, useRef, createContext, useContext, type ReactNode } from 'react'
import LogoLoader from './components/ui/LogoLoader'
import useRouteSeo from './seo/useRouteSeo'
import { AnimatePresence } from 'framer-motion'
import { PageTransition as PageTransitionBase, TransitionOverlay } from './components/ui/PageTransitions'
import { kindFor, transitionState, type TransitionKind } from './lib/transitions'
import Nav from './components/layout/Nav'
import SiteCrumb from './components/layout/SiteCrumb'
import NdaGate from './components/case/NdaGate'
import { gatedCases, lockedCases, hiddenCases } from './data/nda'
import { caseStudies } from './data/work'
import Footer from './components/layout/Footer'
import ConsentBanner from './components/layout/ConsentBanner'
import LicenseNote from './components/ui/LicenseNote'
import { NextCase } from './components/case/StoryLinks'
import LeadersKitPage from './pages/LeadersKitPage'
import ScrollToTop from './components/ui/ScrollToTop'
import ScrollProgressLine from './components/ui/ScrollProgressLine'
import { useLenis } from './hooks/useLenis'
import Home from './pages/Home'
const HomeClassic = lazy(() => import('./pages/HomeClassic'))
import ContactProvider from './components/contact/ContactProvider'
import { casePath, caseIdFromSlug, renamedCaseIds } from './data/caseSlugs'

// Route-level code splitting: only the page being visited is downloaded.
const Craft = lazy(() => import('./pages/Craft'))
const HomeV2 = lazy(() => import('./pages/HomeV2'))
const HomeV3 = lazy(() => import('./pages/HomeV3'))
const LeadershipPage = lazy(() => import('./pages/LeadershipPage'))
const LeadershipStoriesPage = lazy(() => import('./pages/LeadershipStoriesPage'))
const LeadershipStoryPage = lazy(() => import('./pages/LeadershipStoryPage'))
const LeadershipCasePage = lazy(() => import('./pages/LeadershipCasePage'))
const ResourceSectionPage = lazy(() => import('./pages/ResourceSectionPage'))
const HiringPlaybookPage = lazy(() => import('./pages/HiringPlaybookPage'))
const HiringExperiencePage = lazy(() => import('./pages/HiringExperiencePage'))
const PracticePage = lazy(() => import('./pages/grow/PracticePage'))
const ChallengePage = lazy(() => import('./pages/grow/ChallengePage'))
const PortfolioGuidePage = lazy(() => import('./pages/grow/PortfolioPage'))
const LibraryEntryPage = lazy(() => import('./pages/grow/LibraryEntryPage'))
const BeyondInterfacePage = lazy(() => import('./pages/articles/BeyondInterfacePage'))
const PerspectivesPage = lazy(() => import('./pages/PerspectivesPage'))
const ShortStoryPage = lazy(() => import('./pages/ShortStoryPage'))
const DesignHubPage = lazy(() => import('./pages/DesignHubPage'))
const CommunityPage = lazy(() => import('./pages/CommunityPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'))
const ResourcesPage = lazy(() => import('./pages/ResourcesPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const AdminPage = lazy(() => import('./pages/AdminPage'))
const AIStackPage = lazy(() => import('./pages/AIStackPage'))
const DesignBooksPage = lazy(() => import('./pages/DesignBooksPage'))
const DesignCritiquePage = lazy(() => import('./pages/DesignCritiquePage'))
const CareerCanvasPage = lazy(() => import('./pages/CareerCanvasPage'))
const DualFluencyPage = lazy(() => import('./pages/DualFluencyPage'))
const AINativeFrameworksPage = lazy(() => import('./pages/AINativeFrameworksPage'))
const AINativeGlossaryPage = lazy(() => import('./pages/AINativeGlossaryPage'))
const LeadingDesignPage = lazy(() => import('./pages/LeadingDesignPage'))
const LeadingChapterPage = lazy(() => import('./pages/LeadingChapterPage'))
const SAPSearchStoryPage = lazy(() => import('./pages/SAPSearchStoryPage'))
const SAPCollectionsStoryPage = lazy(() => import('./pages/SAPCollectionsStoryPage'))
const SAPSignInStoryPage = lazy(() => import('./pages/SAPSignInStoryPage'))
const SAPCompositionalStoryPage = lazy(() => import('./pages/SAPCompositionalStoryPage'))
const SAPAgenticStoryPage = lazy(() => import('./pages/SAPAgenticStoryV2Page'))
const AgenticFilmPage = lazy(() => import('./film/AgenticFilmPage'))
const AgenticFilmV1Page = lazy(() => import('./film/archive/AgenticFilmV1Page'))
const AgenticFilmV2Page = lazy(() => import('./film/archive/AgenticFilmV2Page'))
const AgenticFilmV3Page = lazy(() => import('./film/archive/AgenticFilmV3Page'))
const AirlineStoryPage = lazy(() => import('./pages/AirlineStoryPage'))
const ScmPrototype = lazy(() => import('./labs/scm/ScmPrototype'))
const SearchPrototype = lazy(() => import('./labs/search/SearchPrototype'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const EngazeStoryPage = lazy(() => import('./pages/EngazeStoryPage'))
const DNetworxStoryPage = lazy(() => import('./pages/DNetworxStoryPage'))
const UsabilityTestingPage = lazy(() => import('./pages/UsabilityTestingPage'))
const EngazeFilmPage = lazy(() => import('./film/EngazeFilmPage'))
const DNetworxFilmPage = lazy(() => import('./film/DNetworxFilmPage'))
const SearchFilmPage = lazy(() => import('./film/SearchFilmPage'))
const CollectionsFilmPage = lazy(() => import('./film/CollectionsFilmPage'))
const SignInFilmPage = lazy(() => import('./film/SignInFilmPage'))
const CompositionalFilmPage = lazy(() => import('./film/CompositionalFilmPage'))
const MentoringPage = lazy(() => import('./pages/MentoringPage'))
const DesignSystemPage = lazy(() => import('./pages/DesignSystemPage'))
const DesignSystemReferencePage = lazy(() => import('./pages/DesignSystemReferencePage'))
const ConversationExperiencePage = lazy(() => import('./pages/ConversationExperiencePage'))


/** Warm every page chunk once the browser is idle, so the first click on any nav item is instant. */
function usePrefetchRoutes() {
  useEffect(() => {
    const load = () => { import('./pages/Craft'); import('./pages/LeadershipPage'); import('./pages/LeadershipStoriesPage'); import('./pages/LeadershipStoryPage'); import('./pages/PerspectivesPage'); import('./pages/CommunityPage'); import('./pages/AboutPage'); import('./pages/CaseStudyPage'); import('./pages/ResourcesPage'); import('./pages/ContactPage'); import('./pages/DualFluencyPage'); import('./pages/AINativeFrameworksPage'); import('./pages/SAPSearchStoryPage'); import('./pages/SAPAgenticStoryPage'); import('./pages/MentoringPage'); import('./pages/DesignSystemPage'); import('./pages/ConversationExperiencePage') }
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number }
    const id = w.requestIdleCallback ? w.requestIdleCallback(load) : window.setTimeout(load, 1200)
    return () => { if (!w.requestIdleCallback) clearTimeout(id) }
  }, [])
}

const TransitionKindContext = createContext<TransitionKind>('fade')

/** Each route wraps its page in this; the kind (bend, cover, sweep, fade) is decided per navigation in AnimatedRoutes. */
function PageTransition({ children }: { children: React.ReactNode }) {
  const kind = useContext(TransitionKindContext)
  return <PageTransitionBase kind={kind}>{children}</PageTransitionBase>
}

/** Old links looked like /#/craft. Send them to the clean URL. */
function LegacyHashRedirect() {
  const navigate = useNavigate()
  useEffect(() => {
    const h = window.location.hash
    if (h.startsWith('#/')) navigate(h.slice(1), { replace: true })
  }, [navigate])
  return null
}

/** The detailed case study for a project. Each of the larger projects has its own page; the rest use the standard one. */
function CaseDetail() {
  const { id: slug } = useParams<{ id: string }>()
  const id = slug === undefined ? undefined : caseIdFromSlug(slug)
  if (slug && renamedCaseIds.includes(slug)) return <RenamedCase id={slug} />
  const Page = ({ 'airline-app': AirlineStoryPage, engaze: EngazeStoryPage, dnetworx: DNetworxStoryPage, 'sap-search': SAPSearchStoryPage, 'sap-agentic': SAPAgenticStoryPage, 'sap-collections': SAPCollectionsStoryPage, 'sap-signin': SAPSignInStoryPage, 'sap-compositional': SAPCompositionalStoryPage } as Record<string, React.ComponentType>)[id ?? ''] ?? CaseStudyPage
  const body = (
    <div className="relative">
      <CaseRail />
      <Suspense fallback={<LogoLoader />}><Page /></Suspense>
      <NextCase id={id ?? ''} />
      <CaseFeedback id={id ?? ''} />
    </div>
  )
  // Case studies under NDA ask for an access code first.
  const cs = caseStudies.find(c => c.id === id)
  if (id && hiddenCases.includes(id)) return <Navigate to="/craft" replace />
  if (id && gatedCases.includes(id) && cs) return <NdaGate id={id} title={cs.title} whole={lockedCases.includes(id)}>{body}</NdaGate>
  return body
}

/** Case studies under NDA in full: every page of the case asks for the code first. Hidden cases go back to Works. */
/** One short version per case, always at /craft/<id>: the one-highlight story where the case has one, otherwise the playback. */
function ShortVersion() {
  const id = caseIdFromSlug(useParams<{ id: string }>().id ?? '')
  // No short versions any more: a case study opens straight into its full story.
  return <Navigate to={caseStudies.some(c => c.id === id) ? casePath(id, '/details') : '/craft'} replace />
}
function ToStatic({ to }: { to: string }) {
  useEffect(() => { window.location.replace(`${import.meta.env.BASE_URL}${to}`) }, [to])
  return null
}
function StoryRedirect() {
  const id = caseIdFromSlug(useParams<{ id: string }>().id ?? '')
  return <Navigate to={casePath(id, '/details')} replace />
}

/** A case that moved to a new slug: /craft/<old id>/<rest> goes to /craft/<slug>/<rest>, keeping any query and hash. */
function RenamedCase({ id }: { id: string }) {
  const { pathname, search, hash } = useLocation()
  const rest = pathname.replace(/\/+$/, '').slice(`/craft/${id}`.length)
  return <Navigate to={`${casePath(id, rest || '/details')}${search}${hash}`} replace />
}

function Locked({ id: fixed, children }: { id?: string; children: ReactNode }) {
  const { id: param } = useParams<{ id: string }>()
  const id = fixed ?? caseIdFromSlug(param ?? '')
  if (hiddenCases.includes(id)) return <Navigate to="/craft" replace />
  const cs = caseStudies.find(c => c.id === id)
  if (lockedCases.includes(id) && cs) return <NdaGate id={id} title={cs.title} whole>{children}</NdaGate>
  return <>{children}</>
}

/** Colour is kept for case studies, articles and frameworks. Everything else is black and white (tokens.css, index.css). */
const COLOUR_ROUTES = [/^\/craft\/[^/]+/, /^\/leadership\/(stories|cases)\/[^/]+/, /^\/resources\/[^/]+/, /^\/learn\/library\/[^/]+/, /^\/perspectives/]
function ChromaRoute() {
  const { pathname } = useLocation()
  useEffect(() => {
    document.documentElement.dataset.chroma = COLOUR_ROUTES.some(r => r.test(pathname)) ? 'color' : 'mono'
  }, [pathname])
  return null
}

/** The page frame. A film opened in the case-study modal (?embed=1) has no site header, footer or progress line. */
function Shell() {
  const embed = new URLSearchParams(useLocation().search).get('embed') === '1'
  return (
    <div className="bg-bg text-ink min-h-screen">
      {!embed && <ScrollProgressLine />}
      <ScrollToTop />
      <ChromaRoute />
      <LegacyHashRedirect />
      {!embed && <Nav />}
      {!embed && <SiteCrumb />}
      <main id="main" tabIndex={-1} className="outline-none">
        <AnimatedRoutes />
      </main>
      {!embed && <LicenseNote />}
      {!embed && <Footer />}
      <ConsentBanner />
    </div>
  )
}

function AnimatedRoutes() {
  const location = useLocation()
  useRouteSeo()
  // Which transition plays is decided once per navigation, from the page we leave and the page we reach.
  const seen = useRef({ path: location.pathname, from: location.pathname, kind: 'fade' as TransitionKind })
  if (seen.current.path !== location.pathname) {
    seen.current = { path: location.pathname, from: seen.current.path, kind: kindFor(seen.current.path, location.pathname) }
    transitionState.deferScroll = !location.hash
  }
  const kind = seen.current.kind
  return (
    <TransitionKindContext.Provider value={kind}>
    <TransitionOverlay kind={kind} stamp={location.pathname} />
    <Suspense fallback={<LogoLoader />}>
    <AnimatePresence mode="wait" custom={kind} onExitComplete={() => { if (transitionState.deferScroll) { transitionState.deferScroll = false; window.scrollTo(0, 0) } }}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/home-classic" element={<HomeClassic />} />
        <Route path="/home-v2" element={<HomeV2 />} />
        <Route path="/home-v3" element={<HomeV3 />} />
        <Route path="/craft" element={<PageTransition><Craft /></PageTransition>} />
        <Route path="/craft/engaze/film" element={<PageTransition><EngazeFilmPage /></PageTransition>} />
        <Route path="/craft/dnetworx/film" element={<PageTransition><DNetworxFilmPage /></PageTransition>} />
        <Route path="/craft/sap-collections/film" element={<PageTransition><Locked id="sap-collections"><CollectionsFilmPage /></Locked></PageTransition>} />
        <Route path="/craft/sap-signin/film" element={<PageTransition><Locked id="sap-signin"><SignInFilmPage /></Locked></PageTransition>} />
        <Route path="/craft/sap-compositional/film" element={<PageTransition><Locked id="sap-compositional"><CompositionalFilmPage /></Locked></PageTransition>} />
        <Route path="/craft/sap-search/film" element={<PageTransition><Locked id="sap-search"><SearchFilmPage /></Locked></PageTransition>} />
        {renamedCaseIds.map(id => <Route key={id} path={`/craft/${id}/*`} element={<RenamedCase id={id} />} />)}
        <Route path="/craft/agentic/story-v2" element={<Navigate to="/craft/agentic/details" replace />} />
        <Route path="/craft/agentic/film" element={<PageTransition><AgenticFilmPage /></PageTransition>} />
        <Route path="/craft/agentic/film-v1" element={<PageTransition><AgenticFilmV1Page /></PageTransition>} />
        <Route path="/craft/agentic/film-v2" element={<PageTransition><AgenticFilmV2Page /></PageTransition>} />
        <Route path="/craft/agentic/film-v3" element={<PageTransition><AgenticFilmV3Page /></PageTransition>} />
        <Route path="/labs/order-confirmation" element={<ScmPrototype />} />
        <Route path="/labs/engaze" element={<ToStatic to="prototypes/engaze/" />} />
        <Route path="/labs/ai-search" element={<Locked id="sap-search"><SearchPrototype /></Locked>} />
        <Route path="/craft/stories/:slug" element={<PageTransition><ShortStoryPage /></PageTransition>} />
        <Route path="/craft/:id/details" element={<PageTransition><CaseDetail /></PageTransition>} />
        <Route path="/craft/:id/story" element={<StoryRedirect />} />
        <Route path="/craft/:id/story-lucid" element={<StoryRedirect />} />
        <Route path="/craft/:id" element={<ShortVersion />} />
        <Route path="/leadership" element={<PageTransition><LeadershipPage /></PageTransition>} />
        <Route path="/leadership/cases/:slug" element={<PageTransition><LeadershipCasePage /></PageTransition>} />
        <Route path="/learn" element={<Navigate to="/resources/grow" replace />} />
        <Route path="/learn/practice" element={<PageTransition><PracticePage /></PageTransition>} />
        <Route path="/learn/practice/:topic/:id" element={<PageTransition><ChallengePage /></PageTransition>} />
        <Route path="/learn/portfolio" element={<PageTransition><PortfolioGuidePage /></PageTransition>} />
        <Route path="/learn/library" element={<Navigate to="/perspectives" replace />} />
        <Route path="/learn/library/:slug" element={<PageTransition><LibraryEntryPage /></PageTransition>} />
        {/* Curious Minds is hidden for now: its page is src/pages/grow/CuriousPage.tsx. Re-add the route and the Grow card to bring it back. */}
        <Route path="/learn/curious" element={<Navigate to="/resources/grow" replace />} />
        <Route path="/leadership/kit" element={<PageTransition><LeadersKitPage /></PageTransition>} />
        <Route path="/leadership/stories" element={<PageTransition><LeadershipStoriesPage /></PageTransition>} />
        <Route path="/leadership/stories/:slug" element={<PageTransition><LeadershipStoryPage /></PageTransition>} />
        <Route path="/mentoring" element={<PageTransition><MentoringPage /></PageTransition>} />
        <Route path="/community/design-hub" element={<PageTransition><DesignHubPage /></PageTransition>} />
        <Route path="/community" element={<PageTransition><CommunityPage /></PageTransition>} />
        <Route path="/reflections" element={<Navigate to="/perspectives" replace />} />
        <Route path="/perspectives" element={<PageTransition><PerspectivesPage /></PageTransition>} />
        <Route path="/perspectives/beyond-the-interface" element={<PageTransition><BeyondInterfacePage /></PageTransition>} />
        <Route path="/about" element={<PageTransition><AboutPage /></PageTransition>} />
        <Route path="/resources" element={<PageTransition><ResourcesPage /></PageTransition>} />
        <Route path="/resources/grow" element={<PageTransition><ResourceSectionPage section="grow" /></PageTransition>} />
        <Route path="/resources/frameworks" element={<PageTransition><ResourceSectionPage section="frameworks" /></PageTransition>} />
        <Route path="/resources/ai-frameworks" element={<Navigate to="/resources/frameworks" replace />} />
        <Route path="/resources/ai-stack" element={<PageTransition><AIStackPage /></PageTransition>} />
        <Route path="/resources/design-books" element={<PageTransition><DesignBooksPage /></PageTransition>} />
        <Route path="/resources/design-critique" element={<PageTransition><DesignCritiquePage /></PageTransition>} />
        <Route path="/resources/career-canvas" element={<PageTransition><CareerCanvasPage /></PageTransition>} />
        <Route path="/resources/playbooks" element={<PageTransition><ResourceSectionPage section="playbooks" /></PageTransition>} />
        <Route path="/resources/hiring" element={<PageTransition><HiringPlaybookPage /></PageTransition>} />
        <Route path="/resources/hiring-experience" element={<PageTransition><HiringExperiencePage /></PageTransition>} />
        <Route path="/resources/dual-fluency" element={<PageTransition><DualFluencyPage /></PageTransition>} />
        <Route path="/resources/ai-native-patterns" element={<PageTransition><AINativeFrameworksPage /></PageTransition>} />
        <Route path="/resources/ai-native-patterns/glossary" element={<PageTransition><AINativeGlossaryPage /></PageTransition>} />
        <Route path="/resources/leading-design" element={<PageTransition><LeadingDesignPage /></PageTransition>} />
        <Route path="/resources/leading-design/:chapter" element={<PageTransition><LeadingChapterPage /></PageTransition>} />
        <Route path="/resources/conversation-experience" element={<PageTransition><ConversationExperiencePage /></PageTransition>} />
        <Route path="/resources/usability-testing" element={<PageTransition><UsabilityTestingPage /></PageTransition>} />
        <Route path="/design-system" element={<PageTransition><DesignSystemPage /></PageTransition>} />
        <Route path="/design-system/reference" element={<PageTransition><DesignSystemReferencePage /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><ContactPage /></PageTransition>} />
        <Route path="/admin" element={<PageTransition><AdminPage /></PageTransition>} />
        <Route path="*" element={<PageTransition><NotFoundPage /></PageTransition>} />
        <Route path="/philosophy" element={<Navigate to="/about" replace />} />
      </Routes>
    </AnimatePresence>
    </Suspense>
    </TransitionKindContext.Provider>
  )
}

export default function App() {
  useLenis()
  usePrefetchRoutes()
  return (
    <BrowserRouter>
      <ContactProvider>
      <Shell />
      </ContactProvider>
    </BrowserRouter>
  )
}
