import { RISK_COLORS } from '../utils/constants'

function RiskBadge({ riskLevel }) {
  return (
    <span className={`inline-flex rounded-full border px-3 py-1 text-sm font-semibold ${RISK_COLORS[riskLevel] ?? RISK_COLORS.Medium}`}>
      {riskLevel} Risk
    </span>
  )
}

export default RiskBadge
