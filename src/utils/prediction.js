function normalizeRiskLevel(rawRisk) {
  const value = String(rawRisk || 'Medium').toLowerCase()

  if (value.includes('low')) return 'Low'
  if (value.includes('high')) return 'High'
  return 'Medium'
}

export function normalizePredictionResponse(responseData) {
  const degradationRaw =
    responseData?.degradation_percent ??       // actual key returned by the /predict API
    responseData?.degradation_percentage ??
    responseData?.degradation ??
    responseData?.degradationPercent ??
    responseData?.predicted_degradation ??
    0

  const degradation = Math.max(0, Math.min(100, Number(degradationRaw) || 0))
  const riskLevel = normalizeRiskLevel(responseData?.risk_level ?? responseData?.risk ?? responseData?.riskLevel)

  return {
    degradation,
    riskLevel,
  }
}
