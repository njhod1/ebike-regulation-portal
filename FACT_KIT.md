# Fact kit: dated, quoted sources for every law

Copied from the shared fact kit in `njhod1/data-driven-digital-business` (decision 0007), adapted to this
site's plain JavaScript with no new dependencies.

## What each fact carries

Facts live in `data/facts/<state>.js`, one file per state. A state's data file imports its facts as the `facts` field; `data/facts/index.js` collects them for the scripts.

- `label` and `value`: what the page says, in plain words.
- `legal_status`: `reported`, `proposed`, `announced`, `enacted` or `withdrawn`. "In force" (effective),
  "starts later" (scheduled) and "no longer applies" (expired) are worked out from `effective_from` and
  `effective_to` at build time, never stored.
- `sources`: one or more citations `{ id, quote }`. The `quote` is a short verbatim extract copied from the
  page when it was read. Each source records `publisher`, `title`, `tier` (primary = legislation, official =
  government pages and releases, secondary = news and peak bodies), `published_on` and `accessed_on`.

## Rules (checked before every build by `npm run check:facts`, which runs as `prebuild`)

- Every fact needs at least one source with a quote, and that source must have an `accessed_on` date.
- An `enacted` fact must cite the legislation (a `primary` source).
- Never write a quote you have not copied from the page. If a page cannot be opened, leave `accessed_on: null`
  and no quote; the audit lists it as a warning until someone opens it.
- `reported` facts need two sources before the site relies on them.

## Weekly source check

`.github/workflows/check-sources.yml` runs every Monday 8 AM Sydney (and on PRs that touch facts). It fetches
each source and confirms the link works and every quote is still on the page. A dead link or a missing quote
fails the run, which emails the owner. Sites known to block automated checks (listed in `data/facts/bot-blocked.js`)
and PDFs (whose text is not extracted) are listed under "Needs a manual look" and never fail the run; they are
rechecked by hand (UPDATE_RUN.md, "Manual source check"). A block or server error on any other site warns. Detection only: a person
decides what changed and fixes it in a PR. Run it by hand with `npm run check:sources`.

## Pages

`components/page-sections/FactSources.jsx` shows each fact with its status, quote, source link and the date
it was read, under the standard disclosure (`FACT_DISCLOSURE` in `lib/facts.js`): information only, not legal
advice, seek professional advice before acting.

## Rollout

1. Pilot: NSW, seven facts (power limit, EN 15194 date, announced 250 W cap, seizure powers, adult footpath
   rule and fine, helmet fine).
2. Legislation pass (local session, since cloud sessions cannot open legislation.nsw.gov.au): open the Road
   Rules and Road Transport Act, add quotes and commencement dates, confirm the 21 Aug 2026 seizure start.
3. Convert the other seven states, one PR per state or pair, using the same steps.
4. Then drive the stat boxes, penalties and key dates from the facts files so each number is stated once.
