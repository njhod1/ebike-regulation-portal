// Weekly source check. Run: npm run check:sources
// For every source in data/facts: fetch the page, then confirm (1) the link works and
// (2) every quote a fact relies on is still on the page. Writes a Markdown report to stdout
// and the GitHub job summary. Exits 1 if anything fails, so a failed scheduled run emails the owner.
// Detection only: a person (or a research session) decides what changed and opens a PR.
// Adapted from njhod1/data-driven-digital-business packages/engine/scripts/check-sources.ts.
import { appendFileSync } from 'node:fs'
import { FACT_KITS } from '../data/facts/index.js'
import { auditFacts, classifyStatus, containsQuote, htmlToText, nearestQuote } from '../lib/facts.js'

const today = new Date().toISOString().slice(0, 10)
const TIMEOUT_MS = 20_000
const CONCURRENCY = 3 // someone else's server: keep it gentle
const rank = { ok: 0, warn: 1, fail: 2 }
const icon = { ok: '✅', warn: '⚠️', fail: '❌' }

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
for (const kit of Object.values(FACT_KITS)) {
  lines.push(`## ${kit.jurisdiction.toUpperCase()}`, '')
  const queue = [...kit.sources]
  const results = []
  await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
    for (let s = queue.shift(); s; s = queue.shift()) {
      const { status, text, pdf } = await fetchText(s.url)
      let level = classifyStatus(status)
      const notes = [`HTTP ${status}`]
      if (level === 'ok' && pdf) {
        // No PDF text extraction without a dependency: the link is checked, the quotes need a manual look.
        level = 'warn'
        notes.push('PDF: link works, quotes not checked automatically')
      } else if (level === 'ok') {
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
      if (rank[level] > rank[worst]) worst = level
      results.push([`${icon[level]} \`${s.id}\` (${s.tier}) ${s.url}`, ...notes.map((n) => `  - ${n}`)])
    }
  }))
  for (const r of results.sort((a, b) => a[0].localeCompare(b[0]))) lines.push(...r)
  const audit = auditFacts(kit, today)
  if (audit.length) lines.push('', '**Freshness warnings**', ...audit.map((a) => `- ${a}`))
  lines.push('')
}
lines.push(`Result: ${icon[worst]} ${worst}. Warnings (blocked, rate-limited, server errors) need a manual check; failures mean a link is dead or the page no longer shows what we quote.`)
const report = lines.join('\n')
console.log(report)
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, report + '\n')
process.exit(worst === 'fail' ? 1 : 0)
