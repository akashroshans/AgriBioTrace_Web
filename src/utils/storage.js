const predictionHistoryKey = 'agribiotrace_prediction_history'
const themeKey = 'agribiotrace_theme'

export const storageKeys = {
  predictionHistory: predictionHistoryKey,
  theme: themeKey,
}

export function loadHistory() {
  try {
    const rawValue = window.localStorage.getItem(predictionHistoryKey)
    return rawValue ? JSON.parse(rawValue) : []
  } catch {
    return []
  }
}

export function saveHistory(historyEntries) {
  window.localStorage.setItem(predictionHistoryKey, JSON.stringify(historyEntries.slice(0, 10)))
}

export function getStoredTheme() {
  try {
    const rawValue = window.localStorage.getItem(themeKey)
    return rawValue ? JSON.parse(rawValue) : false
  } catch {
    return false
  }
}
