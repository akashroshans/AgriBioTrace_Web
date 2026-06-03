export const FILM_TYPES = ['PBAT', 'PLA', 'Starch-based']
export const SOIL_TYPES = ['Sandy', 'Loamy', 'Clay']

// Default field location for auto-fill (UV + soil pH) when browser geolocation is unavailable.
export const DEFAULT_LOCATION = {
  lat: 8.5574,
  lng: 76.881,
  label: 'UST Global, Technopark, Trivandrum',
}

// Fallback soil pH used when SoilGrids has no soil pixel (e.g. built-up land like the campus).
export const DEFAULT_SOIL_PH = 6.5

// Fallback temperature (°C) used when the weather API doesn't return a current value.
export const DEFAULT_TEMPERATURE_C = 30

export const INITIAL_FORM_DATA = {
  film_type: 'PBAT',
  soil_ph: 6.2,
  soil_type: 'Loamy',
  moisture: 28.5,
  temperature: 30.1,
  uv_exposure: 4.8,
  duration: 90,
}

export const SAMPLE_PAYLOAD = {
  film_type: 'PBAT',
  soil_ph: 6.2,
  soil_type: 'Loamy',
  moisture: 28.5,
  temperature: 30.1,
  uv_exposure: 4.8,
  duration: 90,
}

export const TOOLTIP_MAP = {
  film_type: 'Type of biodegradable film used in the field.',
  soil_ph: 'Soil acidity/alkalinity value between 4 and 9.',
  soil_type: 'Dominant soil composition at the deployment area.',
  moisture: 'Current soil moisture percentage (0 to 100).',
  temperature: 'Average temperature in degrees Celsius.',
  uv_exposure: 'Estimated daily UV exposure in hours (0 to 12).',
  duration: 'Total exposure duration in days.',
}

export const RISK_COLORS = {
  Low: 'bg-green-100 text-green-700 border-green-300',
  Medium: 'bg-yellow-100 text-yellow-700 border-yellow-300',
  High: 'bg-red-100 text-red-700 border-red-300',
}

export const RISK_RECOMMENDATIONS = {
  Low: 'Safe to continue usage',
  Medium: 'Monitor closely',
  High: 'Immediate action required',
}

export const THEME_CLASSES = {
  cardLight: 'bg-white/90 border-emerald-100 text-slate-800',
  cardDark: 'bg-slate-900/70 border-slate-700 text-slate-100',
  mutedLight: 'text-slate-600',
  mutedDark: 'text-slate-300',
}
