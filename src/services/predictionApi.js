import axios from 'axios'

const apiClient = axios.create({
  baseURL: 'https://risk-prediction-9ts7.onrender.com',
  // Render free tier cold-starts in ~30-50s when idle; 20s would time out the first call.
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export async function fetchPrediction(payload) {
  const response = await apiClient.post('/predict', payload)
  return response.data
}

export async function runSampleApiTest() {
  const response = await apiClient.post('/predict', {
    film_type: 'PBAT',
    soil_ph: 6.2,
    soil_type: 'Loamy',
    moisture: 28.5,
    temperature: 30.1,
    uv_exposure: 4.8,
    duration: 90,
  })

  return response.data
}
