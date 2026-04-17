function ProgressBar({ value }) {
  const safeValue = Math.max(0, Math.min(100, Number(value) || 0))

  return (
    <div className="w-full">
      <div className="h-3 w-full overflow-hidden rounded-full bg-emerald-100">
        <div
          className="h-full rounded-full bg-linear-to-r from-emerald-500 to-lime-500 transition-all duration-500"
          style={{ width: `${safeValue}%` }}
        />
      </div>
      <p className="mt-2 text-right text-xs font-medium text-slate-500">{safeValue.toFixed(1)}% complete degradation</p>
    </div>
  )
}

export default ProgressBar
