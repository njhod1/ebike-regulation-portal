// Weekly source check. Run: npm run check:sources
// For every source in data/facts: fetch the page, then confirm (1) the link works and
// (2) every quote a fact relies on is still on the page. Writes a Markdown report to stdout
// and the GitHub job summary. Exits 1 if anything fails, so a failed scheduled run emails the owner.
// Sources on hosts in data/facts/bot-blocked.js that refuse the fetch, and PDFs (no text extraction),
// are reported as "needs a manual look" and never fail the run: they are rechecked by hand on the owner's
// PC (UPDATE_RUN.md, "Manual source check").
// Detection only: a person (or a research session) decides what changed and opens a PR.
// Adapted from njhod1/data-driven-digital-business packages/engine/scripts/check-sources.ts.
import { appendFileSync } from 'node:fs'
import { FACT_KITS } from '../data/facts/index.js'
import { botBlockedEntry } from '../data/facts/bot-blocked.js'
import { auditFacts, classifyStatus, containsQuote, htmlToText, nearestQuote } from '../lib/facts.js'

const today = new Date().toISOString().slice(0, 10)
const TIMEOUT_MS = 20_000
const CONCURRENCY = 3 // someone else's server: keep it gentle
const rank = { ok: 0, manual: 0, warn: 1, fail: 2 } // manual never raises the run's result
const icon = { ok: '✅', manual: '👀', warn: '⚠️', fail: '❌' }

async function fetchText(url) {
  try {
    const res = await fetch(url, {
      redirect: 'follow',
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { 'user-agent': 'Mozilla/5.0 (compatible; source-link-check)', accept: 'text/html,application/xhtml+xml' },
    })
    const pdf = /pdf/i.test(res.headers.get('content-type') ?? '') || /\.pdf$/i.test(url)
    if (pdf) return { status: res.status, text: '', pdf: true }
    return { status: res.status, text: res.ok ? htmlToText(await res.text()) : '' }
  } catch (e) {
    return { status: e.name === 'TimeoutError' ? 'timeout' : 'network', text: '' }
  }
}

const lines = [`# Source check, ${today}`, '']
let worst = 'ok'
const manual = new Map() // source id -> line for the "needs a manual look" list (sources repeat across states)
const loadedAnyway = new Set() // hosts listed as bot-blocked that loaded fine this week
const stillBlocked = new Set()
for (const kit of Object.values(FACT_KITS)) {
  lines.push(`## ${kit.jurisdiction.toUpperCase()}`, '')
  const queue = [...kit.sources]
  const results = []
  await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
    for (let s = queue.shift(); s; s = queue.shift()) {
      const { status, text, pdf } = await fetchText(s.url)
      let level = classifyStatus(status)
      const notes = [`HTTP ${status}`]
      const blocked = botBlockedEntry(s.url)
      if (level === 'warn' && blocked) {
        level = 'manual'
        stillBlocked.add(blocked.host)
        notes.push(`known bot-blocked site (${blocked.blocks}); open in ${blocked.open_with}`)
      } else if (level === 'warn') {
        notes.push('not on the bot-blocked list: if this repeats, add the host to data/facts/bot-blocked.js')
      } else if (level === 'ok' && pdf) {
        // No PDF text extraction without a dependency: the link is checked, the quotes need a manual look.
        level = 'manual'
        notes.push('PDF: link works, quotes not checked automatically')
      } else if (level === 'ok') {
        if (blocked) loadedAnyway.add(blocked.host)
        for (const f of kit.facts) for (const c of f.sources) {
          if (c.id !== s.id || !c.quote) continue
          const found = containsQuote(text, c.quote)
          notes.push(`${f.id}: ${found ? 'quote found' : `QUOTE MISSING "${c.quote}"`}`)
          if (!found) {
            level = 'fail'
            const near = nearestQuote(text, c.quote)
            notes.push(near ? `  page now has: "${near}…"` : '  no part of the quote is on the page')
          }
        }
      }
      if (level === 'manual' && !manual.has(s.id)) {
        const why = pdf ? 'PDF, check the quotes' : typeof status === 'number' ? `HTTP ${status}` : status
        manual.set(s.id, `- [ ] \`${s.id}\` ${s.url} (${why}; last opened by hand ${s.accessed_on ?? 'never'})`)
      }
      if (rank[level] > rank[worst]) worst = level
      results.push([`${icon[level]} \`${s.id}\` (${s.tier}) ${s.url}`, ...notes.map((n) => `  - ${n}`)])
    }
  }))
  for (const r of results.sort((a, b) => a[0].localeCompare(b[0]))) lines.push(...r)
  const audit = auditFacts(kit, today)
  if (audit.length) lines.push('', '**Freshness warnings**', ...audit.map((a) => `- ${a}`))
  lines.push('')
}
if (manual.size) {
  lines.push(`## 👀 Needs a manual look (${manual.size})`, '',
    'These sites block automated checks (or are PDFs). They do not fail the run. Recheck them in Chrome on the PC (UPDATE_RUN.md, "Manual source check").', '',
    ...[...manual.values()].sort(), '')
}
const listedHosts = [...loadedAnyway].filter((h) => !stillBlocked.has(h))
if (listedHosts.length) lines.push(`Listed as bot-blocked but loaded fine this week: ${listedHosts.join(', ')}. Remove from data/facts/bot-blocked.js if this lasts a month.`, '')
lines.push(`Result: ${icon[worst]} ${worst}. 👀 = known bot-blocked site or PDF, rechecked by hand on the PC, never fails the run. ⚠️ = an unexpected block or server error on a site not on the list. ❌ = a link is dead or the page no longer shows what we quote.`)
const report = lines.join('\n')
console.log(report)
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, report + '\n')
process.exit(worst === 'fail' ? 1 : 0)
