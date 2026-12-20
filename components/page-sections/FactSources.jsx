import SectionHeader from '@/components/ui/SectionHeader'
import { BookCheck } from 'lucide-react'
import { displayStatus, fmtDate, FACT_DISCLOSURE } from '@/lib/facts'

const STATUS_STYLE = {
  effective: 'bg-emerald-100 text-emerald-900',
  scheduled: 'bg-blue-100 text-blue-900',
  enacted: 'bg-emerald-100 text-emerald-900',
  announced: 'bg-amber-100 text-amber-900',
  proposed: 'bg-amber-100 text-amber-900',
  reported: 'bg-slate-200 text-slate-800',
  expired: 'bg-slate-200 text-slate-800',
  withdrawn: 'bg-slate-200 text-slate-800',
}

const STATUS_TEXT = {
  effective: 'In force',
  scheduled: 'Passed, starts later',
  expired: 'No longer applies',
  announced: 'Announced, not yet law',
  proposed: 'Proposed, not yet law',
  reported: 'Reported, not confirmed',
  withdrawn: 'Withdrawn',
}

// effective_to is the first day a rule no longer applies; show the last day it does.
const dayBefore = (iso) => new Date(Date.parse(iso) - 86_400_000).toISOString().slice(0, 10)

// Sources for key facts. "Today" is the build date: the site rebuilds on every merge.
export default function FactSources({ kit, stateName }) {
  if (!kit?.facts?.length) return null
  const today = new Date().toISOString().slice(0, 10)
  const byId = Object.fromEntries(kit.sources.map((s) => [s.id, s]))

  return (
    <section id="sources" className="mb-12">
      <SectionHeader title={`Sources for key ${stateName} facts`} icon={BookCheck} />
      <p className="text-sm text-slate-700 mb-4 font-bold">{FACT_DISCLOSURE}</p>
      <ul className="space-y-4">
        {kit.facts.map((f) => {
          const status = displayStatus(f, today)
          return (
            <li key={f.id} className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-bold text-slate-900">{f.label}: <span className="font-black">{f.value}</span></p>
                <span className={`text-xs font-black uppercase px-2 py-1 rounded-full ${STATUS_STYLE[status]}`}>
                  {STATUS_TEXT[status]}
                  {status === 'scheduled' && f.effective_from ? ` ${fmtDate(f.effective_from)}` : ''}
                  {status === 'effective' && f.effective_from ? ` since ${fmtDate(f.effective_from)}` : ''}
                  {status === 'effective' && f.effective_to ? ` until ${fmtDate(dayBefore(f.effective_to))}` : ''}
                </span>
              </div>
              <ul className="mt-2 space-y-2">
                {f.sources.filter((c) => c.quote).map((c) => {
                  const s = byId[c.id]
                  return (
                    <li key={c.id} className="text-sm text-slate-700">
                      <blockquote className="border-l-4 border-amber-500 pl-3 italic">&ldquo;{c.quote}&rdquo;</blockquote>
                      <p className="mt-1">
                        <a href={s.url} target="_blank" rel="nofollow noopener noreferrer" className="text-blue-700 hover:underline font-bold">
                          {s.publisher}, {s.title}
                        </a>
                        {s.published_on && <>, dated {fmtDate(s.published_on)}</>}. Read {fmtDate(s.accessed_on)}.
                      </p>
                    </li>
                  )
                })}
              </ul>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
