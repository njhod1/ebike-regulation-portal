import Link from 'next/link'
import { ALL_STATES } from '@/data/index.js'
import { SITE_URL, REVIEW_YEAR } from '@/lib/site'
import { GUIDES } from '@/lib/guides'
import SupportLink from '@/components/SupportLink'
import ModifiedWarning from '@/components/page-sections/ModifiedWarning'

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'AU E-Bike Laws',
  url: SITE_URL,
  description: 'Is your e-bike legal or illegal? E-bike (ebike) rules for every Australian state and territory.',
  inLanguage: 'en-AU',
}

// National wording only. Each state page carries its own limits, penalties and source.
const nationalModifiedWarning = {
  title: 'Modified e-bikes are not legal in any state',
  text: [
    'Many e-bikes sold as 250W can be unlocked. An e-bike that has been unlocked, derestricted or fitted with a kit that takes it past the legal limits cannot be ridden as a bicycle on public roads or paths anywhere in Australia.',
    'The national vehicle standard limits a pedal-assist e-bike to 250 W continuous power, with a motor that cuts out at 25 km/h. NSW also tolerates motors up to 500 W until the end of 28 Feb 2029.',
    'Past those limits it can be treated as an unregistered motor vehicle. Choose your state below for its rules, penalties and a checklist for parents buying a bike.',
  ],
  buying: null, // keep the home page short; the checklist is on each state page and /is-my-ebike-legal
  source: {
    label: 'National vehicle standard, definitions (Federal Register of Legislation)',
    url: 'https://www.legislation.gov.au/F2005L03850/2025-12-06/2025-12-06/text/original/epub/OEBPS/document_1/document_1.html',
  },
}

const faqs = [
  {
    q: 'Is my e-bike legal in Australia?',
    a: 'An e-bike (also written ebike) is legal on roads and paths when it has pedals, the motor only assists while you pedal (a throttle can only drive the bike up to walking pace, 6 km/h), the motor is rated at no more than 250W continuous power, and assistance cuts out at 25 km/h. A bike with an EN 15194 certification label is built to meet these rules.',
  },
  {
    q: 'What makes an e-bike illegal?',
    a: 'An e-bike that exceeds the power or speed limits, has a throttle that drives it above walking pace, or has been modified or "unlocked" is not a legal e-bike. Many e-bikes sold as 250W can be unlocked, and an unlocked bike is illegal in public. It is treated as an unregistered motor vehicle, so it cannot legally be ridden on public roads or paths and the rider can be fined. In NSW and Queensland, police can seize illegal e-bikes and they can be destroyed.',
  },
  {
    q: 'Can my child ride an e-bike?',
    a: 'It depends on your state. Western Australia sets a minimum age of 16. Queensland requires riders to be 16 and hold a learner licence to ride unsupervised, and 12 to 17-year-olds may ride under parental supervision. The other states have no general minimum age for a legal e-bike, and NSW has a minimum age under consideration. Check your state page for footpath and helmet rules.',
  },
  {
    q: 'What if my child injures someone on an illegal e-bike?',
    a: "If an underage rider seriously injures someone on an illegal e-bike, care costs can run into millions, and the injured person's lawyers can look to the parents, especially if they bought the bike or let the child ride it. Home insurance may not cover it. This is general information, not legal advice.",
  },
]

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export const metadata = {
  title: { absolute: 'Is My E-Bike Legal? Australian E-Bike Laws by State (' + REVIEW_YEAR + ')' },
  description: 'Is your e-bike legal or illegal? ' + REVIEW_YEAR + ' rules for every Australian state: power limits, EN 15194, penalties, seizure powers and what parents risk.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Is My E-Bike Legal? Australian E-Bike Laws by State (' + REVIEW_YEAR + ')',
    description: 'Is your e-bike legal or illegal? ' + REVIEW_YEAR + ' rules for every Australian state: power limits, EN 15194, penalties and what parents risk.',
    url: '/',
  },
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <div className="bg-red-700 text-white py-3 text-center font-bold px-4 text-xs sm:text-sm print:hidden">
        250W LIMIT AND EN 15194 · MODIFIED E-BIKES ARE NOT LEGAL · CHECK YOUR STATE FOR LOCAL ENFORCEMENT RULES
      </div>

      <main className="max-w-6xl mx-auto p-4 sm:p-6">
        <header className="mb-12 text-center py-10">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 mb-4 tracking-tight leading-none uppercase">
            Is your <span className="text-amber-700">e-bike</span> legal?
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto px-2">
            Australian e-bike (ebike) laws for {REVIEW_YEAR}: what is legal, what is illegal, and what happens if a child rides one. Select your state or territory.
          </p>
          <Link href="/is-my-ebike-legal#checker" className="inline-block mt-6 bg-amber-700 text-white font-black uppercase tracking-wide rounded-full px-8 py-3 hover:bg-amber-800">
            Check my e-bike in 30 seconds
          </Link>
        </header>

        <ModifiedWarning config={nationalModifiedWarning} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {ALL_STATES.map((state) => (
            <Link
              key={state.slug}
              href={`/${state.slug}`}
              className="group bg-white rounded-2xl shadow-sm border border-slate-200 p-6 hover:border-amber-500 hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl font-black text-amber-700 uppercase">{state.abbreviation}</span>
              </div>
              <h2 className="font-bold text-slate-800 text-lg leading-tight mb-2 group-hover:text-slate-900">{state.name}</h2>
              <p className="text-sm text-slate-500 leading-snug">{state.summary}</p>
              <div className="mt-4 pt-3 border-t border-slate-100">
                <span className="text-xs font-bold text-amber-700 uppercase tracking-wider">View Regulations →</span>
              </div>
            </Link>
          ))}
        </div>

        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 mb-12" aria-labelledby="quick-answers">
          <h2 id="quick-answers" className="text-xl font-black uppercase tracking-tighter text-slate-900 mb-4">Quick answers: legal or illegal?</h2>
          <div className="space-y-5">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="font-bold text-slate-900 mb-1">{f.q}</h3>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12" aria-labelledby="guides">
          <h2 id="guides" className="text-xl font-black uppercase tracking-tighter text-slate-900 mb-4">Guides</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {GUIDES.map((g) => (
              <li key={g.path}>
                <Link href={g.path} className="block h-full bg-white border border-slate-200 rounded-xl p-4 hover:border-amber-500">
                  <span className="font-black text-blue-700">{g.label}</span>
                  <span className="block text-sm text-slate-700 mt-1">{g.blurb}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <div className="bg-slate-900 text-white rounded-2xl p-8 mb-12">
          <h2 className="text-xl font-black uppercase tracking-tighter text-amber-500 mb-4">National Standard</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
            <div>
              <p className="font-black text-white uppercase text-base mb-1">250W Maximum</p>
              <p className="text-slate-400">Motor power limit in every state and territory. EN 15194 is the matching standard.</p>
            </div>
            <div>
              <p className="font-black text-white uppercase text-base mb-1">25 km/h Cut-off</p>
              <p className="text-slate-400">Motor assistance must cut out at 25 km/h in all jurisdictions.</p>
            </div>
            <div>
              <p className="font-black text-white uppercase text-base mb-1">EN 15194 Standard</p>
              <p className="text-slate-400">European safety standard required for compliant e-bikes nationwide.</p>
            </div>
          </div>
        </div>

        <div className="text-center mb-10">
          <a
            href="/ebike_national_flyer.pdf"
            download
            className="inline-flex items-center gap-3 bg-emerald-700 text-white px-8 py-4 rounded-full font-black uppercase text-sm hover:bg-emerald-800 transition-all shadow-lg"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Download National Guide (PDF)
          </a>
          <p className="mt-3 text-slate-600 text-sm">One-page printable summary covering all states &amp; territories</p>
        </div>

        <footer className="text-center text-slate-600 text-sm pb-10">
          <p>This site provides general information only. Always check official government sources for the latest regulations.</p>
          <p className="mt-2"><SupportLink /></p>
          <Link href="/about" className="inline-block mt-2 text-slate-500 hover:text-slate-800 font-bold uppercase tracking-wider">About this site</Link>
          <span className="text-slate-400" aria-hidden="true"> · </span>
          <Link href="/privacy" className="inline-block mt-2 text-slate-500 hover:text-slate-800 font-bold uppercase tracking-wider">Privacy</Link>
        </footer>
      </main>
    </div>
  )
}
