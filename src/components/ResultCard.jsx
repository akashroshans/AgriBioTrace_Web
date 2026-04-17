import DegradationChart from './DegradationChart'
import LoadingSpinner from './LoadingSpinner'
import ProgressBar from './ProgressBar'
import RiskBadge from './RiskBadge'
import { RISK_RECOMMENDATIONS } from '../utils/constants'

function ResultCard({ prediction, isLoading, errorMessage, onDownload, isDark }) {
  const cardClass = isDark ? 'border-slate-700 bg-slate-900/70 text-slate-100' : 'border-emerald-100 bg-white/90 text-slate-800'

  return (
    <section className={`rounded-3xl border p-5 shadow-xl backdrop-blur-sm transition-all duration-500 ${cardClass}`}>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold">Prediction Results</h2>
        <button
          type="button"
          onClick={onDownload}
          disabled={!prediction || isLoading}
          className="rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-50"
        >
          Download Report (PDF)
        </button>
      </div>

      {isLoading && <LoadingSpinner />}

      {!isLoading && errorMessage && (
        <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-600">{errorMessage}</div>
      )}

      {!isLoading && !errorMessage && !prediction && (
        <div className={`rounded-xl border border-dashed p-6 text-sm ${isDark ? 'border-slate-600 text-slate-300' : 'border-emerald-200 text-slate-500'}`}>
          Submit the form to view degradation percentage and risk level.
        </div>
      )}

      {!isLoading && prediction && (
        <div className="space-y-5 opacity-100 transition-all duration-500">
          <div className="rounded-2xl bg-emerald-50/70 p-4 text-center">
            <p className="text-xs uppercase tracking-wide text-emerald-700">Degradation Percentage</p>
            <p className="mt-2 text-5xl font-extrabold text-emerald-700">{prediction.degradation.toFixed(1)}%</p>
          </div>

          <ProgressBar value={prediction.degradation} />

          <div className="flex items-center justify-between rounded-2xl border border-emerald-100 p-4">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500">Risk Level</p>
              <p className="mt-1 text-sm">AI classification</p>
            </div>
            <RiskBadge riskLevel={prediction.riskLevel} />
          </div>

          <div className={`rounded-2xl border p-4 ${isDark ? 'border-slate-700 bg-slate-800/70' : 'border-emerald-100 bg-emerald-50/40'}`}>
            <p className="text-xs uppercase tracking-wide text-slate-500">Recommendation</p>
            <p className="mt-2 text-sm font-semibold">{RISK_RECOMMENDATIONS[prediction.riskLevel]}</p>
          </div>

          <div className="rounded-2xl border border-emerald-100 p-4">
            <p className="mb-2 text-sm font-semibold">Degradation Visualization</p>
            <DegradationChart degradation={prediction.degradation} />
          </div>
        </div>
      )}
    </section>
  )
}

export default ResultCard
