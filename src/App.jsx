import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import LandingPage from './pages/LandingPage'
import PredictionPage from './pages/PredictionPage'
import { getStoredTheme, storageKeys } from './utils/storage'

function App() {
  const [isDark, setIsDark] = useState(() => getStoredTheme())

  useEffect(() => {
    window.localStorage.setItem(storageKeys.theme, JSON.stringify(isDark))
  }, [isDark])

  const pageTone = useMemo(
    () =>
      isDark
        ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-slate-100'
        : 'bg-gradient-to-br from-emerald-50 via-lime-50 to-white text-slate-800',
    [isDark],
  )

  return (
    <BrowserRouter>
      <div className={`min-h-screen w-full transition-colors duration-300 ${pageTone}`}>
        <Routes>
          <Route
            path="/"
            element={<LandingPage isDark={isDark} onToggleTheme={() => setIsDark((current) => !current)} />}
          />
          <Route
            path="/predict"
            element={<PredictionPage isDark={isDark} onToggleTheme={() => setIsDark((current) => !current)} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
