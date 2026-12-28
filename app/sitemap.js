import { ALL_STATES } from '@/data/index.js'
import { SITE_URL as BASE_URL } from '@/lib/site'
import { GUIDES } from '@/lib/guides'
import { pageDate } from '@/lib/page-dates'

const entry = (path, changeFrequency, priority) => ({
  url: path === '/' ? BASE_URL : `${BASE_URL}${path}`,
  lastModified: pageDate(path),
  changeFrequency,
  priority,
})

export default function sitemap() {
  return [
    entry('/', 'monthly', 1.0),
    ...ALL_STATES.map((s) => entry(s.seo.canonicalPath, 'monthly', 0.9)),
    ...GUIDES.map((g) => entry(g.path, 'monthly', 0.8)),
    entry('/about', 'yearly', 0.5),
    entry('/privacy', 'yearly', 0.3),
  ]
}
