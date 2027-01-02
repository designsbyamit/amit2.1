# CLAUDE.md: Amit Kumar Tiwari portfolio (amit2.1)

Handoff for Claude Code. Written 18 Nov 2026 (IST) when the project moved from claude.ai into Claude Code. Claude Code reads this file at the start of every session, so keep it current: update the status and open items whenever something ships.

---

## 1. What this is

The personal portfolio of **Amit Kumar Tiwari**, Design Leader, Core Design, SAP Labs, Bengaluru. Its audience is hiring managers for senior design leadership roles (Design Director, Head of Design, Group Manager). The mental model to land: **a leader obsessed with craft and realistic working solutions**. Four pillars: Design Leadership, Interaction Craft, Technical Acumen, People and Culture. Every claim is grounded in real evidence.

| Thing | Value |
|---|---|
| Repo | `github.com/designsbyamit/amit2.1`. Work on branch **`staging`** |
| Stack | React 19, TypeScript, Vite, Tailwind 3.4, react-router 7, framer-motion, **GSAP 3.13 (ScrollTrigger)**, Lenis (global smooth scroll) |
| Node | 22 |
| Staging | https://amit-portfolio-staging.vercel.app (Vercel project `amit-portfolio-staging`) |
| Beta (experimental, noindex, branch `beta`) | https://beta.designsbyamit.com (Vercel project `amit-portfolio-production`); neo.designsbyamit.com redirects to it |
| Old site, source of truth for facts | https://www.designsbyamit.com (Framer). Production moves here at launch |
| Vercel team | `uxbyamit-8545s-projects` |
| Last commit at handoff | `dba275f` on `staging` (Home v2 rebuilt from the keyframe table) |

---

## 2. Setup and commands

```bash
git clone https://github.com/designsbyamit/amit2.1.git && cd amit2.1
git checkout staging
npm install
npm run dev          # local dev server
npm run build        # token check + tsc + vite build + SEO pages + 404 copy. Must pass before any push
npm run tokens       # design-token audit on its own
npm run lint
npm run preview      # serve dist on :4173 for screenshot checks
```

**Environment variables** (only the contact portal and admin under `api/` need them; the site builds without them). Set them in Vercel, never in the repo: `DATABASE_URL` / `POSTGRES_URL`, `RESEND_API_KEY`, `RESEND_FROM`, `NOTIFY_EMAIL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `VITE_FIGJAM_LINKS`, `VITE_LEADING_DESIGN_FIGMA*`. Pull them locally with `vercel env pull` if needed.

---

## 3. Deploy routine (staging)

1. `npm run build` passes. `npm run tokens` must report **0** for hex, rgb, inline px/rem, raw shadow and arbitrary Tailwind values. The "hard-coded duration" baseline is 32; do not raise it.
2. Commit and `git push origin staging`. Vercel builds automatically (about 3 to 5 minutes). Note: a push to `staging` also triggers a **preview** build on `amit-portfolio-production`; that does not change neo.
3. The staging push is a preview deployment, so the staging address must be pointed at it by hand:
   ```bash
   vercel ls amit-portfolio-staging            # wait for the newest one to be Ready
   vercel alias set <deployment-url> amit-portfolio-staging.vercel.app
   ```
   (In claude.ai this was done with the Vercel MCP: `list_deployments` then `assign_alias`.)
4. **Never** push or alias to neo or www without Amit's explicit go-ahead. Some older notes say "live on both staging and neo"; the explicit-confirmation rule wins.
5. Bundle changes into fewer deployments (Vercel storage has been tight).

**Local visual check** (do this before reporting work as done): build, `npm run preview`, then Playwright full-page or scroll-stop screenshots at **1440x900 and 390x844**. Check `document.documentElement.scrollWidth > clientWidth` for sideways scroll and watch the console for errors. NDA-gated case pages unlock with `sessionStorage['nda-unlocked:<id>'] = '1'`. For scroll-driven scenes, `window.scrollTo(0, y)` then wait about 1.8 s before each screenshot (Lenis and scrub need time to settle). Stop your own preview server by its PID, never with `pkill`.

---

## 4. Standing rules (apply to everything)

**Content and honesty**
- Never invent facts, numbers, research, decisions, team structures, outcomes or names. Headline numbers come from Amit or the career-atlas workbook. Fictional personas and sample data inside UIs are fine.
- No half-finished content on the site: no "draft", "coming soon", "in the works".
- **No em or en dashes anywhere on the site copy.**
- Do not name clients (the airline is "Airline App" / "Travel Booking"). Do not name people.
- Credit work as "together"; never "my part" or a mine/team split.
- On case pages, thumbnails, UIs and descriptions: no SAP logo, no SAP name, no SAP product names. SAP is fine on personal pages (About, career).
- No fake logos. Where one is unavoidable: a plain grey circle; in sign-in UIs a small dark blue rectangle with nothing on it.
- Anything written in Amit's voice must be flagged for his review.

**Design**
- Calm, clear, restrained. Dark "Signal" theme by default, light on request. Lime `signal` is the accent.
- Butler for headlines only (light weights), Geist for everything else, Plus Jakarta Sans where the old mono was. No other serif.
- Everything tokenised: colours, spacing, shadows, type, motion live in `src/styles/tokens.css`. Use `rgb(var(--ink-rgb) / a)`-style values, type tokens (`--fs-d-2xl`, `--fs-d-l`, `--fs-heading`, `--fs-title`, `--fs-mega`) and classes (`text-display-xl`, `text-heading`, `text-title`, `text-body-lg`, `text-body`, `text-body-sm`, `text-label`, `text-overline`). Raw values are allowed only in `src/components/illustrations/`, `src/film/` and `src/components/case/search/`.
- Respect `prefers-reduced-motion` everywhere: every animated scene has a finished, static fallback.

**Motion rules (from Amit, for the new home and anything like it)**
1. **Continuity over decoration.** Every animation inherits something from the previous one: a point becomes a line, a line becomes a connection, connections become a network, or a point changes shape.
2. **Typography is part of the animation.** Words appear in rhythm with the visual change, restrained and readable. No plain fades on headlines.
3. **The work takes centre stage.** Abstract motion introduces the thinking, then gives way to the evidence.
4. He wants an outstanding experience overall, not a literal reading of any brief. Use judgement.

**Working style**
- Stage first, then report what changed in plain words, then list what needs his decision.
- Reuse Amit's own music for films; never compose new music.

---

---

## 4b. Skills installed in `.claude/skills/` (added 2 Dec 2026)

`hallmark` (Nutlope/hallmark), the official `gsap-*` set (greensock/gsap-skills), `emil-design-eng` (emilkowalski/skills), the `threejs-*` set (CloudAI-X/threejs-skills, community, not official) and `canvas-design` (anthropics/skills). How they sit with this project:

- **The standing rules in section 4 win** over any skill: tokens only, no em or en dashes, no client or SAP names on case pages, Butler / Geist / Plus Jakarta Sans, reduced-motion fallbacks. Hallmark's theme dealing and its "no tracked-caps labels, no CSS stamp" rules are NOT applied to the whole site; use it for `hallmark audit <path>` and for brand-new pages only when Amit names it.
- Audit run: `HALLMARK_PUPPETEER=<puppeteer-core dir> CHROME_PATH=<chrome wrapper with --no-sandbox> node .claude/skills/hallmark/scripts/sloplint.mjs --url http://localhost:4173/ --render` (needs `npm run preview`). Output goes to `.hallmark/` (git-ignored). Do not run `install-hook.mjs`.
- `unslop` (heydamir/unslop, CC BY 4.0, keep the credit) and `hairline-adopt` / `hairline-create` (lucasmarkes/hairline) were added 3 Dec 2026. Unslop must show its audit and direction and wait for Amit before editing; on this site it is polish mode only. 21st.dev MCP is NOT installed (needs Amit's own API key from 21st.dev/mcp).
- GSAP skills: use for any ScrollTrigger or timeline work (home-v2 and the films). `emil-design-eng`: use when reviewing motion and micro-interactions. `threejs-*` and `canvas-design`: only when Amit asks for a 3D piece or a static poster/cover.

## 4c. Changes of 3 Dec 2026

- **Colour rule:** the site is black and white. Photos are always greyscale (`index.css`); only case study UI screens, covers and thumbnails (`.ui-shot`, `.thumb`) keep colour. `ChromaRoute` in `App.tsx` sets `html[data-chroma]`: accent stays lime only on case studies, articles (`/reflections`, stories) and frameworks (`/resources/*`, `/axf/`); elsewhere the accent is ink.
- **Case template:** every case page (detail and short) opens with `components/case/CaseHero.tsx` (giant `text-display-xl`, full-bleed cover, Watch the film where a film exists). `CaseRail` (left-edge anchor tabs) reads `main section[id]`; use `data-rail="Label"` to rename a tab. `CaseFeedback` (three buttons near the end) counts taps per reader in localStorage and posts to `api/feedback.ts` (table `case_feedback`, created on first use). `AnnotatedShot` is ready for numbered callouts on screens.
- **Copy rule:** no "statement, then not" sentences. About 90 were rewritten in case studies, home, About, Works and Leadership; Leadership stories, Library and Practice pages still have about 140 to sweep.
- **/axf/ is now the Next.js handbook** from Amit's project.zip. Source in `tools/axf-app` (static export, basePath `/axf`). Rebuild: `cd tools/axf-app && npm install --legacy-peer-deps && node scripts/build-skills-pack.mjs && npx next build && rm -rf ../../public/axf && cp -r out ../../public/axf`. SAP names, SAP Figma kits and the 72 typeface were removed.

## 4d. Changes of 3 Dec 2026 (second batch)

- **No short versions.** `/craft/:id` redirects to `/craft/:id/details`; film back links, NDA gate, next-case and nav tiles all go to the deep dive. `PlaybackPage` is no longer routed.
- **Case hero (`CaseHero.tsx`, class `case-hero3`)**: solid ground, theme-ink title, no text over images. Watch the film and Try the prototype sit in the hero. Figure is either a clean framed cover or, where `src/data/heroShots.ts` has an entry (`sap-agentic`, `sap-search`, `airline-app`), a clean screen from `public/images/hero/`. **No pins, numbers or legend in the hero (Amit, 6 Dec): the first thing a reader sees is the work itself.** Annotations belong further down the page, via `AnnotatedShot`.
- **Feedback** is hidden: `FEEDBACK_ENABLED = false` in `src/lib/feedback.ts`. Counts once per session per kind; Steal the framework counts, then shows "Proceed to Framework".
- **/axf/ now uses the site design system**: `tools/axf-app/app/site-tokens.css` is a copy of `src/styles/tokens.css` (refresh with `cp ../../src/styles/tokens.css app/site-tokens.css`), axf variables map onto it, site header, buttons, Butler headings, light/dark via `theme` in localStorage. Pictograms in `components/axf/pictogram.tsx`. The session deck inherits the same styling; only content was meant to change.
- **Agentic film is a documentary**: chapters The request, The people (one person at a time), The problem, Not only Trident (new, sourced stats: Globality 8 in 10 RFPs on email and spreadsheets; Ivalua 53% of procurement processes not digitised), The idea, The solution, The impact, What comes next. Length unchanged (116 s). Stats are adjacent to, not exactly about, RFQ and order confirmations: Amit to verify.
- Open: Collections rail tab still says "Fiori" (rename via `data-rail`); other films still on older storylines; Travel hero image still shows SAR amounts.

## 4e. Story restructure (3 Dec 2026, third batch)

- **Agentic and CDS deep dives share one documentary shape**: a cold-open "The story" section, numbered chapters (`Head`, with Together / I drove on Agentic), pull quotes, and a `Closing` section with the question the story leaves. Shared blocks live in `components/case/Chapter.tsx` (`PullQuote`, `Narrative`, `TimeGap`, `Gates`, `Metrics`, `Closing`). Agentic copy is in `src/data/sapAgenticV2Story.ts`.
- **CDS story (`SAPCompositionalStoryPage.tsx`)** now has nine chapters built from Amit's "Beyond compositions v3" file: beliefs, side-by-side experiment, architecture and contracts, boundaries, diagnostic loop, eight worked artefacts, measures, designer role, research site and status. New components in `components/case/cds/` (`Experiment`, `Architecture`, `Boundary`, `Loop`, `Artefacts`). `Pipeline.tsx` is no longer used. All sample data is fictional and says so; SAP wording from the reference was removed.
- New token `--viz-bars-h` for the small illustrative bar chart.

## 4f. Works and About (6 Dec 2026)

- **Open case studies are now Agentic (AI procurement), Engaze (HR) and Network Management, in that order** (`pillars` in `src/data/ia.ts`, `openCaseIds` in `HomeWork.tsx`, `nextCase` in `sequence.ts`). **Compositional is back behind its code** (`gatedCases` and `lockedCases` in `nda.ts`, film route wrapped in `Locked`); its existing hash still applies. Network Management left the gate.
- Engaze film is switched on (`films.ts`); its prototype already existed. Network Management has a new prototype at `public/prototypes/network-manager/` (fictional data: activate a circuit, modify bandwidth). **It has no film yet**, so its hero shows only Try the prototype.
- **About is eight sections**: opening thought, About me (Amit's text, verbatim), My journey (links slots per stop in `stops[].links`: work, articles, reflections; an empty slot shows nothing), Scale & Reach (`ImpactSnapshot atlas={false}`), Career canvas (`CareerAtlasPreview`, the river preview that neo's home shows), The human side (`components/about/HumanSide.tsx`, four drawn pictograms), quotes, contact (unchanged). The old habits, interests and "path here" blocks were removed.

## 4g. Engaze rebuild (6 Dec 2026)

- `EngazeStoryPage.tsx` is now six chapters and 18 sections from Amit's restructured spec (proposition, tension, intelligence, behaviour, experience, impact). Blocks live in `components/case/engaze/Parts.tsx` (Ecosystem, Disconnect, Principles, Interaction, Taxonomy, Archetypes, PersonaFramework, PersonaInPractice, Dialogue, Layers). `Section` in `Chapter.tsx` takes an optional `rail`; `Closing` takes `cite`.
- Real product screens are cropped in `public/images/case-studies/engaze-screens/`. The wider HCM suite is labelled design vision. 90% CSAT is only for the shipped employee-experience module. No research numbers were added.
- For Amit to review (voice or derived): chapter intros and section lead lines, the illustrative "cannot help" sample turn, the response-format and demand lines in the query taxonomy, the closing paragraph, and the "I drove" line (not added).

## 4h. Agentic page restructured (6 Dec 2026)

- **Agentic is open, not behind the code.** It is not in `gatedCases` or `lockedCases` in `nda.ts` (the old hash for it is unused), and its film route has no `Locked`. Collections stays gated. Open cases are Agentic, Engaze and Network Management, in that order.
- The Agentic deep dive (`SAPAgenticStoryV2Page.tsx`, copy in `sapAgenticV2Story.ts`) is now **six chapters** and about 16,000px (was about 22,500): the order arrives, three people look at it, before any screen we drew a line (principles, three-gate swimlane, full nine-part contract behind a button), the order travels (flow diagram, screen player, one order five differences, severity rules behind a button), five patterns in one tabbed viewer, what comes next. Each chapter ends with a one-line "Next" bridge, and an overview of six questions sits under the opening. Dropped from the page: discovery sticky notes, "the agent, defined" list, gate cards, the two scenario figures.
- Chapter titles, overview lines and bridges are my wording in Amit's voice: for his review. His pasted HTML was a condensed copy of the same story, so nothing was taken from it.

## 5. Site map

| Route | What |
|---|---|
| `/` | Current home (`src/pages/Home.tsx` + `components/sections/*`) |
| **`/home-v2`** | **New immersive home, in review** (section 6). Not yet the home page |
| `/craft` | Works index |
| `/craft/<id>` | Short case study ("playback", `PlaybackPage.tsx`, data in `src/data/playbacks.ts`) |
| `/craft/<id>/details` | Deep dive. Has a "Watch the video" button where a film exists (`components/case/StoryLinks.tsx`) |
| `/craft/<id>/film` | Case film (`src/film/*FilmPage.tsx`) |
| `/leadership`, `/leadership/stories`, `/leadership/cases/<slug>` | Leadership journey, stories, cases |
| `/resources`, `/resources/<kit>` | Practice toolkits (Dual Fluency, Leading Design and others) |
| `/community/design-hub` | Leading Design Hub India story |
| `/about`, `/learn` (Growth and Aspirations), `/mentoring`, `/contact` | |
| `/career-atlas/` | Standalone static page `public/career-atlas/index.html` (vanilla JS, data embedded as `window.__DATA__`, 60 records). Count shown everywhere is **61** |

**Case studies (9, ids in `src/data/work.ts`):** `sap-search` (AI-Powered Search), `sap-signin` (Unified Sign-in/Out), `sap-collections` (Agentic AR Collections), `sap-agentic` (Agentic Order Confirmations), `sap-compositional` (Compositional Design System), `engaze`, `airline-app` (Travel Booking), `data-ai` (Data Products Marketplace), `dnetworx` (Network Management). Gated by access code (`src/data/nda.ts`): `sap-search`, `sap-agentic`, `sap-collections`, `sap-signin`, `sap-compositional`. Films exist for Search, Sign-in, Collections, Agentic, Compositional, Engaze.

---

## 6. The new home (`/home-v2`): current state

Built from Amit's keyframe table: eight keyframes in **one continuous pinned scene**, scrubbed by scroll with a single GSAP timeline.

**Files**
- `src/pages/HomeV2.tsx`: picks `Story` or `StoryStill` (reduced motion).
- `src/components/home2/Story.tsx`: the scene. Copy (the `BEATS` object, Amit's exact words), SVG drawing layer, HTML frames and cards, text beats, chapter rail, and `build()` with the whole choreography in timeline units (`VH_PER_UNIT = 42` vh of scroll per unit).
- `src/components/home2/layout.ts`: all geometry in pixels from the viewport (`computeLayout(W, H, headerH)`); rebuilt on resize. Holds the industry counts (`INDUSTRIES`, from the atlas workbook: 19 named plus 7 unlabelled = 61).
- `src/components/home2/scene.ts`: GSAP registration, `prefersReduced`.
- `src/components/home2/StoryStill.tsx`: static fallback.
- `src/index.css`: `.h2-ambient` background field.

**The chain** (each keyframe is made from the previous one):
1. **Convergence:** a lime point; three coloured circles drift independently, then lock into a three-petal flower, with three faint echo circles making a six-petal rosette.
2. **Outcomes:** the point of convergence grows; three paths leave the petals and land as marks: ripples (experiences), node network (products), rising bars (value). Each subtext phrase brightens as its path lands.
3. **Selected works:** each mark opens into a frame; a row of three (`sap-search`, `sap-agentic`, `airline-app`); each takes centre stage in turn with its playback headline.
4. **Career atlas:** frames dissolve into 61 points: timeline draws (16+ years), points drop into years (61 projects), regroup into industry clusters (multiple industries), return to the timeline coloured by role (an evolving body of work).
5. **Building teams:** points multiply into 8 pods of 25 around the lime point; 61 counts up to 200+ designers hired.
6. **Community:** pods loosen, 52 new points join, ties form across groups; 252+ members, Leading Design Hub India.
7. **Sharing:** the network splits into three streams that become cards: Dual Fluency (workshop), Leading Design (resource), From AI experiments to a capability (initiative).
8. **Collaborate:** everything returns to the point; a new line sets out to the edge of the screen; CTAs "Start a conversation" and "See all works".

**Known decisions:** scroll-snap was removed (it fought Lenis and caused jumps). Brands and the separate numbers section were dropped because the table does not include them. On phones the text sits in the bottom 37% of the screen and the visual above it.

**Next steps for the new home**
- Amit to review on staging. Likely polish: the pacing per keyframe, label legibility in the industry clusters on phones, the transition into the footer after keyframe 8.
- When he approves: make it the `/` route (replace `Home` in `src/App.tsx`), keep the old home reachable for a while if he wants, re-check SEO (`tools/seo`), then stage.
- Ideas he showed interest in (from a Ramp rebrand reel): a masonry pan of tiles, a gradient-sky ending.

---

## 7. Open items waiting on Amit

1. Approve `/home-v2` and decide when it replaces `/`.
2. **Launch**: promote to neo, then www, only on his explicit go-ahead.
3. ~~Agentic access gate~~: resolved 6 Dec. Agentic is open; Collections stays gated.
4. **AlphaVector card copy** (Growth and Aspirations) was written without access to the site. Confirm or replace.
5. **Airline cover** still shows "Saudia" on the loyalty card (image edit). BASF has been removed from the Agentic screens (replaced with neutral "acme" text in a close typeface); he should eyeball those.
6. **61st atlas project**: the atlas data has 60 rows; counts say 61. Needs the missing project's name, year, role and industry.
7. **Films**: only Agentic meets his standard. Search is about 166 s (target about 2 min); Collections, Sign-in, Compositional are 50 to 56 s on older visuals; Engaze about 67 s.
8. Older open questions: the About timeline lines Claude wrote (Infosys, Photon), voice check on the About hero and principle names, the Collections deep-dive "what is a row" conflict.

## 8. Backlog after launch

Films to the Agentic standard (his music only); a leadership principles page that collects the named principles; Practice "start here" pages and worksheet completeness; Growth and Aspirations grouping, search and the hidden Curious Minds Q&A; dead-code cleanup (`HomeTestimonial`, `LeadershipChange`, unused `components/sections/*` once the new home ships); Design Hub photos; client and leadership logos when he shares them.

## 9. Key files

- Data: `src/data/{work,playbacks,cases,leadership,journey,ia,brands,impact,films,nda,atlasSummary,library}.ts`
- Home v2: `src/components/home2/*`, `src/pages/HomeV2.tsx`
- Old home: `src/pages/Home.tsx`, `src/components/sections/{Hero,Latest,ImpactSnapshot,CareerAtlasPreview,Brands}.tsx`
- Case pages: `src/pages/PlaybackPage.tsx`, `src/pages/SAP*StoryPage.tsx`, `src/components/case/*`
- Previews and covers: `src/film/loops/*`, `src/components/ds/{CaseThumb,AnimThumb,AnimThumbLoop,FlowThumb}.tsx`, `tools/covers/*`, `public/images/covers/<id>-{1600,640}.webp`
- Tokens and type: `src/styles/tokens.css`, `src/index.css`, `tailwind.config.ts`, `tools/tokens/check.mjs`
- Routes: `src/App.tsx`
- Repo docs: `docs/portfolio-backlog.md`, `docs/design-system.md`, `docs/contact-portal.md`, `docs/staging-changes.md`

## 10. First message to use in Claude Code

> Read CLAUDE.md. Open /home-v2 locally at 1440 and 390 wide, then tell me what you would polish first. Do not deploy until I say so.

## 4i. Engaze prototype and page order (6 Dec 2026)

- **New prototype** at `public/prototypes/engaze/` (`index.html`, `engaze.css`, `app.js`), rebuilt to match the shipped screens: lavender companion with the hexagon mark, illustrated prompt carousel, tasks, trainings, benefits funnel, drafted leave email (Send / Discard), flight reimbursement (upload, amount, claim, SR89129) and the thank-you. Desktop shows it beside a muted workplace portal; phones get the companion only. The previous Lucid desktop version is in git history (before this commit).
- `?embed=1` shows only the companion and takes `{type:'engaze:goto', step}` messages (0 greeting to 6 thank-you); it posts `engaze:step` back. `ProtoFlow` in `components/case/engaze/Parts.tsx` embeds it with the seven moments beside it.
- The middle carousel illustration and the first training photo are cropped from the shipped screens; the other two carousel illustrations and two training covers are drawn SVG. The email's return date was corrected from May 25th to Apr 25th in the prototype only.
- **Case page numbering:** only chapter numbers remain; section and card numbers were removed. Screens appear once each, in the order of the flow (iPad in chapter 1; the live prototype, then six shipped screens, then the dialogue designs, then the visual language boards in chapter 5). The assistant is called Engaze throughout (was Genie in two quotes).
- **Type hierarchy on the Engaze page (6 Dec, second pass):** chapter title `text-display-l` with a lime "Chapter n" label (in `Head`, so every chaptered case page gets the lime label); section title `text-heading` for every section size (size now only changes spacing); headings inside a section `text-title`; section paragraphs `text-body`, chapter intro `text-body-lg`. Chapter 1 intro is now a statement (was a second question under "What is Engaze?"), wording for Amit's review.

## 4j. Network Management deep dive rebuilt (6 Dec 2026)

- **New page `DNetworxStoryPage.tsx`** (routed in `App.tsx` for `dnetworx`; the generic `CaseStudyPage` no longer renders it), built from Amit's curated Figma case (file `EspZywLHZ1a0PvLWy6uEe6`, section `4088:16930`, 30 frames). Six chapters: the product (scale stats, two-sided challenge), discovery (three research streams and counts, Tim persona with disclosure and storyboard, user quotes, six-stage journey tabs), focus (impact/effort matrix, problem statement and four themes, design approach strip and Jan to May timeline, sprint days and team counts behind a disclosure), the decision (three criteria, seven entry-point options as expandable rows, kept option with the sanitised mega-menu image), the craft (space map and IA, embedded `prototypes/network-manager/`, three before/after moves drawn in code, usability test and the guided-tour iteration), impact (61.3% from 39.9%, $446K in two months, $5M estimated).
- Visual blocks in `components/case/dnm/Parts.tsx` (`More`, `TwoSides`, `Streams`, `Persona`, `Voices`, `Journey`, `Matrix`, `Themes`, `Timeline`, `SprintDays`, `Team`, `Options`, `SpaceMap`, `Moves`, `Proto`). The Figma UI frames carry the client's logo and name, so no Figma screen was copied: screens are redrawn in code or use the already-sanitised images.
- Note: width/height classes have no `s10`-style keys (only padding, margin and gap do); use Tailwind's default `w-2.5`, `h-5` and so on. Fixed the Engaze principles dot that used `w-s20`.
- For Amit: the $5M is labelled "estimated" (as the Figma impact frame says); `work.ts` still calls it a realised figure. Timeline shows Jan to May. Chapter titles, intros and section headlines are my wording.

## 4k. Network Management v2, prototype rebuild, usability kit (6 Dec 2026)

- **Prototype rebuilt to the Figma screens** (`public/prototypes/network-manager/`: `index.html`, `nm.css`, `app.js`, Geist font copy). Sources: Enterprise Worx page flows `263:13578` Activation (13 screens), `263:16528` Bandwidth (6), `263:17587` Help (3), DNM section `4088:15001` and `4088:15005`. Flows: portal landing with What's New and a two-step guided tour, Product Tools mega menu entry, dashboard (service activation and bandwidth utilisation rows, order status, reports, Chat with us), circuits master and detail with tabs, guided activation window (network path, configure router, device and provider edge checks, routing check fails once with Retest / Live chat / Help and a Network settings panel, minimise to a background progress card, confirm), modify bandwidth drawer (gauges, scheduling) then Confirm order then banner and new order, DNM orders with search by order, circuit or service instance ID, reports, help with suggestions and live chat. Deep links: `?flow=activate`, `?flow=modify`, `?view=dash|circuits|orders|help`; any parameter skips What's New. Client logo replaced by a grey circle; brand "dNetWorX"; fictional "Riverton" data.
- **Case page restructured to the Figma order, eight chapters**: the brief, our approach (approach strip; plan and sprint days behind "See the five-month plan..."; team), research (counts; streams, Tim's motivators and storyboard, more quotes behind specific links; journey tabs), definition (matrix, problem statement and four themes, nine solution ideas behind a link, IA), the decision (seven options), the design (`UseCases`: four tabs each loading the prototype at its start point, with a specific "open" link), validation (new, from the "Verizon UT Report" page and the report frames `272:52504` to `272:52990`: session format, six tasks behind a link, TLX overall 1.2 / 1.6 / 1.4 / 4.9 and task 1 vs task 5 behind a link, 18 / 3 / 11 / 5 fixes with the fixed and not-taken lists behind a link), impact. All disclosure labels are specific (no "Learn more").
- **New Practice kit `/resources/usability-testing`** (`UsabilityTestingPage.tsx`): pick the measure (SUS, NASA-TLX, both), six steps with a Classic / AI-assisted toggle (prompts with copy buttons and a human check per step), working SUS and raw TLX calculators, six downloads in `public/downloads/usability/` (test plan, moderator script, SUS sheet with formulas, TLX sheet, report template, AI prompt pack), and a link to the Network Management validation chapter. Listed in `practiceItems` (ia.ts), `Resources.tsx`, `sequence.ts` and `seo/site.ts`.
- For Amit: participants are "eight one-to-one sessions" (the report conclusion; its plan says seven volunteered). TLX per-task values exist only for tasks 1 and 5 in the file. SUS results were not given as numbers in the report, so none are shown. Agency-voice copy and the kit's wording are mine.

## 4l. One table for every story title (7 Dec 2026)

- **`src/data/storyTitles.ts` is the single source** for each story's short name, headline and subtext (Amit's table of 7 Dec). `work.ts` (title, shortTitle, tagline), `playbacks.ts` (headline), `CaseHero` (crumb, title, strap), `films.ts`, the three older film pages and the SEO routes all read from it, so Works cards, menus, home, heroes, next-case tiles and page titles match. Change wording there only.
- Names: Supplier Order Confirmations, Engaze, Unified Sign-in, Dynamic Network Manager, Enterprise Search, Collections, Passenger Booking, Copilot Experience (id `sap-compositional`). The numbers in the subtexts (90%+ CSAT, 15+ apps, $5M, 92%) are Amit's.
- **AI for Community** is in the table and in `storyTitles` but has no page on the site yet, so nothing shows it. `data-ai` (not in the table) keeps its old title but is hidden.
- For Amit: Engaze subtext says "90%+ CSAT in beta validation" while the page body says 90% in usability testing of the employee-experience module. Unified Sign-in headline now says "15+ major apps" while the page body still mentions 1,500+ apps; reconcile. Passenger Booking subtext says 92% engagement while the page body says 13% engagement and 16% bookings.

## 4m. Network Management film (7 Dec 2026)

- **`/craft/dnetworx/film`** (`src/film/DNetworxFilmPage.tsx`, scenes in `src/film/scenesDnm.tsx`), 121 s, on Amit's track `public/audio/dnetworx-film-score.mp3` (120 bpm, first beat 0.46 s, bar = 2 s; quiet breakdown bars 32 to 40, drop at bar 40). Listed in `films.ts`, so the case hero shows Watch the film.
- Chapters: cold open, the brief (12K, 900, 33%, 39.9% self-serve), the person (Tim and the storyboard), research (8 / 3 / 14 / 32, journey curve with activation lowest), the decision (seven placements, one kept, mega menu and What's New), the design (dashboard), service activation (breakdown, seven slower cuts), bandwidth upgrade (drop, four cuts), tested with users (TLX 1.2 / 1.6 / 1.4 / 4.9, 18 insights), impact (39.9% to 61.3%, $446K, $5M estimated), signature (site loader mark).
- Stills in `public/images/case-studies/dnetworx-film/`: Figma final screens with the client logo masked by a grey circle (`dash`, `act-01-circuit`, `act-13-active`, `bw-*`), and prototype captures (`pr-*`) where the Figma activation screens show the client's name. Shot images carry `ui-shot` so the greyscale photo rule does not apply.
- **Product chapters are live UI, not stills (7 Dec, second pass).** `src/film/dnmFlow.tsx` recreates the portal (header, Dashboard, Circuits, activation wizard, Modify bandwidth drawer, Confirm order) as React at 1520x840, scaled 0.86 in the frame, with a scripted cursor and clicks. Service activation (at(28) to at(40)): dashboard, click C0008580, circuit details, Start activation, configure router, Run tests, six checks with routing failing then Retest, confirm, success, green banner and status Active. Bandwidth upgrade (at(40) to at(48)): utilisation chart draws, Modify bandwidth, gauges sweep 10 to 20 Mbps and 64 to 128 kbps, Submit, Confirm order, Accept, banner and new order row. The old "The design" stills chapter was merged into Service activation. The Tim chapter shows a persona card (needs and pain points from the case page) in place of the cropped storyboard. Decision shots no longer zoom.
- For Amit: closing line "Found, used, and done without a call." and all captions are my wording.

## 4n. Network Management prototype redone from the exported screens (7 Dec 2026, STALE: later rebuilt with the What's New modal and tour, see 4p/4q)

- Amit said the prototype was "completely incorrect" and sent the exported frames in sequence (file names give the order): `01 VEC-DNM Landing Page`, `ActivationHome`, `Activation 1` to `12`, `Bandwidth 01` to `06`, `Help 1` to `3`. The prototype (`public/prototypes/network-manager/`) was patched to follow them: it now **opens on the DNM dashboard** (no invented welcome page, no What's New, no tour; the "Find it in the portal" use case was removed from the case page), the dashboard has the four blocks of the landing frame (Service Activation, Bandwidth Utilization with the 52 / 14 / 3 / 35 ring, DNM Order Status with the 140 ring and the order table, Reports cards), the circuit list and overview match ActivationHome, and the activation window follows Activation 1 to 12 (router details in four sections, one check at a time with its output and a Retest button, NID subscriber configuration panel, the failing routing check with the Network Settings panel and Retest / Live chat / Help and documentation, "Yes, confirm" which activates at once, "Ok, I'm done" then the green banner).
- Client names are replaced (grey circle logo, "Provider Network", "dNetWorX"); device vendor labels stay. Data is fictional ("Riverton"). Bandwidth and help screens were already close to Bandwidth 01 to 06 and Help 1 to 3 and were left as they were, apart from the shared data.
- For Amit: the dashboard donut counts (14 / 7 / 3 / 4) are kept consistent with the circuit list, so the list has three pending circuits where the frames show five. The case study page still describes the old portal landing in the decision section.

## 4o. Engaze prototype: HCM with the companion over it (7 Dec 2026)

- **`public/prototypes/engaze/` is an HCM application with the Engaze companion over it.** Left nav (Home, Profile, Payroll and Finance, Leave and Absence, Time and Attendance, Skill Development, Performance, Benefits), top bar with "Search, or ask Engaze", and a Home bento (greeting, time off, last payslip, tasks, worth a look, learning, goals, today, benefits). Each module has its own page of fictional, illustrative cards. The Engaze launcher is bottom right: it opens the companion as a panel over the HCM; Expand maximises it into the workspace (history, the same conversation, "Your time off / What Engaze can see / What Engaze remembers"); Minimise returns to the panel; Esc steps back one level. One conversation is shared by panel and workspace (`#cv` moves between them). On phones the panel is full screen and has a Close button.
- The HCM and the chat share state: applying sick leave moves the balance 5 to 4 on Home and Leave and Absence, undo restores it, turning on the out-of-office shows on Home. New conversation clears only the chat; "Reset the prototype" resets everything.
- `?embed=1` posts `engaze:step` and takes `engaze:goto` for **seven moments**: HCM home, Companion opens, Checks, Proposal, Applied, Maximised, Turned on. `ProtoFlow` and `MOMENTS` in `components/case/engaze/Parts.tsx` list them.
- **The hover preview and the still cover are cut from the same product** (`src/film/loops/engaze.tsx`: `Hcm`, `Panel`, `Workspace`). Still: `npx vite --port 5199`, then `T=6.4 node tools/covers/engaze-still.mjs`. **Change the prototype and this scene together.**
- For Amit: moment names and descriptions, the section copy on the case page, the HCM card data and every sample reply are my wording or invented sample data. The case page copy (sections 11 and 12) still describes the workspace-only prototype and needs a pass.

## 4p. Site breadcrumb, Career Canvas, mentee line (7 Dec 2026)

- **One breadcrumb bar for the whole site** (`components/layout/SiteCrumb.tsx`, styles `.sitecrumb` in `index.css`), fixed under the header on every inner page (not Home, `/home-*`, `/labs/*`, `/admin`, embeds). Home icon / section with a hover or tap menu of the pages next to it / page. **All routes are described in `trailFor()` in that file**: change it when the navigation is restructured. Pages whose name is not known there (stories, case pages, library entries, chapters) take the last crumb from the page's `h1`. The per-page `Breadcrumb` components were removed from every page (the `ds/Breadcrumb` component remains, shown on the design system page).
- The bar adds a second row to the header: `--nav-h` (70px) is the main bar, `--crumb-h` (38px), and `html[data-crumb]` sets `--header-h` to 108px, so every page's top padding follows. Use `--nav-h` for anything that must sit under the main bar only.
- Mentoring: "Portfolio data visualisation" is now "Career Canvas" with Amit's subtext. Eshwar Venkatesan's testimonial role is now "Interaction Designer III, Google".
- Open: the site architecture simplification (Practice vs Grow vs Leadership overlap) is proposed, not started; waiting on Amit's three answers.

## 4q. New site architecture (8 Dec 2026)

- **Nav is Works, Leadership, Resources, About, plus a quiet Learn link.** Grow and Practice are gone. Menus: Leadership = Experience, Collective, Leaders Kit (+ the Journey page); Resources = Frameworks, Playbooks, Writings (+ Mentoring, AlphaVector on the page). Data lives in `src/data/ia.ts` (`leadershipItems`, `resourceItems`, `kitItems`, `growItems`); the breadcrumb trails in `SiteCrumb.tsx` follow it.
- **`/resources` is one grouped page**: Frameworks (AI-Native, Agent-Agent Interaction, Dual Fluency), Playbooks (Agentic Experience Handbook, Conversation Experience, Kick-Off Questionnaire, Portfolio Guide, Usability Testing Kit, Practice Challenges), Writings (Library, Reflections), Mentoring, AlphaVector. Groups and cards are in `components/sections/Resources.tsx` (`resourceGroups`, `allResources`, each with a `group`). `featured.ts` no longer drives resources.
- **`/leadership/kit` (Leaders Kit, `LeadersKitPage.tsx`)**: Leading Design, Hiring is an experience problem, How I hire (reference), Reading List. The old Leadership tiles for Reflections and Hiring were removed.
- **Learn** is `/learn` (was Growth and Aspirations) with Mentoring, Practice Challenges, Portfolio Guide, Library, AlphaVector. All old URLs still work; nothing was moved.
- **Footer** links to `/admin`; the admin portal header links to the design system and its reference (no longer in the footer).
- **About** is now: hero (portrait left, statement right), About me with Download Resume, journey timeline with company logos (`components/about/CompanyLogo.tsx`: SAP, Accenture, Infosys from Simple Icons, HPE Element from HPE's logo repo, Photon Interactive a grey circle because no mark was obtainable), Scale and Reach, Career Canvas, human side, testimonials, then the Start a conversation block. Each stop has a one-line intro, three contributions and one "What changed under me" sentence with its work and article links inline. Infosys has no "changed" line (nothing confirmed).
- **Resume**: `tools/resume/resume.html` is the source; `node tools/resume/build.cjs` (needs playwright) writes `public/downloads/Amit-Kumar-Tiwari-Resume.pdf`. The old CV pdf was deleted. Facts come from the old resume, the site data and Amit's earlier statements; no new facts were added.
- Still open: Human Side needs Amit's real photos or stories; Home needs brand logos and the leadership-story pick before it replaces `/`; 4n above is stale.

## 4r. Pre-launch pass (8 Dec 2026)

- **Copy sweep:** about 130 "statement, then not" sentences rewritten across Leadership stories, Leading Design, Library, Practice, hiring, AI-native, Conversation Experience and case data. Kept on purpose: glossary "confusion" lines in Dual Fluency (the point of that field), additive "not just X but Y" in Amit's first-person stories, and factual caveats ("Adoption is not reported").
- **Numbers reconciled (Amit, 8 Dec):** Engaze says 90% CSAT in usability testing; Sign-in says 15+ top-tier products and 1,500+ apps in total; Passenger Booking says engagement +13%, bookings +16%; the $5M in Network Management is "reported by the client" (page, hero fact and film).
- **Collections rail tab** now "Design system" (`rail` prop). Engaze sections 11 and 12 and the Network Management decision section were already current.
- **Airline images:** the hero now falls back to the neutral cover (entry removed from `heroShots.ts`); `airline-hero`, `airline-13` and `airline-14` (webp and png) are neutral crops of the cover; `airline-12` is cropped to the workshop photo. **Still carrying Saudi context:** `airline-06` (persona cities and apps), `airline-11`, `airline-15`, `airline-16`. Needs source frames to redo.
- **SEO:** sitemap no longer lists pages that robots.txt blocks (films) or the redirecting `/craft/<id>` short pages (now noindex). 38 URLs.
- Atlas: the "Sign-in" row already exists as a name-only record, so the 61st project is still unidentified (data has 60 rows, the count says 61). Photon Interactive logo not added: the host is blocked from the workspace.

## 4s. Resources hub, Perspectives, Learn removed (9 Dec 2026)

- **Nav is Works, Leadership, Resources, Perspectives, About.** Learn is gone from the menu; `/learn` and `/learn/curious` redirect to `/resources/grow`. `/reflections` and `/learn/library` redirect to `/perspectives` (library entry pages stay at `/learn/library/:slug`).
- **`/resources` is a hub like Leadership** with three tiles: Grow, AI Frameworks, Playbooks (one word). Each has its own page (`ResourceSectionPage.tsx`, routes `/resources/grow|ai-frameworks|playbooks`). All copy, mapping and "Coming soon" items live in `src/data/resourceHub.ts`; the menu, breadcrumbs and pages read from it. Items without `to`/`href` show "Coming soon" (Patterns, Design Critique, Collaborative games and workshops). Experiments is left out until Amit announces it.
- **`/perspectives` (`PerspectivesPage.tsx`)** lists the 6 Medium essays, the library article, the leadership stories and the leadership case, with filters. The 6 unpublished short stories in `shortStories.ts` stay hidden (they are case-like one-pagers).
- About hero now uses the shared `PageHeader` with the photo and fade.
- For Amit: all section tile and subtitle copy, the Perspectives subtitle, and which items are "Coming soon" are my wording or mapping.

## 4t. Hero photos (9 Dec 2026)

- `PageHeader` now starts the photo **below the header and breadcrumb** (`top: var(--header-h)`), so nothing is cropped by the fixed bars.
- Heroes use pre-framed crops `public/images/about/{about,grow,leadership,practice,works}-focus.webp` (aspect 1.2, face on the right third, eye line about a third from the top, headroom, face lightened and edges darkened for emphasis). `imagePosition` is the face position in the crop (for example `60% 36%`) so the face stays in frame at any width. For a new hero photo: crop the same way and set `imagePosition` to the face position.
- Works and AI Frameworks share one photo, and Leadership and Playbooks share one, as before.

## 4u. Resources architecture (9 Dec 2026)

- **`/resources` is five places** (`hubSections` in `src/data/resourceHub.ts`): Grow, Frameworks, Playbooks and Toolkits, AI Stack, Design Books. `/resources/ai-frameworks` redirects to `/resources/frameworks`. Nothing is hidden any more.
- **Grow**: Get Mentored, Grow Your AI Acumen (`/learn/practice`), Fix Your Portfolio (`/learn/portfolio`). **Frameworks**: AI-Native Experience, Dual Fluency, Design Critique (`DesignCritiquePage`), Career Canvas (`CareerCanvasPage`, art in `illustrations/CareerCanvasArt.tsx`, links to AlphaVector). **Playbooks and Toolkits**: Agentic Experience (`/axf/`), AAI Toolkit (`/aai-toolkit/`), Conversational Design, Kick-Off Discovery, Usability Testing. The title "Agentic Experience Playbook" must stay (HomeResources reads it).
- **AI Stack** (`AIStackPage`, data `src/data/aiStack.ts`): skills, repos, plugins (Claude, ChatGPT), builder tools by stage, AI books, research hubs. **Design Books** (`DesignBooksPage`, `src/data/designBooks.ts`): 13 books in Amit's order.
- **Grow Your AI Acumen** (`growPractice.ts`) is 12 challenges in four connected flows (Frame the problem, Shape the architecture, Design the behaviour, Run it as a system) on one running case, each tagged with a skill. Old `grow.practice.done` keys no longer match.
- **Fix Your Portfolio** is four stages (Know yourself, Shape each project, Prove and present, Check and ship) with a stage stepper and step accordions.
- For Amit: all Design Critique and Career Canvas copy, the rewritten challenges, stage names, AI Stack picks and book blurbs are my wording or selection.

## 4v. Perspectives (9 Dec 2026)

- `/perspectives` now follows the About pattern: hero hook with a photo, then the content. Filters are **topics** (AI and the future of design, Leadership, Community and culture, Craft and practice), not formats; the format (Essay, Article, Story) shows as a tag. Everything is sorted newest first by month (`when` in `PerspectivesPage.tsx`).
- Dates: Medium essays use their Medium dates (found by search: Design Leader Jun 2023, Ever-evolving Oct 2023, Vedic series Nov 2023, Conversational May 2024, Framework May 2024, Trends Aug 2024; Jun 2023, Nov 2023 and Conversational are approximate). The library article is Nov 2026. Stories and the case have no recorded date, so they carry Nov 2026, when they went live here. Amit to confirm. Topic mapping is mine.

## 4w. Home hero motion (9 Dec 2026)

- `components/home/HomeHero.tsx` now has: a strike-through opening ("Form follows function." then "conviction." on first load only), `Axioms.tsx` (the single headline only; Amit rejected the three-axiom cycler on 9 Dec because it dilutes the first line), hover focus pull on the headline, 24fps film grain (`.film-grain`), cursor parallax (photo opposite 10px, text with 5px) with the feather gradient breathing, mic equaliser (`.mic-bars`), magnetic primary button (`Magnetic.tsx`) and a margin note under About Me, plus a scroll nudge. Everything is off or static under reduced motion.
- New tokens `--dur-loop`, `--dur-grain`, `--dur-axiom` (unused now). For Amit: the margin note wording ("16+ yrs · Systems, Teams & Unlearning") is from his brief.

## 4x. Wet-ink headline (10 Dec 2026, REPLACED 11 Dec by the drafting rule below)

- "Form follows conviction." in `Axioms.tsx` carries the SVG filter `#ink-bleed-filter` (blur, fractal-noise displacement, threshold, crisp original on top) on a 10 s loop (ease in, hold, ease out, rest) at spread 1.2: blur up to about 6.4, displacement up to about 38.4, turbulence frequency drifting slowly. The loop starts after the strike-through opening, rests off screen and in hidden tabs, and writes filter attributes directly (no React renders). A click on the word drops ink: +0.45 intensity decaying over 1.8 s and a new turbulence seed. Keyboard users get a visually hidden "Drop ink on the headline" button. Reduced motion: filter stays at 0, a click gives only a faint 0.15 pulse. The reveal mask on that line comes off after the rise so ink is never clipped. `.ink-word` in `index.css` holds the padding room, cursor and filter.

## 4y. SAP marquee logo (10 Dec 2026)

- `public/images/brands/sap-{dark,light}.webp` are rebuilt from Amit's SAP.svg as a monochrome mark: the flag shape in solid grey with the SAP letters knocked out, no outline or frame (dark theme light grey, light theme mid grey). Ratio unchanged at 2.021 in `HomeBrands.tsx`.

## 4z. One pictogram standard for cards (10 Dec 2026)

- Every card pictogram (hub tiles on Resources and Leadership, `StoryCover` on Perspectives and the stories, `ResourceCover` on the Resources sections) now uses the class `pg-motif` (fixed line weight `--pg-stroke` 3px, `--pg-stroke-fine` 1.5px, `vector-effect: non-scaling-stroke`) and `pg-fig` (fixed size `--pg-size`, 18rem, 14rem on phones), so the line and size no longer change with card width. Hub tiles have one fixed thumbnail height. Perspectives thumbnails are 16/10 like the stories.
- Unique pictograms per list: new `StoryCover` motifs `path` (the library article) and `lens` (the design-culture story); new `ResourceCover` motifs `mentor`, `portfolio`, `bridge` (Dual Fluency), `critique`, `canvas`, `scale` (usability). The Resources menu marks follow `SECTION_MARKS`, so no two sections share one. The design system reference lists every motif: add new ones there.

## 4aa. Things that keep me grounded, now photos (10 Dec 2026)

- `components/about/HumanSide.tsx` shows Amit's four photos (`public/images/about/grounded-{music,fitness,art,spirit}.webp`, tabla, run, painting, reading his book) in 4/5 tiles; `pos` per tile keeps the face in frame. The drawn pictograms were removed. The Art tile is titled "Art & Photography"; its text is unchanged and no photography image is shown yet (only the painting one). The painting photo looks generated or heavily retouched: Amit to confirm he is happy for it to represent him.

## 4ab. Agentic case study, elevated (10 Dec 2026)

- **Hero template**: `CaseHero` takes `figure`, `filmLabel` (default "Watch the film") and `showPrototype` (default true); with a `figure` it uses the split layout (`case-hero3--split`, heading left, static mockup right). Fact values are now `text-body` in every case hero. Agentic uses `HeroStage` (three layered prototype screens), the label "Preview the solution" and no prototype button. Headline is singular (`storyTitles.ts`). The label "I drove" is now "My impact" on this page; chapter 2 has no Together / My impact.
- **New components in `components/agentic/v3/`** (`v3.css`, tokens only; frame size tokens `--loop-w`, `--loop-h`): `SupplierNetwork` (customer in the centre, eight suppliers, request and PDF packets), `WeekOrder` (week-by-week order only, no numbers), `FlowLoop` (iframe of the prototype in `?demo=1`, scaled, plays only in view, synced captions, Pause), `HeroStage`, `PatternShots` (still screens from `public/images/case-studies/sap-agentic-proto/`, recaptured from the upgraded prototype).
- **Prototype `public/prototypes/order-confirmations/` has a motion layer** (staggered rises, sliding tab indicators, decision pop, typing dots, scan sweep on the PDF, count-up, exit animations, reduced-motion block) and a **demo mode `?demo=1`**: a scripted ghost-cursor tour of 11 steps that posts `{type:'oc:demo', ev, i, total}` to the parent and listens for `oc:play` / `oc:pause`. `loopSteps` in `sapAgenticV2Story.ts` must mirror those 11 steps. The page loop is the prototype itself, so they cannot drift. Change both together. Originals were not kept in git history beyond the previous commit.
- Chapters are six with question titles; the contract and severity rules sit in accordions (collapsed); the contract and swimlane diagrams carry a title and one-line description; chapter 6 ends with a paragraph (prototype offered to several customers, integrated into customer environments) instead of metrics, and no AXF button.
- For Amit: persona images are placeholders to swap when he sends new ones; all new titles, intros, bridges, captions and the story copy are my wording; the other case pages are not yet moved to the split hero.

## 4ac. Engaze case study restructured (10 Dec 2026)

- **Hero** uses the split layout (`figure` = the iPad image `engaze-11.png`, Watch the film only, `showPrototype={false}`). Fact and subtext say **90% positive feedback in usability testing** (Amit, 10 Dec: not CSAT); `storyTitles.ts` updated.
- **Six chapters in Amit's order** (`EngazeStoryPage.tsx`): 1 the problem (tasks vs modules, HR module tree), 2 discovery (interviews with the photo cropped from `engaze-04` as `engaze-interview.webp`; research: how severe it is (`Chain` plus the three problems), root cause (`Disconnect`), the insight (archetypes); competition benchmarking (`Benchmark`: 45+ and the positioning table)), 3 what could solve it (`Directions`: three options, one chosen; Meet Engaze with `Ecosystem`, three architecture cards and the full architecture behind an accordion; principles), 4 three layers (`illustrations/EngazeLayers.tsx`, plates annotated on the drawing; Experience strategy: persona framework, template download `public/downloads/conversational-assistant-persona-template.md`, types of interaction; Content strategy: persona in practice, `ContentRules`, `Dialogue`; UI strategy: two `AnnotatedShot` anatomies captured from the prototype (`engaze-anatomy-panel.webp`, `engaze-anatomy-workspace.webp`, new `tall` prop), the shipped `Journey` full width, the design language board), 5 how it works in practice (`FlowLoop` playing the prototype, then `KindsLive`: five kinds of question asked live in the companion alone, `?embed=1&solo=1`, in a tall frame `.ez-solo` sized by `--chat-frame-min` / `--chat-frame-max`), 6 impact (90% positive feedback, #1 most loved HR AI product proposal, 45+), closing. Each chapter ends with a "Next" bridge.
- **Prototype**: `?demo=1` plays one working morning on a loop with a ghost cursor (8 steps, posts `engaze:demo`, listens for `engaze:play` / `engaze:pause`); `LOOP` in the page mirrors the steps. `{type:'engaze:ask', go}` resets and asks one question (balance, ctc, feedback, leave, tax). `FlowLoop` now takes `src`, `ns`, `still` props (defaults unchanged for Agentic).
- Removed from the page: the "When the assistant acts" flow image (`engaze-08`), the whole-flow board (`engaze-10`, replaced by the full-width shipped journey), the duplicated archetype image (`engaze-05`), the static moments embed.
- For Amit: chapter titles, intros, bridges, the interview questions line, the severity chain, the three directions and their reasons, the anatomy notes and the loop captions are my wording. The design board still shows "Genie" as the type specimen. No layer image was found in the files, so the three-layer drawing is new.

## 4ad. Dynamic Network Manager rebuilt to Amit's 10 Dec feedback (10 Dec 2026)

- **Hero**: split layout (`HeroStage` now takes `shots`, `w`, `h`; DNM uses three prototype captures from `public/images/case-studies/dnm-proto/`). `CaseHero` has a new `tags` prop that draws category chips (`.case-chip`) in place of the breadcrumb-like kicker; Agentic uses it too. One CTA (Watch the film), no prototype button.
- **Page** (`DNetworxStoryPage.tsx`): chapter 1 is now the problem and the business background (no "what the tool does"); team copy without the 19 count (five of our designers beside the client's four); storyboard visible in the research chapter; every `More` is now a real accordion (native details, `Accordion`), including streams, plan, tasks, comparison, fixes; IA is drawn (wireframe of four areas plus sitemap with connectors, `SpaceMap`); the seven placement options are accordions with a prototype-based image on the left and works / does not on the right (`Options`, images `opt-1..7`); validation chapter names the usability test and has no durations (Part 1 to 3).
- **Use cases are looped prototype videos** (`UseCases` in `dnm/Parts.tsx`, using `FlowLoop` with `ns="nm"`): `public/prototypes/network-manager/app.js` now has a demo engine, `?demo=activate|modify|help`, ghost cursor, posts `{type:'nm:demo'}`, listens for `nm:play` / `nm:pause`. Steps and captions live in `FLOWS` in app.js and are mirrored in `USE_CASES` on the page. Change both together.
- **Before and after**: "after" is a capture of the prototype; "before" is still the drawn sketch because the original screens Amit mentioned were not found in the uploads. The option images are the prototype's portal home with each placement drawn on top (my reconstructions).
- For Amit: all new chapter 1 and 6 copy, option captions and loop captions are my wording; `short/dnm-story.webp` still carries client names in its text and needs a replacement; "four designers across our team and the client's" is written as five plus four (his own second-part line).

## 4ae. Split hero rolled out, DNM images (10 Dec 2026, second batch)

- **Split hero on every case**: Search, Unified Sign-in, Collections and Copilot Experience use `CoverStage` (`components/case/CoverStage.tsx`: the cover composition from `public/images/covers/<id>-1600.webp`, edges melting into the page ground with linear mask fades and a soft glow, `.cvs` in `case-template.css`). Passenger Booking uses `PhoneStage` (three neutral phone screens cropped from the cover into `public/images/hero/airline-p{1,2,3}.webp`, `.phs`). Agentic, Engaze and DNM use their own stages. `heroShots.ts` entries are now unused where a `figure` is passed.
- **DNM**: before images are the top row of Amit's composite (`dnm-proto/before-1..3.webp`, Verizon logos masked with a grey circle and the verizon.com email blocked out); the concepts row is saved as `concept-1..3.webp` (not on the page yet). The storyboard is now Amit's comic (`public/images/short/dnm-story.webp`, 3:4); it still says "RCB Bank" and "Vertex" in its text and panels, and the "before" crops still show sample data names ("TruGreen", "ACME-Fabrication") and "VEC": Amit to confirm they are fine.

- **Names (Amit, 10 Dec):** on the Network Management page Vertex is the main organisation and RCB Bank is its customer (Tim's employer). The comic and prototype use these names; the page copy now says Vertex where it said "the client".

- **Update (Amit, 10 Dec evening):** use ONE name on the Network Management page: Vertex only (RCB Bank removed from page copy; Tim is "technology director at a Vertex customer"). The comic image `short/dnm-story.webp` may still show both names in its panels. Home: `/` (current Home.tsx) stays as is; `/home-v2` not promoted. Airline images and the 61 count are accepted as they are (the 61st is Sign-in).

- **Correction (Amit, 10 Dec, later):** Vertex is the company that built the software (the provider). RCB Bank is one of Vertex's customers, and Tim works at RCB Bank. Page copy says Vertex for the organisation and RCB Bank only for Tim's employer. The earlier "Vertex only" note above was a misreading.

- **Home decision (Amit, 10 Dec):** the current `/` (Home.tsx) is the launch home. `/home-v2` stays parked (noindex) and is planned for next year. Open item 1 in section 7 is closed.

- **Hero facts row (Amit, 11 Dec):** the category chips and the plain kicker above the title are gone from every case hero. `CaseHero` now builds one facts row for all cases: the page's own facts (Role, Worked with, My impact, Scope and the like), then **Tags** (from `work.ts`, same treatment as the other facts). Any fact labelled Timeline is dropped centrally. Engaze, DNM and the older pages keep their own facts (Domain, Usability testing and so on); only Agentic has the Worked with / My impact / Scope set, so the other cases need those facts from Amit if he wants identical labels.

- **Rename and sign-in (Amit, 11 Dec):** the fictional company is now **Trident** (was Tervana) everywhere: prototype, films, tools, copy. Screenshots that showed the old name were patched in place (header brand area only) in `public/images/case-studies/sap-agentic-proto/`, `sap-agentic-lucid/` and `hero/sap-agentic.webp`; the Collections cover was re-rendered from `tools/covers/crafted.html`. If any new screenshot shows a different name, recapture it.
- **Order-confirmations prototype sign-in** is now a borderless form on the left and a full-height rounded picture (`login.webp`, Amit's supplied image) on the right; no persona picker, no sample-data line. The **Guide (coach) was removed** (button, panel, help-menu item); `coach()` is a stub. Switch user stays in the profile menu. `?demo=1` was re-checked (login, worklist, order, version 2) and still runs. The picture shows an Apple logo on the iMac and slightly garbled card text: Amit's call.
- **Trident logo (Amit, 11 Dec):** the mark is his supplied SVG, drawn in white on the prototype primary tile (purple gradient). Same glyph in `order-confirmations/app.js` `MARK`, `src/film/loops/sap.tsx`, `tools/covers/crafted.html`, `tools/lucid/screens.html`; screenshots patched again.
- **Trident logo v2 + sign-in redesign (Amit, 11 Dec):** the supplied files `Trident_Logo.svg` (full, reads "Trident Global") and `Trident_Symbol_Logo.svg` replace the purple tile everywhere: prototype header uses the symbol (`MARK`) with the word "Trident", the sign-in uses the full logo (`LOGO`). Sign-in is a full-bleed editorial split (form left, picture with caption and Read / Compare / Decide steps right, stacks on phones). Screenshots, the Collections cover and film loops were redone with the symbol. Caption wording is mine.
- On phones (under 900px) the sign-in shows only the form: the picture is hidden (Amit, 11 Dec).

- **Sign-in right pane is live HTML (Amit, 11 Dec):** the raster `login.webp` was removed. `flowScene()` in `order-confirmations/app.js` draws the Frame_3 flow (three inputs, Agentic Procurement, three checks, Human's decision) as real text and SVG wires, tilted with CSS 3D (`.fx*` in index.html), pulses along the wires, bars filling, Accept button glow; static under reduced motion; sharp at any size. Caption wording is mine.

- **Network Manager prototype overflow pass (Amit, 11 Dec):** the Circuit Status / Utilization / Order Status legends are now a stacked list (number, label) so long labels never spill; the `.cal` date and card headings do not wrap; `.ovd` shrinks with an ellipsis. Sweep of the three prototypes at 1440, 1024 and 390 found nothing else (order-confirmations keeps its 1180px desktop minimum by design).

- **Resume (Amit, 11 Dec):** `public/downloads/Amit-Kumar-Tiwari-Resume.pdf` is now Amit's own file (AmitT_UXM2026.pdf), unedited. `tools/resume/` (my earlier build, unconfirmed numbers) is no longer the source: do not rebuild the PDF from it.

- **Launch to neo (Amit, 11 Dec 2026):** staging `02eaa4a` released to `main` (`45a5e16`) and live on neo.designsbyamit.com (deployment `dpl_92B54ySt8nvTuesHNDWtQqLawsMg`). www is still the old Framer site. Rollback: `docs/releases.md`. Resume is Amit's own PDF. Still unverified in site copy (About, SEO text): 14 events this year, teams of 6 to 30 designers, 252+ members (his resume says 250+).

## 4ac2. Drafting rule replaces the wet-ink headline (11 Dec 2026, REPLACED the same evening by the sketched headline, 4ac3)

- Line 1 now reads "Function is a commodity, today." (Amit, 11 Dec), with `text-wrap: balance` so it breaks as "Function is a / commodity, today." rather than leaving "today." alone.
- Amit felt the wet-ink filter read as a horror-film effect. `Axioms.tsx` no longer has the SVG filter, the click "drop ink" or its hidden button. After the strike-through opening, a 1px rule draws under "Form follows conviction." (`--dur-draft` 1300ms, `--ease-draft`) with a start tick, a centre mark and an end tick; each word goes from `--draft-rest` (0.78) to full ink as the rule passes under it (`--at` per word). The line then stays locked. A soft light travels along the rule once every `--dur-sweep` (20s), paused off screen; hover brightens the rule and ticks and sends one light along it. No cursor pointer, no click, text selectable. Reduced motion: final state, no light. Styles `.draft-*` in `index.css`.

## 4ac3. Sketched headline (11 Dec 2026, evening)

- Headline is now "Function is now a commodity." / "Form follows conviction." The strike-through opening and the drafting rule are gone.
- Line 2 is `components/home/SketchLine.tsx`: the HTML text stays for layout (transparent), an SVG on top draws it. Glyph metrics (CAP, X-H, BASE, DESC) are measured from the rendered Butler after `document.fonts.ready` and on resize; per-letter positions come from the DOM. Graph-paper grid rows step from the baseline by half the x-height; each guide is labelled by its height above the baseline in x-heights (measured, for example 1.5x, x, 0, -0.6x; Amit, 11 Dec: no CAP or BASE words), only where there is room (hidden on phones); four corner ticks.
- 10.5 s cycle, Amit's brief: 0 to 3.4 s graphite outline per letter left to right (stroke-dashoffset on `<text>`, `#sk-graphite` paper-tooth filter); 3.4 to 6.8 s three scribble passes (hatch, cross-hatch, burnish) clipped to the letters, then a soft-edged fill sweep; 6.8 to 8.2 s diagonal sheen; highlight held on "conviction." until 9.9 s; fades out by 10.5 s and loops. Pauses off screen and in hidden tabs. Click on the line, or the visually hidden "Replay the headline sketch" button, restarts it. Reduced motion: finished, filled line with the grid, no loop.
- New token `--shine-rgb` (white sheen). The `--dur-draft`, `--dur-sweep`, `--ease-draft`, `--draft-rest` tokens and `.draft-*`, `.axiom-slot`, `.ax-l2` styles were removed.
- For Amit: the sheen is white, not warm, to keep the black-and-white rule.

## 4ac4. Essays on the site (13 Dec 2026)

- **`/perspectives/beyond-the-interface`** (`src/pages/articles/BeyondInterfacePage.tsx`): Amit's essay "Beyond the interface: what designers need to work on now", written with his amitseditor skill. Layout follows the leadership story page (Butler title, `text-body-editorial` column, `PullQuote`, practice card, sources).
- **Essay list** is `src/data/essays.ts` (`siteEssays`): Perspectives (first card, kind Essays), SEO routes (`essayRoutes` in `seo/site.ts`) and the breadcrumb (`/perspectives/<slug>` → Perspectives / page h1) read it. A new essay needs an entry there, a page and a route in `App.tsx`.
- **Figures** live in `src/components/illustrations/beyond/` (`figures.ts` SVG markup, `ArticleFigure.tsx`, `beyond.css`): fine-line drawings in the site palette (ink, `--signal-ink` accent, so lime on dark and deep green on light), Lucide icons (ISC, credited in `figures.ts`), lines draw in on view, static under reduced motion. Figures 1 and 6 have a phone version; the others scroll sideways on phones at a legible size.
- New `StoryCover` motif `beyond` (listed on the design system reference).
- For Amit: the essay is in his voice (his review). Two sources were cited from memory, not re-checked online: Mark, Gudith and Klocke (CHI 2008) and Strathern (1997).

## 4ac5. Case study URL slugs (21 Dec 2026)

- Amit: the agentic case must not say "sap" in its address. `src/data/caseSlugs.ts` maps a case id to its URL slug (`sap-agentic` → `agentic`). Always link cases with `casePath(id, rest)`, and read `:id` route params with `caseIdFromSlug()`. Old `/craft/sap-agentic/*` links redirect (`vercel.json` 308 plus `RenamedCase` in `App.tsx`). Asset folders and data ids keep `sap-agentic`.
