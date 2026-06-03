import Tooltip from './Tooltip'
import { FILM_TYPES, SOIL_TYPES, TOOLTIP_MAP } from '../utils/constants'

function Label({ htmlFor, title, tooltip }) {
  return (
    <label htmlFor={htmlFor} className="mb-1 inline-flex items-center text-sm font-semibold">
      {title}
      <Tooltip text={tooltip} />
    </label>
  )
}

function SliderWithInput({ id, name, value, min, max, step, unit, onChange, isDark }) {
  return (
    <div className="space-y-2">
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(name, Number(event.target.value))}
        className="w-full"
      />
      <div className="relative">
        <input
          type="number"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => onChange(name, Number(event.target.value))}
          className={`w-full rounded-lg border px-3 py-2 text-sm outline-none transition focus:ring-2 ${
            isDark
              ? 'border-slate-600 bg-slate-800 text-slate-100 focus:ring-emerald-500'
              : 'border-emerald-200 bg-white text-slate-800 focus:ring-emerald-300'
          }`}
        />
        <span className="pointer-events-none absolute right-3 top-2.5 text-xs text-slate-400">{unit}</span>
      </div>
    </div>
  )
}

function PredictionForm({
  formData,
  errors,
  onChange,
  onSubmit,
  onReset,
  onLoadSample,
  onAutoFill,
  isAutoFilling,
  fieldStatus,
  robotIp,
  onRobotIpChange,
  onUseRobot,
  isRobotLoading,
  robotStatus,
  isLoading,
  isDark,
}) {
  const inputClasses = `w-full rounded-lg border px-3 py-2 text-sm outline-none transition focus:ring-2 ${
    isDark
      ? 'border-slate-600 bg-slate-800 text-slate-100 focus:ring-emerald-500'
      : 'border-emerald-200 bg-white text-slate-800 focus:ring-emerald-300'
  }`

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div
        className={`rounded-xl border p-3 ${
          isDark ? 'border-emerald-700/50 bg-emerald-900/20' : 'border-emerald-300 bg-emerald-50'
        }`}
      >
        <button
          type="button"
          onClick={onAutoFill}
          disabled={isAutoFilling}
          className="w-full rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isAutoFilling ? 'Fetching field data…' : '📍 Auto-fill from field (location → UV + soil pH)'}
        </button>
        {fieldStatus && (
          <p className={`mt-2 text-xs ${isDark ? 'text-emerald-200' : 'text-emerald-800'}`}>{fieldStatus}</p>
        )}

        <div className="mt-3 flex gap-2">
          <input
            type="text"
            value={robotIp}
            onChange={(event) => onRobotIpChange(event.target.value)}
            placeholder="robot IP e.g. 192.168.4.1"
            className={`w-32 flex-1 rounded-lg border px-2 py-2 text-xs outline-none transition focus:ring-2 ${
              isDark
                ? 'border-slate-600 bg-slate-800 text-slate-100 focus:ring-emerald-500'
                : 'border-emerald-200 bg-white text-slate-800 focus:ring-emerald-300'
            }`}
          />
          <button
            type="button"
            onClick={onUseRobot}
            disabled={isRobotLoading}
            className="whitespace-nowrap rounded-lg border border-emerald-500 px-3 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isRobotLoading ? 'Reading…' : '🤖 Use robot sensors'}
          </button>
        </div>
        {robotStatus && (
          <p className={`mt-2 text-xs ${isDark ? 'text-emerald-200' : 'text-emerald-800'}`}>{robotStatus}</p>
        )}
      </div>

      <div>
        <Label htmlFor="film_type" title="Film Type" tooltip={TOOLTIP_MAP.film_type} />
        <select id="film_type" value={formData.film_type} onChange={(event) => onChange('film_type', event.target.value)} className={inputClasses}>
          {FILM_TYPES.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.film_type && <p className="mt-1 text-xs text-red-500">{errors.film_type}</p>}
      </div>

      <div>
        <Label htmlFor="soil_ph" title="Soil pH (4–9)" tooltip={TOOLTIP_MAP.soil_ph} />
        <input
          id="soil_ph"
          type="number"
          value={formData.soil_ph}
          onChange={(event) => onChange('soil_ph', Number(event.target.value))}
          min={4}
          max={9}
          step={0.1}
          className={inputClasses}
        />
        {errors.soil_ph && <p className="mt-1 text-xs text-red-500">{errors.soil_ph}</p>}
      </div>

      <div>
        <Label htmlFor="soil_type" title="Soil Type" tooltip={TOOLTIP_MAP.soil_type} />
        <select id="soil_type" value={formData.soil_type} onChange={(event) => onChange('soil_type', event.target.value)} className={inputClasses}>
          {SOIL_TYPES.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.soil_type && <p className="mt-1 text-xs text-red-500">{errors.soil_type}</p>}
      </div>

      <div>
        <Label htmlFor="moisture" title="Moisture (%)" tooltip={TOOLTIP_MAP.moisture} />
        <SliderWithInput
          id="moisture"
          name="moisture"
          value={formData.moisture}
          min={0}
          max={100}
          step={0.1}
          unit="%"
          onChange={onChange}
          isDark={isDark}
        />
        {errors.moisture && <p className="mt-1 text-xs text-red-500">{errors.moisture}</p>}
      </div>

      <div>
        <Label htmlFor="temperature" title="Temperature (°C)" tooltip={TOOLTIP_MAP.temperature} />
        <SliderWithInput
          id="temperature"
          name="temperature"
          value={formData.temperature}
          min={-20}
          max={80}
          step={0.1}
          unit="°C"
          onChange={onChange}
          isDark={isDark}
        />
        {errors.temperature && <p className="mt-1 text-xs text-red-500">{errors.temperature}</p>}
      </div>

      <div>
        <Label htmlFor="uv_exposure" title="UV Exposure (0–12)" tooltip={TOOLTIP_MAP.uv_exposure} />
        <SliderWithInput
          id="uv_exposure"
          name="uv_exposure"
          value={formData.uv_exposure}
          min={0}
          max={12}
          step={0.1}
          unit="hr"
          onChange={onChange}
          isDark={isDark}
        />
        {errors.uv_exposure && <p className="mt-1 text-xs text-red-500">{errors.uv_exposure}</p>}
      </div>

      <div>
        <Label htmlFor="duration" title="Duration (Days)" tooltip={TOOLTIP_MAP.duration} />
        <input
          id="duration"
          type="number"
          value={formData.duration}
          onChange={(event) => onChange('duration', Number(event.target.value))}
          min={1}
          step={1}
          className={inputClasses}
        />
        {errors.duration && <p className="mt-1 text-xs text-red-500">{errors.duration}</p>}
      </div>

      <div className="grid gap-2 pt-2 sm:grid-cols-2">
        <button
          type="submit"
          disabled={isLoading}
          className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isLoading ? 'Analyzing...' : 'Predict Risk'}
        </button>
        <button
          type="button"
          onClick={onReset}
          className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${
            isDark
              ? 'border-slate-600 text-slate-200 hover:bg-slate-800'
              : 'border-emerald-300 text-emerald-700 hover:bg-emerald-100'
          }`}
        >
          Reset
        </button>
      </div>

      <button
        type="button"
        onClick={onLoadSample}
        className={`w-full rounded-xl border px-4 py-2 text-sm font-medium transition ${
          isDark
            ? 'border-slate-600 text-slate-200 hover:bg-slate-800'
            : 'border-emerald-300 text-emerald-700 hover:bg-emerald-100'
        }`}
      >
        Load Sample API Test Data
      </button>
    </form>
  )
}

export default PredictionForm
