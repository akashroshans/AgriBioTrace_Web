import { Link, useLocation } from 'react-router-dom'
import DarkModeToggle from './DarkModeToggle'

function AppHeader({ isDark, onToggleTheme }) {
  const location = useLocation()
  const isPredictPage = location.pathname === '/predict'

  return (
    <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-5 md:px-6">
      <div className="flex items-center gap-3">
        {isPredictPage && (
          <Link to="/" className="rounded-full border border-emerald-300 px-3 py-1 text-sm font-medium text-emerald-700 transition hover:bg-emerald-100">
            ← Back
          </Link>
        )}
        <Link to="/" className="text-xl font-bold tracking-tight text-emerald-700 md:text-2xl">
          AgriBioTrace
        </Link>
      </div>
      <DarkModeToggle isDark={isDark} onToggle={onToggleTheme} />
    </header>
  )
}

export default AppHeader
