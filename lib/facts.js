// Fact kit: every law on the site carries a dated source, a short verbatim quote and a legal status.
// Copied (adapted to plain JS, no dependencies) from the shared fact kit in
// njhod1/data-driven-digital-business (packages/engine/src/rules.ts and sources.ts, decision 0007).
// Pure functions only, so the build-time validator and the weekly source check share them.

// Stored status: where the law is in its life. "effective" and "scheduled" are never stored;
// they are worked out from the dates (see displayStatus).
export const LEGAL_STATUSES = ['reported', 'proposed', 'announced', 'enacted', 'withdrawn']
export const TIERS = ['primary', 'official', 'secondary']

const ISO = /^\d{4}-\d{2}-\d{2}$/

/** Structural checks, run before every build. Returns a list of problems; empty means valid. */
export function validateFacts(kit) {
  const errs = []
  const where = kit?.jurisdiction ?? '?'
  const byId = new Map((kit.sources ?? []).map((s) => [s.id, s]))
  for (const s of kit.sources ?? []) {
    if (!/^https:\/\//.test(s.url)) errs.push(`${where} ${s.id}: url must be https`)
    if (!TIERS.includes(s.tier)) errs.push(`${where} ${s.id}: tier must be one of ${TIERS.join(', ')}`)
    if (s.accessed_on != null && !ISO.test(s.accessed_on)) errs.push(`${where} ${s.id}: accessed_on must be YYYY-MM-DD or null`)
    if (s.published_on != null && !ISO.test(s.published_on)) errs.push(`${where} ${s.id}: published_on must be YYYY-MM-DD`)
  }
  const ids = new Set()
  for (const f of kit.facts ?? []) {
    const at = `${where} ${f.id}`
    if (ids.has(f.id)) errs.push(`${at}: duplicate id`)
    ids.add(f.id)
    if (!f.label || f.value == null) errs.push(`${at}: needs label and value`)
    if (!LEGAL_STATUSES.includes(f.legal_status)) errs.push(`${at}: legal_status must be one of ${LEGAL_STATUSES.join(', ')}`)
    if (f.effective_from != null && !ISO.test(f.effective_from)) errs.push(`${at}: bad effective_from`)
    if (f.effective_to != null && !ISO.test(f.effective_to)) errs.push(`${at}: bad effective_to`)
    if (f.effective_from && f.effective_to && f.effective_to <= f.effective_from) errs.push(`${at}: effective_to before effective_from`)
    if (!f.sources?.length) errs.push(`${at}: no sources`)
    for (const c of f.sources ?? []) {
      const s = byId.get(c.id)
      if (!s) errs.push(`${at}: unknown source ${c.id}`)
      else if (c.quote && !s.accessed_on) errs.push(`${at}: quote from ${c.id}, but that source has no accessed_on`)
    }
    if (!(f.sources ?? []).some((c) => c.quote && byId.get(c.id)?.accessed_on))
      errs.push(`${at}: needs at least one source with a verbatim quote`)
    if (f.legal_status === 'enacted' && !(f.sources ?? []).some((c) => byId.get(c.id)?.tier === 'primary'))
      errs.push(`${at}: enacted fact needs a primary source (the legislation)`)
  }
  return errs
}

/** Freshness warnings (not errors): old reads, unopened legislation, passed review dates, thin evidence. */
export function auditFacts(kit, today, maxAgeDays = 180) {
  const out = []
  const where = kit.jurisdiction
  const ageDays = (d) => (Date.parse(today) - Date.parse(d)) / 86_400_000
  if (kit.review?.review_by && kit.review.review_by < today)
    out.push(`${where}: review_by ${kit.review.review_by} has passed; re-check these facts`)
  for (const s of kit.sources) {
    if (!s.accessed_on) out.push(`${s.id}: not opened yet; open it and copy a quote (legislation sites need a local session)`)
    else if (s.tier !== 'secondary' && ageDays(s.accessed_on) > maxAgeDays) out.push(`${s.id}: read ${s.accessed_on}, more than ${maxAgeDays} days ago; re-check`)
  }
  for (const f of kit.facts) {
    if (f.legal_status === 'reported' && f.sources.length < 2) out.push(`${f.id}: reported fact has one source; two are needed before relying on it`)
    if (f.legal_status === 'enacted' && !f.sources.some((c) => c.quote && kit.sources.find((s) => s.id === c.id)?.tier === 'primary'))
      out.push(`${f.id}: no quote from the legislation yet`)
    if (f.effective_from && f.effective_from > today && ageDays(f.effective_from) > -7)
      out.push(`${f.id}: takes effect ${f.effective_from}, within 7 days; re-check and rebuild`)
  }
  return out
}

/** What a reader sees: effective / scheduled / expired for enacted laws, otherwise the stored status. */
export function displayStatus(f, today) {
  if (f.legal_status !== 'enacted') return f.legal_status
  if (f.effective_to && f.effective_to <= today) return 'expired'
  if (f.effective_from && f.effective_from > today) return 'scheduled'
  return 'effective'
}

// ---- Source checker helpers (no network; the runner is scripts/check-sources.mjs) ----

/** Broken links fail; blocks, rate limits and server errors only warn (gov sites often refuse automated fetches). */
export function classifyStatus(status) {
  if (status === 'timeout' || status === 'network') return 'warn'
  if (status >= 200 && status < 400) return 'ok'
  if (status === 404 || status === 410) return 'fail'
  return 'warn'
}

/** Rough HTML to text: drops scripts, styles and tags, decodes common entities, collapses whitespace. */
export function htmlToText(html) {
  return html
    .replace(/<(script|style|noscript)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;|&#34;/g, '"')
    .replace(/&#39;|&rsquo;|&lsquo;|&#8217;|&#8216;/g, "'")
    .replace(/&ndash;|&#8211;/g, '–')
    .replace(/&mdash;/g, '—')
    // Any other numeric entity (legislation registers write em dashes as &#8212;, bullets as &#8226;).
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/\s+/g, ' ')
    .trim()
}

const normQuote = (s) => s.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—‑]/g, '-').replace(/\s+/g, ' ').replace(/ ([.,;:!?])/g, '$1').toLowerCase().trim()

/** Quote check ignores case, whitespace (including a gap before punctuation left by a closing tag), curly quotes and dash style. */
export function containsQuote(text, quote) {
  return normQuote(text).includes(normQuote(quote))
}

/** When a quote is missing: the longest opening part of it that is on the page, with what follows, to show what changed. */
export function nearestQuote(text, quote, width = 120) {
  const t = normQuote(text)
  const words = normQuote(quote).split(' ')
  for (let n = words.length - 1; n >= 3; n--) {
    const i = t.indexOf(words.slice(0, n).join(' '))
    if (i >= 0) return t.slice(i, i + width)
  }
  return null
}

export function fmtDate(iso) {
  if (!iso) return ''
  return new Date(iso + 'T00:00:00Z').toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
}

// Standard disclosure shown with every set of sourced facts. Adapted from the fact kit's STANDARD_PAGE
// (packages/engine/src/disclosures.ts). Pages insert it as is; they may not edit it.
export const FACT_DISCLOSURE =
  'General information only, not legal advice. Each fact shows its source, the date we read it and its legal status. Laws and penalties change, and how they apply depends on your circumstances. Check the source and seek professional advice before acting.'
