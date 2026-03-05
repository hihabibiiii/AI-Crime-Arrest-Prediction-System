# AI Crime Hotspot Intelligence Dashboard (Frontend)

This repository contains the React frontend for the AI Crime Hotspot Predictor project. It is built with Vite, Tailwind CSS, React Leaflet, and Axios.

## Features

- Heatmap visualization of crime hotspots via Leaflet and leaflet.heat
- Risk prediction form interacting with a FastAPI backend
- Cyber‑modern dark theme with glassmorphism cards and neon cyan glow
- Responsive two‑column layout that stacks on mobile

## Setup

1. **Environment**
   - Copy `.env.example` to `.env` and set the `VITE_API_BASE_URL` to your API base URL (for instance `http://localhost:8000`).
   - The frontend will prefix all requests with this base URL.

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run development server**

   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173` by default.

4. **Build for production**

   ```bash
   npm run build
   ```

## Directory structure

```
src/
  api.js                 # Axios instance
  components/
    HotspotMap.jsx       # Map + heat layer
    RiskForm.jsx         # Prediction form
  pages/
    Dashboard.jsx        # Main dashboard page
  App.jsx
  main.jsx
  index.css              # Tailwind and custom styles
```

## Styling and Theming

- Glass cards use `bg-black/40 backdrop-blur-lg border border-cyan-500/30 rounded-2xl`.
- Headings employ a neon gradient via `bg-gradient-to-r from-cyan-400 to-blue-600 text-transparent bg-clip-text`.
- Map container has a soft cyan glow border defined by the `.glow-border` class.
- Loading spinner uses Tailwind `animate-spin` utility.

## API Endpoints Used

- `GET /top-hotspots` – returns an array of `{ lat, lon, risk_score }` objects.
- `POST /predict-risk` – accepts `{ lat, lon, hour, day_of_week, month }` and responds with risk score and level.

## Notes

- Map is centered on Chicago by default; modify coordinates in `HotspotMap.jsx` if needed.
- State is managed with `useState` and `useEffect` hooks; Axios handles HTTP calls.

---
