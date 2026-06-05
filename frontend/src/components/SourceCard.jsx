export default function SourceCard({ source }) {
  const { doc_name, page, confidence, excerpt } = source

  const badgeColor =
    confidence >= 80
      ? 'bg-green-100 text-green-800'
      : confidence >= 60
      ? 'bg-yellow-100 text-yellow-800'
      : 'bg-red-100 text-red-800'

  return (
    <div className="mt-2 rounded-lg border border-slate-200 bg-white p-3 text-sm">
      <div className="flex items-center justify-between gap-2">
        <span className="font-medium text-slate-700 truncate">{doc_name}</span>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-slate-400 text-xs">Page {page}</span>
          <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${badgeColor}`}>
            {confidence}%
          </span>
        </div>
      </div>
      <p className="mt-1.5 text-slate-500 leading-snug line-clamp-2">{excerpt}</p>
    </div>
  )
}
