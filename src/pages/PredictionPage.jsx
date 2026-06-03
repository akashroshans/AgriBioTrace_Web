import { useMemo, useRef, useState } from 'react'
import AppHeader from '../components/AppHeader'
import Footer from '../components/Footer'
import PredictionForm from '../components/PredictionForm'
import PredictionHistory from '../components/PredictionHistory'
import ResultCard from '../components/ResultCard'
import { fetchPrediction, runSampleApiTest } from '../services/predictionApi'
import { autofillFieldData } from '../services/fieldData'
import { fetchRobotSample } from '../services/robotLink'
import { INITIAL_FORM_DATA, SAMPLE_PAYLOAD } from '../utils/constants'
import { downloadReportPdf } from '../utils/pdf'
import { normalizePredictionResponse } from '../utils/prediction'
import { loadHistory, saveHistory } from '../utils/storage'
import { buildRequestPayload, validatePredictionPayload } from '../utils/validators'

function PredictionPage({ isDark, onToggleTheme }) {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA)
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [prediction, setPrediction] = useState(null)
  const [history, setHistory] = useState(() => loadHistory())
  const [isAutoFilling, setIsAutoFilling] = useState(false)
  const [fieldStatus, setFieldStatus] = useState('')
  const [lastInput, setLastInput] = useState(null) // input that produced the current prediction
  const [robotIp, setRobotIp] = useState(() => {
    try { return localStorage.getItem('agribiotrace_robot_ip') || '192.168.4.1' } catch { return '192.168.4.1' }
  })
  const [isRobotLoading, setIsRobotLoading] = useState(false)
  const [robotStatus, setRobotStatus] = useState('')

  const reportRef = useRef(null)

  const panelClass = useMemo(
    () =>
      isDark
        ? 'border-slate-700 bg-slate-900/70 text-slate-100'
        : 'border-emerald-100 bg-white/90 text-slate-800',
    [isDark],
  )

  const handleChange = (field, value) => {
    setFormData((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: '' }))
  }

  const appendHistory = (entry) => {
    const updated = [entry, ...history].slice(0, 10)
    setHistory(updated)
    saveHistory(updated)
  }

  const executePrediction = async (payload) => {
    setIsLoading(true)
    setErrorMessage('')
    setLastInput(payload)

    try {
      const response = await fetchPrediction(payload)
      const normalized = normalizePredictionResponse(response)
      setPrediction(normalized)

      appendHistory({
        id: Date.now(),
        timestamp: new Date().toISOString(),
        input: payload,
        prediction: normalized,
      })
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        'Prediction request failed. Please check API availability and try again.'
      setErrorMessage(message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const validationErrors = validatePredictionPayload(formData)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) return

    await executePrediction(buildRequestPayload(formData))
  }

  const handleReset = () => {
    setFormData(INITIAL_FORM_DATA)
    setErrors({})
    setPrediction(null)
    setErrorMessage('')
  }

  const handleLoadSample = () => {
    setFormData(SAMPLE_PAYLOAD)
    setErrors({})
  }

  // Pull live field data into the form: location (browser GPS or default) -> UV (Open-Meteo)
  // + soil pH (SoilGrids). No pH sensor needed; location comes from the dashboard, not Neo-6M.
  const handleAutoFill = async () => {
    setIsAutoFilling(true)
    setFieldStatus('Locating field & fetching UV + soil pH…')
    try {
      const { location, uv, ph, temperature, temperatureSource } = await autofillFieldData()
      setFormData((current) => ({
        ...current,
        soil_ph: ph.soil_ph ?? current.soil_ph,
        uv_exposure: uv.uv_exposure ?? current.uv_exposure,
        temperature: temperature ?? current.temperature,
      }))
      setErrors({})
      const place =
        location.source === 'browser'
          ? `GPS ${location.lat}, ${location.lng}`
          : location.label
      setFieldStatus(
        `📍 ${place} · UV ${uv.uv_exposure ?? '—'} h · temp ${temperature}°C (${temperatureSource}) · soil pH ${ph.soil_ph} (${ph.source})`,
      )
    } catch (error) {
      setFieldStatus(`Could not fetch field data: ${error?.message || 'unknown error'}`)
    } finally {
      setIsAutoFilling(false)
    }
  }

  const handleRobotIpChange = (ip) => {
    setRobotIp(ip)
    try { localStorage.setItem('agribiotrace_robot_ip', ip) } catch { /* ignore */ }
  }

  // Pull live moisture + temperature straight from the robot over its WebSocket.
  const handleUseRobot = async () => {
    setIsRobotLoading(true)
    setRobotStatus('Reading robot sensors…')
    try {
      const s = await fetchRobotSample(robotIp)
      setFormData((current) => ({
        ...current,
        moisture: s.moisture ?? current.moisture,
        temperature: s.temperature ?? current.temperature,
      }))
      setErrors({})
      const gps = s.sats > 0 ? ` · GPS ${Number(s.lat).toFixed(4)}, ${Number(s.lng).toFixed(4)}` : ''
      setRobotStatus(
        `🤖 robot: moisture ${s.moisture ?? '—'}% · temp ${s.temperature ?? '—'}°C${gps}`,
      )
    } catch (error) {
      setRobotStatus(error?.message || 'Robot read failed.')
    } finally {
      setIsRobotLoading(false)
    }
  }

  const handleRunSampleApiTest = async () => {
    setIsLoading(true)
    setErrorMessage('')
    setLastInput(SAMPLE_PAYLOAD)
    try {
      const response = await runSampleApiTest()
      const normalized = normalizePredictionResponse(response)
      setPrediction(normalized)

      appendHistory({
        id: Date.now(),
        timestamp: new Date().toISOString(),
        input: SAMPLE_PAYLOAD,
        prediction: normalized,
      })
    } catch (error) {
      const message = error?.message || 'Sample API test failed.'
      setErrorMessage(message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDownload = () => {
    downloadReportPdf({
      input: lastInput || formData,
      prediction,
      fileName: `AgriBioTrace-Report-${Date.now()}.pdf`,
    })
  }

  return (
    <div className="min-h-screen pb-10">
      <AppHeader isDark={isDark} onToggleTheme={onToggleTheme} />

      <main className="mx-auto grid w-full max-w-7xl gap-5 px-4 md:px-6 xl:grid-cols-[1.1fr_0.9fr]">
        <section className={`rounded-3xl border p-5 shadow-xl backdrop-blur-sm ${panelClass}`}>
          <div className="mb-5 flex items-center justify-between gap-3">
            <h1 className="text-2xl font-black tracking-tight">Prediction Dashboard</h1>
            <button
              type="button"
              onClick={handleRunSampleApiTest}
              disabled={isLoading}
              className="rounded-xl border border-emerald-400 px-3 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-70"
            >
              Sample API Test
            </button>
          </div>

          <PredictionForm
            formData={formData}
            errors={errors}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onReset={handleReset}
            onLoadSample={handleLoadSample}
            onAutoFill={handleAutoFill}
            isAutoFilling={isAutoFilling}
            fieldStatus={fieldStatus}
            robotIp={robotIp}
            onRobotIpChange={handleRobotIpChange}
            onUseRobot={handleUseRobot}
            isRobotLoading={isRobotLoading}
            robotStatus={robotStatus}
            isLoading={isLoading}
            isDark={isDark}
          />

          <div className="mt-6">
            <PredictionHistory items={history} onReuse={setFormData} isDark={isDark} />
          </div>
        </section>

        <div ref={reportRef} className="transition-all duration-500">
          <ResultCard
            prediction={prediction}
            isLoading={isLoading}
            errorMessage={errorMessage}
            onDownload={handleDownload}
            isDark={isDark}
          />
        </div>
      </main>

      <Footer isDark={isDark} />
    </div>
  )
}

export default PredictionPage
