# AgriBioTrace Web 🌱

AI-Powered Monitoring & Risk Assessment dashboard for biodegradable film degradation prediction.

## Tech Stack

- React + Vite
- Tailwind CSS
- React Router
- Axios
- Recharts
- jsPDF + html2canvas (PDF report)

## Features

- Beautiful landing page with CTA
- Prediction dashboard with responsive two-column layout
- Full input form validation with tooltips
- API integration with loading/error states
- Degradation percentage card + progress bar
- Color-coded risk badge (Low / Medium / High)
- Degradation chart visualization
- Recommendation by risk level
- Reset form action
- Download prediction report as PDF
- Dark mode toggle
- Previous predictions saved to localStorage
- Animated transitions for results

## Project Structure

```text
src/
	components/
	pages/
	services/
	utils/
	assets/
```

## Run Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## API

- Base URL: `https://risk-prediction-9ts7.onrender.com`
- Endpoint: `POST /predict`

### Sample API Test Payload

```json
{
	"film_type": "PBAT",
	"soil_ph": 6.2,
	"soil_type": "Loamy",
	"moisture": 28.5,
	"temperature": 30.1,
	"uv_exposure": 4.8,
	"duration": 90
}
```

You can run a sample test directly in the UI via the **"Sample API Test"** button on the Prediction page.
