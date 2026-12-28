import dates from '@/data/page-dates.json'

// The day a page's wording last changed (YYYY-MM-DD). Kept up to date by scripts/page-dates.mjs
// during the build; undefined only for a brand new page until that script has run.
export const pageDate = (path) => dates[path]?.date
