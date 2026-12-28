// Runs as the last part of `npm run build`. Keeps data/page-dates.json (the sitemap's lastmod
// and the structured-data dateModified) in step with what each page actually says.
//
// It fingerprints the wording of every built page. If a page's wording differs from the
// recorded fingerprint, its date becomes today (Sydney) and the site is built once more so the
// new date is in the output. Commit data/page-dates.json with the change that caused it. If that
// is forgotten, the deploy build still does the same thing, so the date can't go stale.
//
// Styling, navigation, links to the other guides, the "last reviewed" and "checked" dates and the contact address are
// ignored: Google asks for lastmod to change only when the page meaningfully changes.
import { createHash } from 'node:crypto'
import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const MANIFEST = 'data/page-dates.json'
const BUILD_DIR = '.next/server/app'

export function pageText(html) {
  const pick = (re) => html.match(re)?.[1] ?? ''
  const main = pick(/<main[^>]*>([\s\S]*)<\/main>/)
  if (!main) throw new Error('no <main> element in the built page')
  return [pick(/<title>([\s\S]*?)<\/title>/), pick(/<meta name="description" content="([^"]*)"/), main]
    .join(' ')
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<section[^>]*aria-labelledby="more-guides"[\s\S]*?<\/section>/g, ' ')
    .replace(/Information last reviewed [^<]*<\/p>(<ul[\s\S]*?<\/ul>)?/g, ' ') // date, then the footer's guide links
    .replace(/<[^>]+>/g, ' ')
    .replace(/Read \d+ \w+ \d{4}/g, '')
    .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export const fingerprint = (html) => createHash('sha256').update(pageText(html)).digest('hex').slice(0, 16)

function sitemapPaths() {
  const xml = readFileSync(`${BUILD_DIR}/sitemap.xml.body`, 'utf8')
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
}

function update() {
  const old = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : {}
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Australia/Sydney' })
  const next = {}
  const changed = []
  for (const path of sitemapPaths()) {
    const hash = fingerprint(readFileSync(`${BUILD_DIR}${path === '/' ? '/index' : path}.html`, 'utf8'))
    if (old[path]?.hash === hash) next[path] = old[path]
    else { next[path] = { date: today, hash }; changed.push(path) }
  }
  const json = JSON.stringify(next, null, 2) + '\n'
  if (json === JSON.stringify(old, null, 2) + '\n') return false
  writeFileSync(MANIFEST, json)
  console.log(`Page dates: ${changed.length ? `${changed.join(', ')} changed, dated ${today}` : 'removed old pages'}. Commit ${MANIFEST}.`)
  return true
}

if (process.argv[1]?.endsWith('page-dates.mjs')) {
  if (update()) {
    const { status } = spawnSync('npx', ['next', 'build'], { stdio: 'inherit', shell: process.platform === 'win32' })
    process.exit(status ?? 1)
  }
  console.log('Page dates: up to date.')
}
