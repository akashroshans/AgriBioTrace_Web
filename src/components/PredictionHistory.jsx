function PredictionHistory({ items, onReuse, isDark }) {
  if (!items.length) {
    return (
      <div className={`rounded-2xl border p-4 text-sm ${isDark ? 'border-slate-700 bg-slate-900/50 text-slate-300' : 'border-emerald-100 bg-white/80 text-slate-600'}`}>
        No previous predictions yet.
      </div>
    )
  }

  return (
    <div className={`rounded-2xl border p-4 ${isDark ? 'border-slate-700 bg-slate-900/50' : 'border-emerald-100 bg-white/80'}`}>
      <h3 className="mb-3 text-sm font-semibold">Previous Predictions</h3>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => onReuse(item.input)}
              className={`w-full rounded-xl border px-3 py-2 text-left text-xs transition hover:-translate-y-0.5 hover:shadow ${
                isDark
                  ? 'border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-800'
                  : 'border-emerald-100 bg-white text-slate-700 hover:bg-emerald-50'
              }`}
            >
              <p className="font-semibold">
                {item.prediction.riskLevel} risk • {item.prediction.degradation.toFixed(1)}%
              </p>
              <p className="opacity-75">{new Date(item.timestamp).toLocaleString()}</p>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default PredictionHistory
