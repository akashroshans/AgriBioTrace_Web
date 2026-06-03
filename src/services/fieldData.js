import axios from 'axios'
import { DEFAULT_LOCATION, DEFAULT_SOIL_PH, DEFAULT_TEMPERATURE_C } from '../utils/constants'

// Field location comes from the DASHBOARD (browser geolocation), not the robot's Neo-6M
// (which is unreliable). Falls back to the configured default (UST Global, Trivandrum).
export function getFieldLocation() {
  return new Promise((resolve) => {
    if (!('geolocation' in navigator)) {
      resolve({ ...DEFAULT_LOCATION, source: 'default' })
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) =>
        resolve({
          lat: Number(pos.coords.latitude.toFixed(5)),
          lng: Number(pos.coords.longitude.toFixed(5)),
          label: 'Current GPS location',
          source: 'browser',
        }),
      () => resolve({ ...DEFAULT_LOCATION, source: 'default' }),
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 },
    )
  })
}

// Live weather by geopoint from Open-Meteo (free, no API key):
//  - uv_exposure: daily sunshine hours (sunshine_duration/3600) -> the model's "uv_exposure"
//  - temperature: the CURRENT air temperature (temperature_2m)
export async function fetchWeather(lat, lng) {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}` +
    `&current=temperature_2m&daily=uv_index_max,sunshine_duration&timezone=auto&forecast_days=1`
  const { data } = await axios.get(url, { timeout: 15000 })
  const seconds = data?.daily?.sunshine_duration?.[0]
  const uvIndexMax = data?.daily?.uv_index_max?.[0]
  const tempC = data?.current?.temperature_2m
  const hours = Number.isFinite(seconds) ? Math.min(12, Math.max(0, seconds / 3600)) : null
  return {
    uv_exposure: hours == null ? null : Number(hours.toFixed(1)),
    uv_index_max: Number.isFinite(uvIndexMax) ? uvIndexMax : null,
    temperature: Number.isFinite(tempC) ? Number(tempC.toFixed(1)) : null,
  }
}

// Topsoil pH (0-5 cm) from ISRIC SoilGrids by geopoint. Returns null at no-soil pixels
// (e.g. built-up land like the campus) -> we fall back to DEFAULT_SOIL_PH. phh2o is pH x d_factor.
export async function fetchSoilPh(lat, lng) {
  try {
    const url =
      `https://rest.isric.org/soilgrids/v2.0/properties/query?lon=${lng}&lat=${lat}` +
      `&property=phh2o&depth=0-5cm&value=mean`
    const { data } = await axios.get(url, { timeout: 20000 })
    const layer = data?.properties?.layers?.[0]
    const raw = layer?.depths?.[0]?.values?.mean
    const dFactor = layer?.unit_measure?.d_factor ?? 10
    if (raw == null) return { soil_ph: DEFAULT_SOIL_PH, source: 'default (no soil data here)' }
    return { soil_ph: Number((raw / dFactor).toFixed(1)), source: 'SoilGrids' }
  } catch {
    return { soil_ph: DEFAULT_SOIL_PH, source: 'default (API unreachable)' }
  }
}

// One call: resolve location, then fetch weather (UV + current temperature) + soil pH in parallel.
export async function autofillFieldData() {
  const location = await getFieldLocation()
  const [weather, ph] = await Promise.all([
    fetchWeather(location.lat, location.lng).catch(() => ({ uv_exposure: null, uv_index_max: null, temperature: null })),
    fetchSoilPh(location.lat, location.lng),
  ])
  return {
    location,
    uv: { uv_exposure: weather.uv_exposure, uv_index_max: weather.uv_index_max },
    temperature: weather.temperature ?? DEFAULT_TEMPERATURE_C,
    temperatureSource: weather.temperature == null ? `default ${DEFAULT_TEMPERATURE_C}°C` : 'Open-Meteo',
    ph,
  }
}
