import { Link, useLocation } from 'react-router-dom'
import DarkModeToggle from './DarkModeToggle'
import Logo from './Logo'

function AppHeader({ isDark, onToggleTheme }) {
  const location = useLocation()
  const isPredictPage = location.pathname === '/predict'

  return (
    <header
      className={`sticky top-0 z-20 border-b backdrop-blur-md ${
        isDark ? 'border-slate-800 bg-slate-950/70' : 'border-emerald-100 bg-white/70'
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 md:px-6">
        <Link to="/" aria-label="AgriBioTrace home">
          <Logo isDark={isDark} />
        </Link>

        <div className="flex items-center gap-2 md:gap-3">
          <DarkModeToggle isDark={isDark} onToggle={onToggleTheme} />
          <Link
            to={isPredictPage ? '/' : '/predict'}
            className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow transition hover:-translate-y-0.5 hover:bg-emerald-700"
          >
            {isPredictPage ? 'Home' : 'Launch Dashboard'}
          </Link>
        </div>
      </div>
    </header>
  )
}

export default AppHeader
