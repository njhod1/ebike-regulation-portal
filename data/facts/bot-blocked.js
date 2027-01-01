// Sites known to refuse automated fetches (firewalls, Cloudflare challenges, geo-blocks).
// The weekly source check (scripts/check-sources.mjs) reports a source on one of these hosts as
// "needs a manual look" instead of a warning when the fetch is blocked, and never fails the run for it.
// A dead link (404/410) or a missing quote on a page that did load still fails as normal.
// The manual recheck happens on Nigel's PC in Chrome: see "Manual source check" in UPDATE_RUN.md.
// Add a host here once it has blocked the weekly check twice; remove it once it loads cleanly for a month.

export const BOT_BLOCKED_HOSTS = [
  {
    host: 'legislation.nsw.gov.au',
    blocks: 'Cloudflare challenge (HTTP 403); also blocks automated browsers',
    open_with: 'Chrome',
  },
  {
    host: 'legislation.act.gov.au',
    blocks: 'Firewall (HTTP 999); blocks non-Australian IP addresses',
    open_with: 'Chrome, with the Sydney VPN on if you are not on an Australian connection',
  },
  {
    host: 'www.transport.act.gov.au',
    blocks: 'HTTP 403 to automated fetches',
    open_with: 'Chrome',
  },
  {
    host: 'www.legislation.gov.au',
    blocks: 'Federal Register: loads for the weekly check now, but blocks VPN connections',
    open_with: 'Chrome, with the VPN off',
  },
  {
    host: 'transport.vic.gov.au',
    blocks: 'HTTP 403 to automated fetches',
    open_with: 'Chrome',
  },
  {
    host: 'www.transport.tas.gov.au',
    blocks: 'HTTP 403 to automated fetches',
    open_with: 'Chrome',
  },
  {
    host: 'nt.gov.au',
    blocks: 'HTTP 403 to automated fetches',
    open_with: 'Chrome',
  },
  {
    host: 'www.police.sa.gov.au',
    blocks: 'HTTP 403 to automated fetches; old releases are archived and then return 404',
    open_with: 'Chrome',
  },
]

/** The list entry for a URL's host, or undefined. */
export function botBlockedEntry(url) {
  const host = new URL(url).hostname
  return BOT_BLOCKED_HOSTS.find((h) => h.host === host)
}
