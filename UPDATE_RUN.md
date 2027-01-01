# Update Run: e-bikelaws.au

How to run a content update for this site in one pass. To start a run, tell Claude Code (local, with a real browser): **"Run the update per UPDATE_RUN.md."** It should work to completion and stop only at the stop conditions below.

Read `RESEARCH_RULES.md` first (sources, verification, agents). This file is the project-specific brief.

## Scope
The site answers four questions: is the bike I'm buying my child legal; what laws have changed; what makes a bike legal or illegal; what happens if my child has an accident on an illegal bike. Only laws, enforcement, official statistics and official statements that serve those questions. No new sections, pages or explainers. Keep notices short and plain. Skip single incidents with no policy angle, minors' cases and individuals' pending charges.

The real hazard behind the site is bikes sold as 250W that can be unlocked or modified. Keep headline messages simple (250W + EN 15194 is the standard; unlocked or modified is illegal; since 24 Dec 2025 imports must meet EN 15194) and put transitional detail, such as NSW's tolerated 500W class until 28 Feb 2029, in body text only. Don't publish a legal claim without a source.

## Setup
`git checkout main && git pull`, `npm install`. Use the real browser for sites that block fetches. A cloud sandbox cannot open official sites, so don't run this there.

## Method
1. About five parallel subagents: NSW, VIC, QLD, WA, SA/TAS/ACT/NT. Brief each with scope, the date window (since the last run), what is already on the site (read `data/states/*.js`), the source rules and the output format (exact date, one-paragraph summary, source URL, keyDates vs notices).
2. Agents report; you check. Re-open key sources yourself. An agent result under a couple of minutes, or one that never opened a primary source, is not a result.
3. Edit `data/states/*.js` (keyDates for laws in force, notices for enforcement/statements, each with a source URL you opened, newest first).
4. `npm run build`. If anything changes the national picture, check `National Flyer Source.txt` and rebuild the PDF (xelatex twice, render to PNG, confirm exactly 1 page).
5. Bump `LAST_REVIEWED` in `lib/site.js` to the run date. It drives the "last reviewed" line and the year in page titles. The sitemap dates are separate: `npm run build` updates `data/page-dates.json` for each page whose wording changed, so commit that file with your changes and never edit it by hand.
6. New branch, PR to main (see CLAUDE.md for the git rules). Put what you opened per item in the PR description. Don't merge unless the owner says so.

## Sourced facts (fact kit)
Every state's key laws live in `data/facts/<state>.js` with a quote, a read date and a legal status (see `FACT_KIT.md`). In each run:
1. Read the latest "Check sources" run on GitHub Actions (weekly, Monday 8 AM Sydney). Do the "Manual source check" below for its 👀 list. For each missing quote or dead link, open the page, find what changed, and update the fact, the quote and `accessed_on`. If the law itself changed, also update `data/states/<state>.js` so the page text matches.
2. **Legislation pass (until done, then every few months).** Enacted facts cite the Act or Road Rules with `accessed_on: null` and no quote, because cloud sessions can't read the registers. In the real browser, open each state's current legislation (the URL in its facts file; use the "current version" or whole-text view), find the rule behind each enacted fact, and add a short verbatim quote (under about 120 characters) and today's date as `accessed_on`. Fix the URL if it isn't the current version. If the Act disagrees with the government page, the Act wins: correct the fact and the page text, and say so in the PR.
3. When you add or change a law on the site, add or update its fact in the same PR. `npm run build` refuses a fact with no quoted source.
4. The PR's own "Check sources" run is the independent check that every quote is on its page. Fix any miss before asking to merge.

## Manual source check (whenever the PC session is connected, at most once every 3 days)
Some sources block automated checks, so the weekly "Check sources" run lists them under **👀 Needs a manual look** instead of failing. They are listed in `data/facts/bot-blocked.js` (NSW and ACT legislation registers, Transport Canberra, the Federal Register, Transport Victoria, Transport Tasmania, nt.gov.au, SA Police), plus every PDF source. When a session is running on Nigel's PC (Remote Control, folder `E:\Projects\ebike-regulation-portal`), and the last manual check was 3 or more days ago:
1. Open the latest "Check sources" run on GitHub Actions and take its "Needs a manual look" list. If no run is newer than the last manual check, use the list from `data/facts/bot-blocked.js` and the PDF sources in `data/facts/*.js`.
2. Open each URL in Nigel's Chrome (not a headless browser: the NSW register blocks those). For `legislation.act.gov.au`, turn the Sydney VPN on if the page doesn't load; turn it off again for the Federal Register (`www.legislation.gov.au`), which blocks VPNs.
3. For each source, confirm every quote that cites it (search `data/facts/*.js` for the source id) is still on the page, word for word.
4. All quotes still there: set that source's `accessed_on` to today. A quote gone or changed: find what changed, update the quote, the fact and `accessed_on`, and if the law itself changed, `data/states/<state>.js` too. Don't guess: if the page can't be opened at all, leave `accessed_on` as it is and note it.
5. One PR for the whole check (`npm run build` first). Title "Manual source check, <date>". Say in the body what you opened and what changed. Don't merge unless Nigel says "merge".
6. If a host on the list loaded fine in the weekly run for a month, remove it from `data/facts/bot-blocked.js`. If a new site blocks the weekly run twice, add it.

## Guide pages
The five guide pages (`/is-my-ebike-legal`, `/ebike-age-limits`, `/illegal-ebike-penalties`, `/report-illegal-ebike`, `/ebike-law-changes`) are generated from `data/states/*.js` (stats, minimumAge, footpathRule, penalties, seizure, reporting, keyDates), so updating the state data updates them. The only fixed prose is on `/is-my-ebike-legal` (the four checks) and `/ebike-age-limits` (the parent-risk box); re-check those if the national rules change. The checker (`components/guides/LegalityChecker.jsx`, on `/is-my-ebike-legal`) hard-codes the national criteria (25 km/h, 6 km/h throttle, modified bikes) and reads each state's power limit from the `Max Power` stat; re-check it if those change. The printable poster (`Poster Source.html` to `public/ebike_poster.pdf` and its preview PNG) and the messages on `/share` repeat the national rules too; if the national rules change, update both. They deliberately carry no dates. The "Modified e-bikes are not legal" box appears on the home page (national wording in `app/page.jsx`) and on every state page (`modifiedWarning` in `data/states/<state>.js`, backed by the `<state>.modified_illegal` fact); re-check both when a power, speed or seizure rule changes. The same goes for the electric dirt bike wording (`electricDirtBikes` in `data/states/<state>.js`, backed by the `<state>.electric_dirt_bikes` fact, plus the fixed intro on `/report-illegal-ebike`).

## Standing checklist
- Verify every "in force" legal threshold against the current version of the legislation, not news. (We once published NSW's 250W limit as in force from 1 Mar 2026; the Road Rules still allow 500W until 28 Feb 2029.)
- Open leads: NSW minimum-age decision; SA e-scooter/PMD review findings; Victorian petition #758 and Energy Safe Victoria battery decision; WA Ride Safe legislation and City of Perth e-scooter hire; QLD assurance scheme (verifier list, rural permit details due late January 2027, label required from 1 Mar 2027); NT (no reform found to mid-Nov 2026); ACCC national e-bike standard (backed by ministers 8 Dec 2026; recommendations due early 2027).
- Dependencies: `npm audit` and `npm outdated` each run. Stay on the latest stable Next.js; apply security fixes the same day. Run `npm run build` and `npm run lint` after any bump.
- Sourced facts: the build prints freshness warnings (old reads, unopened legislation, review dates passed). Clear what you can.
- Run roughly monthly. In between, check Search Console for the queries people use.

## Stop conditions
Stop and report only if: a source can't be verified, sources conflict, or something is out of scope. Otherwise finish the run.

## Final report (five lines, pasteable)
What changed; what you verified (and what you opened); anything unresolved; PR number; whether the flyer is still 1 page.

## Lessons from the first runs
- Cloud sessions can't open most official sites; local sessions with a real browser can. Do runs locally.
- One brief to completion beats repeated "report, wait, approve" rounds. Reserve "report first" for uncertain legal claims.
- Secondary summaries (including national health reports) can be wrong; the primary page wins.
- "Announced" is not "in force". Check commencement.
- Don't publish process commentary in site text; caveats belong in the PR description.
- Keep the parental-liability wording simple and hedged ("can", "may"); it is general information, not legal advice.
