export function validatePredictionPayload(data) {
  const errors = {}

  if (!data.film_type) errors.film_type = 'Film type is required.'
  if (!data.soil_type) errors.soil_type = 'Soil type is required.'

  if (Number.isNaN(Number(data.soil_ph)) || Number(data.soil_ph) < 4 || Number(data.soil_ph) > 9) {
    errors.soil_ph = 'Soil pH must be between 4 and 9.'
  }

  if (Number.isNaN(Number(data.moisture)) || Number(data.moisture) < 0 || Number(data.moisture) > 100) {
    errors.moisture = 'Moisture must be between 0 and 100%.'
  }

  if (Number.isNaN(Number(data.temperature)) || Number(data.temperature) < -20 || Number(data.temperature) > 80) {
    errors.temperature = 'Temperature must be between -20°C and 80°C.'
  }

  if (Number.isNaN(Number(data.uv_exposure)) || Number(data.uv_exposure) < 0 || Number(data.uv_exposure) > 12) {
    errors.uv_exposure = 'UV exposure must be between 0 and 12.'
  }

  if (Number.isNaN(Number(data.duration)) || Number(data.duration) <= 0) {
    errors.duration = 'Duration must be greater than 0 days.'
  }

  return errors
}

export function buildRequestPayload(data) {
  return {
    film_type: data.film_type,
    soil_ph: Number(data.soil_ph),
    soil_type: data.soil_type,
    moisture: Number(data.moisture),
    temperature: Number(data.temperature),
    uv_exposure: Number(data.uv_exposure),
    duration: Number(data.duration),
  }
}
