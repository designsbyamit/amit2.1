# Releases and rollback

neo.designsbyamit.com is served by the Vercel project `amit-portfolio-production` (team `uxbyamit-8545s-projects`). www.designsbyamit.com is attached to the same project, so it serves the same production deployment as neo (from 11 Dec 2026 evening).

## neo-v1-2026-11-30 (the neo version before the December rebuild)

| Item | Value |
|---|---|
| Git branch | `archive/neo-v1-2026-11-30` (frozen at `d22d583`; never commit to it) |
| Commit | `d22d583` on `main` (content from staging `22c385f`, released 30 Nov) |
| Vercel deployment | `dpl_6KpHVgH8sDGT8j47LwqyAsjBPoFP` |
| Deployment URL | https://amit-portfolio-production-g5cf47p67-uxbyamit-8545s-projects.vercel.app |
| Aliased to | `neo.designsbyamit.com` (served at 10 Dec 2026) |

Vercel deployments are immutable, so the URL above keeps serving exactly this version for as long as the deployment exists. Do not delete it.

### Roll back (instant, no rebuild)

Vercel dashboard: project `amit-portfolio-production` > Deployments > the one above > Promote to Production / Instant Rollback.

Or with the CLI:

```bash
vercel alias set amit-portfolio-production-g5cf47p67-uxbyamit-8545s-projects.vercel.app neo.designsbyamit.com
```

### Rebuild from source (if the deployment is ever gone)

```bash
git checkout archive/neo-v1-2026-11-30
npm install && npm run build
```

## neo-v2-2026-12-11 (the December rebuild, released 11 Dec 2026)

Released on Amit's explicit go-ahead ("Promote staging to neo only", 11 Dec). `main` was given the tree of staging at the commit that carries this note; www stays on the old Framer site. 

| Item | Value |
|---|---|
| Git | `main` at `45a5e16` (tree of staging `02eaa4a`) |
| Vercel deployment | `dpl_92B54ySt8nvTuesHNDWtQqLawsMg` |
| Aliased to | `neo.designsbyamit.com` (11 Dec 2026) |

To go back to the previous neo, use the v1 rollback above.

## v3-2026-12-11 (www goes live, 11 Dec 2026 evening)

Released on Amit's explicit go-ahead ("make that live on www", 11 Dec). Brings the sketched home headline ("Function is now a commodity." / "Form follows conviction.") to production. www.designsbyamit.com and neo.designsbyamit.com both serve it.

| Item | Value |
|---|---|
| Previous production | `dpl_92B54ySt8nvTuesHNDWtQqLawsMg` (main `45a5e16`), archived as branch `archive/neo-v2-2026-12-11` |
| Git | `main` given the tree of staging `e5a1fdd` |

Roll back: Vercel dashboard > `amit-portfolio-production` > Deployments > `dpl_92B54ySt8nvTuesHNDWtQqLawsMg` > Instant Rollback (moves www and neo together).

## v4-2026-12-11 (guide labels in x-heights, 11 Dec 2026, night)

Released on Amit's go-ahead ("push it to www now", 11 Dec). Guide labels on the sketched headline are measured x-heights (1.5x, x, 0, -0.6x); also carries the AI Stack tabs change from the parallel session.

| Item | Value |
|---|---|
| Previous production | `dpl_9eUP68kd21vf19HPkRwXv9Sr8oer` (main `6b814da`), archived as branch `archive/www-v1-2026-12-11` |

Roll back: Instant Rollback to `dpl_9eUP68kd21vf19HPkRwXv9Sr8oer` (www and neo together).

## v5-2026-12-11 (About hero line, 11 Dec 2026, night)

Released on Amit's go-ahead ("use this and publish on www too", 11 Dec). About hero now reads "Design, like life, is nonlinear, beautiful, and consequential."

| Item | Value |
|---|---|
| Previous production | `dpl_CfFagzv7osnkcdxjemqh11qbq6gD` (main `47f1769`), archived as branch `archive/www-v2-2026-12-11` |

Roll back: Instant Rollback to `dpl_CfFagzv7osnkcdxjemqh11qbq6gD` (www and neo together).

## v6-2026-12-12 (hero images, wide hero, Clarity code, 12 Dec 2026)

Released on Amit's go-ahead ("push to www", 12 Dec). New hero images for Agentic, Network Manager and Engaze with the wide split hero (picture about 70%); Microsoft Clarity behind a consent banner (off until `VITE_CLARITY_ID` is set in Vercel); updated Passenger Booking access code.

| Item | Value |
|---|---|
| Previous production | `dpl_Guyp8FiwD7SypPrdWq2khtG3ikwJ` (main `02d0fc2`), archived as branch `archive/www-v5-2026-12-11` |
| Git | `main` `dca08d6` holds the tree of staging `bed12bd` |

Roll back: Instant Rollback to `dpl_Guyp8FiwD7SypPrdWq2khtG3ikwJ` (www and neo together).

## v7-2026-12-13 (Microsoft Clarity live, 13 Dec 2026)

Released on Amit's go-ahead ("release the Clarity change to www", 13 Dec). Clarity project id set in code (`src/lib/clarity.ts`); it loads only after the visitor clicks Yes on the analytics banner.

| Item | Value |
|---|---|
| Previous production | `dpl_FyNLKYs8taPg2DTkcJPz5ErFZs6S` (main `dca08d6`), archived as branch `archive/www-v6-2026-12-12` |
| Git | `main` `d471417` holds the tree of staging `7584354` |

Roll back: Instant Rollback to `dpl_FyNLKYs8taPg2DTkcJPz5ErFZs6S` (www and neo together).

## v8-2026-12-13 (analytics banner wording, 13 Dec 2026)

Released on Amit's go-ahead ("push it to www", 13 Dec). The analytics banner is one question: "Allow cookies for basic analytics to improve performance?"

| Item | Value |
|---|---|
| Previous production | `dpl_9541FZ7sPF6RVgyiEbNVroMRWg6f` (main `d471417`), archived as branch `archive/www-v7-2026-12-13` |
| Git | `main` `5f8087c` holds the tree of staging `de2343e` |

Roll back: Instant Rollback to `dpl_9541FZ7sPF6RVgyiEbNVroMRWg6f` (www and neo together).

## Convention

Before each promotion to neo: archive what neo serves now as a branch (`archive/neo-vN-YYYY-MM-DD`; tags cannot be pushed from the Claude Code workspace) and note its deployment id here, add a row here, then promote. Promotion only on Amit's explicit go-ahead.

## v9-2026-12-13 (essay "Beyond the interface" in Perspectives, 13 Dec 2026)

Released on Amit's go-ahead ("push it to www", 13 Dec). Adds the essay at `/perspectives/beyond-the-interface`, its card at the top of Perspectives, its breadcrumb and SEO entry.

| Item | Value |
|---|---|
| Previous production | `dpl_4j8g2egWXQKrJJ6sjWPCKtvJgzLD` (main `5f8087c`), archived as branch `archive/www-v8-2026-12-13` |

Roll back: Instant Rollback to `dpl_4j8g2egWXQKrJJ6sjWPCKtvJgzLD` (www and neo together).

## v10-2026-12-15 (AXF session deck and kit examples, 15 Dec 2026)

Session deck at `/axf/deck/` rebuilt from the supplied code in the site's colours and fonts; kit button opens it (Figma Sites link removed); three new fictional example challenge cards on the kit.

| Item | Value |
|---|---|
| Release commit | `d7ea75b` on main (staging `febdbad`) |
| Production deployment | `dpl_54nRoZEZLkbLn55MgX99pzA1zRf8` |
| Previous production | `dpl_4j8g2egWXQKrJJ6sjWPCKtvJgzLD` (main `d8dbb33`), archived as branch `archive/www-v9-2026-12-14` |

Roll back: Instant Rollback to `dpl_4j8g2egWXQKrJJ6sjWPCKtvJgzLD` (www and neo together).

## v11-2026-12-21 (agentic case study URL, link fix, 21 Dec 2026 IST)

Released on Amit's ask ("change the url of https://www.designsbyamit.com/craft/sap-agentic/details ... it shouldnt say sap-agentic, just say agentic"). The case study now lives at `/craft/agentic/details` (films at `/craft/agentic/film*`). The internal id stays `sap-agentic`; `src/data/caseSlugs.ts` maps ids to URL slugs and every link uses `casePath()`. Old `/craft/sap-agentic/*` addresses redirect permanently (`vercel.json`, plus a client-side redirect). Also fixed the AXF skills pack download link (it missed the `/axf` base path).

| Item | Value |
|---|---|
| Previous production | `dpl_CFU4Egz4uv9B9cUnNR7eaJypAeuf` (main `c687f9a`), archived as branch `archive/www-v10-2026-12-21` |

Roll back: Instant Rollback to `dpl_CFU4Egz4uv9B9cUnNR7eaJypAeuf` (www and neo together).

## v12-2026-12-21 (staging design changes, 21 Dec 2026 IST)

Released on Amit's go-ahead ("Release them", 21 Dec). Brings the 8 staging changes from the Amit 2.1 "Website updates 2.4" chat to www: shorter home photo on phones, Appearance at the bottom of the phone menu, headline grid spotlight (lighter), calmer page transitions, AXF deck styling. Keeps the AAI toolkit Part 04 checklist (taken from main into staging).

| Item | Value |
|---|---|
| Previous production | `dpl_6gMwYCVwDJ2s81Ld7TeTqDAPEWfa` (main `f437a9f`), archived as branch `archive/www-v11-2026-12-21` |

Roll back: Instant Rollback to `dpl_6gMwYCVwDJ2s81Ld7TeTqDAPEWfa` (www and neo together).

## Beta (2 Jan 2027)

`beta.designsbyamit.com` is attached to `amit-portfolio-production` on git branch `beta` (created from `main` at v12). It is the experimental space: `vercel.json` sends `X-Robots-Tag: noindex, nofollow` and serves `robots-beta.txt` (Disallow all) for that host only. neo.designsbyamit.com redirects to beta. Experiments live on `beta`; promote to `main` only on Amit's explicit go-ahead.
