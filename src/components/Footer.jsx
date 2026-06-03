import Logo from './Logo'
import SdgBadges from './SdgBadges'

function Footer({ isDark }) {
  return (
    <footer className={`mt-16 border-t ${isDark ? 'border-slate-800' : 'border-emerald-100'}`}>
      <div className="mx-auto w-full max-w-7xl px-4 py-8 md:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo isDark={isDark} />
            <p className={`mt-3 text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              AI-powered monitoring for biodegradable mulch-film degradation and soil health —
              turning a sustainability promise into measurable field data.
            </p>
          </div>
          <div>
            <p className={`mb-2 text-xs font-semibold uppercase tracking-wide ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Aligned with UN SDGs
            </p>
            <SdgBadges compact />
          </div>
        </div>
        <p className={`mt-6 text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
          © {new Date().getFullYear()} AgriBioTrace · Sustainable precision agriculture.
        </p>
      </div>
    </footer>
  )
}

export default Footer
