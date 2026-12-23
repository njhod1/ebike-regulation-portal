import { Ban, ShoppingCart, ExternalLink } from 'lucide-react'

// Prominent warning that modified e-bikes are not legal, with a buying checklist for parents.
// Used on the home page (national wording) and on state pages (`modifiedWarning` in the state's data file).
// `title` and `buying` fall back to the shared text below; `buying: null` hides the checklist.
const DEFAULT_BUYING = {
  checks: [
    'Look for the EN 15194 label, and ask the seller for the continuous rated power in writing.',
    'Labels can be faked, so buy from a retailer who will confirm the bike meets the standard.',
    'Avoid a bike sold as "unlockable" or with an "off-road mode". Once it is unlocked past the limits, it is not legal.',
    'Avoid DIY conversion kits and second-hand bikes that have been altered.',
    'Since 24 Dec 2025, imported e-bikes must meet EN 15194 to be treated as bicycles.',
  ],
}

export default function ModifiedWarning({ config }) {
  if (!config) return null
  const buying = config.buying === undefined ? DEFAULT_BUYING : config.buying

  return (
    <section aria-labelledby="modified-ebikes" className={`mb-8 sm:mb-12 grid grid-cols-1 gap-4 sm:gap-6 ${buying ? 'lg:grid-cols-2' : ''}`}>
      <div className="bg-red-700 text-white rounded-2xl p-6 sm:p-8">
        <h2 id="modified-ebikes" className="flex items-start gap-3 text-2xl sm:text-3xl font-black uppercase tracking-tighter leading-none mb-4">
          <Ban className="shrink-0" aria-hidden="true" /> {config.title ?? 'Modified e-bikes are not legal'}
        </h2>
        <div className="space-y-3 text-sm sm:text-base leading-relaxed">
          {config.text.map((p) => <p key={p}>{p}</p>)}
        </div>
        <SourceLink source={config.source} className="text-white underline" />
      </div>

      {buying && <div className="bg-amber-50 border-2 border-amber-500 rounded-2xl p-6 sm:p-8">
        <h2 className="flex items-start gap-3 text-xl sm:text-2xl font-black uppercase tracking-tighter leading-none text-slate-900 mb-4">
          <ShoppingCart className="shrink-0 text-amber-700" aria-hidden="true" /> Parents: check before you buy
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-slate-800 leading-relaxed">
          {buying.checks.map((c) => <li key={c}>{c}</li>)}
        </ul>
        {config.buying && <SourceLink source={config.source} className="text-blue-700 hover:underline" />}
      </div>}
    </section>
  )
}

function SourceLink({ source, className }) {
  return (
    <a href={source.url} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-1 mt-4 text-xs font-bold ${className}`}>
      Source: {source.label} <ExternalLink size={12} aria-hidden="true" />
    </a>
  )
}
