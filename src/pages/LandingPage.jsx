import { Link } from 'react-router-dom'
import AppHeader from '../components/AppHeader'

function LandingPage({ isDark, onToggleTheme }) {
  return (
    <div className="min-h-screen">
      <AppHeader isDark={isDark} onToggleTheme={onToggleTheme} />

      <main className="mx-auto flex w-full max-w-7xl flex-col items-center justify-center px-4 pb-12 pt-8 text-center md:px-6 md:pt-16">
        <div className={`w-full max-w-3xl rounded-3xl border p-8 shadow-2xl backdrop-blur-sm md:p-12 ${
          isDark ? 'border-slate-700 bg-slate-900/70' : 'border-emerald-100 bg-white/80'
        }`}>
          <p className="mb-4 inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-700">
            Smart Agricultural AI
          </p>
          <h1 className="text-4xl font-black tracking-tight md:text-6xl">AgriBioTrace</h1>
          <p className={`mx-auto mt-4 max-w-2xl text-base md:text-lg ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            AI-Powered Monitoring &amp; Risk Assessment for biodegradable film degradation across environmental and soil conditions.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/predict"
              className="rounded-2xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-emerald-700"
            >
              Start Analysis
            </Link>
            <a href="#features" className={`rounded-2xl border px-6 py-3 text-sm font-semibold transition ${
              isDark ? 'border-slate-600 text-slate-200 hover:bg-slate-800' : 'border-emerald-300 text-emerald-700 hover:bg-emerald-100'
            }`}>
              Explore Features
            </a>
          </div>
        </div>

        <section id="features" className="mt-10 grid w-full gap-4 md:grid-cols-3">
          {[
            'Fast AI prediction API integration',
            'Visual degradation analytics dashboard',
            'Actionable risk recommendations',
          ].map((feature) => (
            <article
              key={feature}
              className={`rounded-2xl border p-4 text-sm shadow ${
                isDark ? 'border-slate-700 bg-slate-900/60 text-slate-200' : 'border-emerald-100 bg-white/75 text-slate-700'
              }`}
            >
              {feature}
            </article>
          ))}
        </section>
      </main>
    </div>
  )
}

export default LandingPage
