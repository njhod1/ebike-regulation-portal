import { Ban, ShoppingCart, ExternalLink } from 'lucide-react'

// Prominent warning that modified e-bikes are not legal, with a buying checklist for parents.
// Shown only for states whose data file has a `modifiedWarning`.
export default function ModifiedWarning({ config }) {
  if (!config) return null

  return (
    <section aria-labelledby="modified-ebikes" className="mb-8 sm:mb-12 grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
      <div className="bg-red-700 text-white rounded-2xl p-6 sm:p-8">
        <h2 id="modified-ebikes" className="flex items-start gap-3 text-2xl sm:text-3xl font-black uppercase tracking-tighter leading-none mb-4">
          <Ban className="shrink-0" aria-hidden="true" /> {config.title}
        </h2>
        <div className="space-y-3 text-sm sm:text-base leading-relaxed">
          {config.text.map((p) => <p key={p}>{p}</p>)}
        </div>
        <SourceLink source={config.source} className="text-white underline" />
      </div>

      <div className="bg-amber-50 border-2 border-amber-500 rounded-2xl p-6 sm:p-8">
        <h2 className="flex items-start gap-3 text-xl sm:text-2xl font-black uppercase tracking-tighter leading-none text-slate-900 mb-4">
          <ShoppingCart className="shrink-0 text-amber-700" aria-hidden="true" /> {config.buying.title}
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-slate-800 leading-relaxed">
          {config.buying.checks.map((c) => <li key={c}>{c}</li>)}
        </ul>
        <SourceLink source={config.source} className="text-blue-700 hover:underline" />
      </div>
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
