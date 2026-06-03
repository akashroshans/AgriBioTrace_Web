import { Link } from 'react-router-dom'
import AppHeader from '../components/AppHeader'
import Footer from '../components/Footer'
import SdgBadges from '../components/SdgBadges'

const FEATURES = [
  {
    icon: '🛰️',
    title: 'Field-data collection',
    desc: 'An autonomous robot gathers geotagged soil moisture, temperature and pH across the field — even on rough terrain.',
  },
  {
    icon: '🌤️',
    title: 'Smart enrichment',
    desc: 'UV exposure and baseline soil pH are pulled live from weather and global soil databases by GPS — no extra sensors.',
  },
  {
    icon: '🧠',
    title: 'AI degradation model',
    desc: 'A machine-learning model predicts how far the biodegradable film has degraded and flags environmental risk.',
  },
  {
    icon: '📄',
    title: 'Field reports',
    desc: 'Every survey exports a clean PDF with degradation %, risk level and recommendations for the farmer.',
  },
]

const STEPS = [
  { n: '01', title: 'Survey the field', desc: 'GPS-map the field and let the robot sample soil across a grid.' },
  { n: '02', title: 'Enrich & analyze', desc: 'Combine sensor data with live UV and soil databases, then run the AI model.' },
  { n: '03', title: 'Act on insight', desc: 'Get degradation, risk level and recommendations as a shareable report.' },
]

function LandingPage({ isDark, onToggleTheme }) {
  const card = isDark ? 'border-slate-700 bg-slate-900/70' : 'border-emerald-100 bg-white/80'
  const muted = isDark ? 'text-slate-300' : 'text-slate-600'

  return (
    <div className="min-h-screen">
      <AppHeader isDark={isDark} onToggleTheme={onToggleTheme} />

      <main className="mx-auto w-full max-w-7xl px-4 md:px-6">
        {/* ---------- HERO ---------- */}
        <section className="grid items-center gap-10 pt-10 md:grid-cols-2 md:pt-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Sustainable precision agriculture
            </span>
            <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">
              Is your{' '}
              <span className="bg-linear-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
                biodegradable film
              </span>{' '}
              actually breaking down?
            </h1>
            <p className={`mt-5 max-w-xl text-base md:text-lg ${muted}`}>
              AgriBioTrace pairs an autonomous field robot with AI to monitor biodegradable
              mulch-film degradation and soil health — replacing slow, costly lab tests with
              instant, field-level insight.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/predict"
                className="rounded-2xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-emerald-700"
              >
                Launch Dashboard →
              </Link>
              <a
                href="#how"
                className={`rounded-2xl border px-6 py-3 text-sm font-semibold transition ${
                  isDark ? 'border-slate-600 text-slate-200 hover:bg-slate-800' : 'border-emerald-300 text-emerald-700 hover:bg-emerald-100'
                }`}
              >
                How it works
              </a>
            </div>
            <p className={`mt-5 text-xs ${muted}`}>
              No lab. No waiting. One click → real UV, soil pH &amp; robot sensor data → degradation prediction.
            </p>
          </div>

          {/* Product preview card */}
          <div className={`rounded-3xl border p-5 shadow-2xl backdrop-blur-sm ${card}`}>
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold">Prediction Result</p>
              <span className="rounded-full border border-red-300 bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
                High Risk
              </span>
            </div>
            <div className="mt-4 rounded-2xl bg-emerald-50/70 p-5 text-center">
              <p className="text-xs uppercase tracking-wide text-emerald-700">Estimated Degradation</p>
              <p className="mt-1 text-5xl font-extrabold text-emerald-700">73.0%</p>
            </div>
            <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-emerald-100">
              <div className="h-full rounded-full bg-linear-to-r from-emerald-500 to-lime-500" style={{ width: '73%' }} />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
              {[
                ['Soil pH', '6.2'],
                ['UV / day', '11.9 h'],
                ['Moisture', '28%'],
              ].map(([k, v]) => (
                <div key={k} className={`rounded-xl border p-2 ${isDark ? 'border-slate-700' : 'border-emerald-100'}`}>
                  <p className="opacity-60">{k}</p>
                  <p className="mt-0.5 text-sm font-bold">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- PROBLEM / SOLUTION ---------- */}
        <section className={`mt-16 rounded-3xl border p-6 md:p-8 ${card}`}>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-600">The problem</p>
              <h2 className="mt-2 text-2xl font-bold">&ldquo;Biodegradable&rdquo; is a promise — not a guarantee.</h2>
              <p className={`mt-3 text-sm ${muted}`}>
                The same mulch film can fully compost in one field and leave microplastics in
                another. Today the only way to check is a slow, expensive lab test — so farmers fly blind.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-600">Our solution</p>
              <h2 className="mt-2 text-2xl font-bold">See what&rsquo;s happening in the soil — instantly.</h2>
              <p className={`mt-3 text-sm ${muted}`}>
                A robot collects the field data, we enrich it with live environmental databases, and
                AI predicts degradation and risk — delivered as a report you can act on.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- HOW IT WORKS ---------- */}
        <section id="how" className="mt-16 scroll-mt-20">
          <h2 className="text-center text-3xl font-black tracking-tight">How it works</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className={`rounded-2xl border p-6 ${card}`}>
                <p className="text-3xl font-black text-emerald-500/40">{s.n}</p>
                <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
                <p className={`mt-2 text-sm ${muted}`}>{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- FEATURES ---------- */}
        <section className="mt-16">
          <h2 className="text-center text-3xl font-black tracking-tight">A complete monitoring platform</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f) => (
              <div key={f.title} className={`rounded-2xl border p-5 ${card}`}>
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-100 text-xl">{f.icon}</div>
                <h3 className="mt-3 font-bold">{f.title}</h3>
                <p className={`mt-1.5 text-sm ${muted}`}>{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- SDG IMPACT ---------- */}
        <section className={`mt-16 rounded-3xl border p-6 text-center md:p-10 ${card}`}>
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-600">Sustainability impact</p>
          <h2 className="mt-2 text-2xl font-bold md:text-3xl">Built around five UN Sustainable Development Goals</h2>
          <p className={`mx-auto mt-3 max-w-2xl text-sm ${muted}`}>
            Reducing soil contamination, cutting resource waste, and giving farmers data they&rsquo;ve never had.
          </p>
          <div className="mt-6 flex justify-center">
            <SdgBadges />
          </div>
        </section>

        {/* ---------- CTA ---------- */}
        <section className="mt-16 text-center">
          <h2 className="text-3xl font-black tracking-tight">Ready to see it in action?</h2>
          <p className={`mx-auto mt-3 max-w-md text-sm ${muted}`}>Run a live prediction in seconds.</p>
          <Link
            to="/predict"
            className="mt-5 inline-block rounded-2xl bg-emerald-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-emerald-700"
          >
            Launch the Dashboard →
          </Link>
        </section>
      </main>

      <Footer isDark={isDark} />
    </div>
  )
}

export default LandingPage
