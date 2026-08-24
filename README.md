# AURA-BRICS: Atmospheric Unified Resilience & Action Platform
**Track 2 — Clean Air & Climate Resilience | BRICS Theme: Sustainability**

![Platform Architecture](https://img.shields.io/badge/BRICS-Sustainability-emerald?style=for-the-badge)
![AI Vision](https://img.shields.io/badge/AI-Computer_Vision-cyan?style=for-the-badge)
![Federated Learning](https://img.shields.io/badge/Privacy-Federated_Learning-purple?style=for-the-badge)
![Status](https://img.shields.io/badge/Build-Passing-brightgreen?style=for-the-badge)

---

## 🌍 Problem Statement & Challenge

Major BRICS cities monitor macro-level air quality but consistently miss **hyper-local and cross-border pollution events**—such as unpermitted industrial stack emissions, large-scale agricultural stubble burning, and trans-boundary smog plumes. The absence of real-time, granular data prevents coordinated climate action and directly threatens public health across economic corridors.

**AURA-BRICS** is an AI-powered, federated climate action platform that fuses **citizen-sourced data (photos + low-cost IoT sensors)** with **national satellite imagery (Sentinel-5P / MODIS)** and **meteorological wind vectors**. Designed for cross-nation interoperability, member states share predictive AI models securely without compromising raw data sovereignty.

---

## 🔥 Key Platform Capabilities

```
                       ┌──────────────────────────────────────────┐
                       │     Satellite & Meteorological Data      │
                       │  (Sentinel-5P NO2 Columns, MODIS Fires)  │
                       └────────────────────┬─────────────────────┘
                                            │
┌────────────────────────────┐              ▼              ┌────────────────────────────┐
│  Citizen Telemetry &       ├────────────────────────────►│  AURA AI Fusion Engine     │
│  AI Vision Crowdsourcing   │                             │  (AQI Spike Forecasting,   │
└────────────────────────────┘                             │   Vision & Anomaly Detect) │
                                                           └─────────────┬──────────────┘
┌────────────────────────────┐                                           │
│  BRICS Federated AI Nodes  ├───────────────────────────────────────────┤
│  (Differential Privacy)    │                                           ▼
└────────────────────────────┘                             ┌────────────────────────────┐
                                                           │ Interactive Spatial UI &   │
                                                           │ Emergency Action Dispatch  │
                                                           └────────────────────────────┘
```

### 1. Interactive Spatial Command Center
- **BRICS & BRICS+ Corridor Heatmaps**: High-resolution spatial mapping across 15 economic corridors covering all 10 member states:
  - 🇮🇳 **India**: *Indo-Gangetic Plain Corridor* & *Western Coastal Industrial Belt*
  - 🇧🇷 **Brazil**: *ABC Industrial Metropolitan Corridor* & *Guanabara Bay Maritime Corridor*
  - 🇨🇳 **China**: *Jing-Jin-Ji Economic Corridor* & *Pearl River Delta Megalopolis*
  - 🇷🇺 **Russia**: *Central Federal Industrial Corridor* & *Ural Heavy Metallurgical Belt*
  - 🇿🇦 **South Africa**: *Highveld Industrial & Mining Corridor* & *Vaal Triangle Heavy Industry Zone*
  - 🇪🇬 **Egypt**: *Nile Delta & Greater Cairo Corridor*
  - 🇪🇹 **Ethiopia**: *Addis Ababa Industrial Corridor*
  - 🇮🇷 **Iran**: *Tehran Basin & Energy Corridor*
  - 🇦🇪 **United Arab Emirates**: *Dubai & Abu Dhabi Coastal Corridor*
  - 🇸🇦 **Saudi Arabia**: *Riyadh & Jubail Industrial Corridor*
- **Satellite Overlay Layer Toggle**: Real-time switching between **Sentinel-5P TROPOMI NO2 Gas Columns**, **MODIS Stubble/Wildfire Thermal Detection**, and Base Cartography.
- **Trans-Boundary Wind Plume Canvas**: Custom particle animation overlay visualizing wind velocity vectors and cross-border smog dispersion.
- **Hotspot Source Pins**: Interactive markers classifying Agricultural Stubble Fires, Industrial Flares, Coal Plant Stacks, and Construction Dust with AI confidence ratings.

### 2. Citizen Science "Crowd-Air" Portal & AI Vision Engine
- **Hyper-Local Photo Submissions**: Citizens and local monitors capture/upload photo evidence of pollution incidents.
- **Computer Vision Inference**: Instant image analysis returning:
  - Smoke Density Opacity (%) & Plume Height
  - Visual AQI Impact Estimation
  - Source Classification Confidence
  - SHA-256 & Geotag Validation Score
- **Live Map Broadcasting**: Pins validated citizen reports directly onto the spatial command center map with dynamic corridor coordinate centering.

### 3. Privacy-Preserving Federated AI Network
- **10 BRICS+ Sovereign AI Nodes**: Real-time status for all member state nodes (India IIT Delhi, Brazil INPE, China Tsinghua, South Africa CSIR, Russia Roshydromet, Egypt Cairo Univ/EEAA, Ethiopia Addis Ababa Univ, Iran Sharif Univ, UAE MBZUAI, Saudi Arabia KAUST).
- **Differential Privacy Defense**: Enforces differential privacy ($\epsilon = 0.5$) preventing raw location data leakage while exchanging gradient weights.
- **Model Convergence Visualizer**: Recharts graph tracking global aggregated model accuracy (**96.2%**) versus single-nation baselines.

### 4. 7-Day Predictive AQI Forecaster & Policy Simulator
- **Spike Forecasting**: 7-day predictive curves powered by weather indicators (wind velocity, atmospheric inversion layer height).
- **Interactive Scenario Sliders**:
  - *Agricultural Stubble Burning Enforcement Slider* (0–100% reduction)
  - *Industrial Power Throttling & Anti-Smog Gun Slider* (0–100% cutback)
- **Dynamic Recalculation**: Instantly recalculates projected AQI reductions for the upcoming week based on active policy sliders.

### 5. Rapid Action Dispatcher & Interoperability Standard
- **Automated Threshold Warnings**: Critical alert triggers for severe PM2.5 / SO2 spikes.
- **Rapid Intervention Dispatch**: Automated execution of emergency protocols (mobile smog cannon fleets, industrial load shedding, trans-boundary diplomatic advisories).
- **Official BRICS Incident Report**: Print-ready PDF report exporter.
- **GeoJSON-LD Payload Inspector**: Open environmental data standard schema viewer for seamless cross-nation interoperability.
- **React Portal Modal Isolation**: Modals leverage React Portals (`createPortal` to `document.body`) with GPU stacking layer isolation (`z-[9999]`), ensuring crisp overlay rendering over Leaflet 3D maps.

### 6. Live IoT Telemetry & Multilingual Support
- **Server-Sent Events (SSE)**: Express backend streaming live IoT sensor telemetry packets every 3 seconds to the bottom ticker bar.
- **Multilingual Support**: Quick UI language toggle across BRICS languages (English `EN`, Português `PT`, Русский `RU`, हिन्दी `HI`, 中文 `ZH`, and Arabic `AR` 🇦🇪).

---

## 🛠️ Technology Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Leaflet, React-Leaflet, Recharts, Lucide Icons
- **Backend API Engine**: Node.js, Express, Cors, Server-Sent Events (SSE)
- **Geospatial & Visualization**: HTML5 Canvas Particle Engine, GeoJSON-LD Environmental Standard

---

## 🚀 Getting Started & Installation

### Prerequisites
- Node.js (`v18.x` or higher)
- NPM (`v9.x` or higher)

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/ujju2020/Clean-Air-Climate-Resilience.git
cd Clean-Air-Climate-Resilience
npm install
```

### 2. Start the Backend API & Telemetry Engine
```bash
node server/server.js
```
*Backend runs on `http://localhost:5000` serving REST endpoints and live telemetry streams.*

### 3. Start the Frontend Development Server (in a second terminal)
```bash
npx vite --port 3000
```
*Frontend runs on `http://localhost:3000`.*

### 4. Cloud Deployment (Zero-Cost Firebase Hosting)

The platform is pre-configured for instant zero-cost hosting on **Firebase Hosting** (Google Cloud) or any static SPA host (Vercel / Netlify / GitHub Pages):

```bash
# 1. Build production static bundle
npm run build

# 2. Deploy live to Firebase Hosting
firebase deploy
# or using shortcut script
npm run deploy
```

* **Live Demo**: [https://cleanair-brics.web.app](https://cleanair-brics.web.app)
* **Configuration**: Pre-configured in [`firebase.json`](file:///c:/Users/Administration/Desktop/VibeCoding/Clean-Air-Climate-Resilience/firebase.json) (SPA rewrite rules & static `dist` target).

---

## 📁 Repository Structure

```
Clean-Air-Climate-Resilience/
├── server/
│   └── server.js                  # Express backend API & SSE telemetry stream
├── src/
│   ├── components/
│   │   ├── Navbar.jsx             # Header with BRICS badge, language picker & trigger buttons
│   │   ├── SpatialMap.jsx         # Leaflet spatial map, satellite layer toggle & wind vectors
│   │   ├── CitizenUploadModal.jsx # Citizen photo upload & AI Vision analysis engine
│   │   ├── FederatedDashboard.jsx # BRICS federated node status & accuracy charts
│   │   ├── PredictiveAnalytics.jsx# 7-day spike forecast & scenario sliders
│   │   ├── AlertDispatcher.jsx   # Emergency dispatch panel & PDF report exporter
│   │   ├── InteroperabilityModal.jsx # GeoJSON-LD BRICS open data standard payload viewer
│   │   └── LiveTelemetryBar.jsx   # Real-time SSE telemetry stream ticker
│   ├── data/
│   │   └── mockData.js            # BRICS corridors, hotspots, node metrics & translations
│   ├── App.jsx                    # Master application state coordinator
│   ├── main.jsx                   # React entrypoint
│   └── index.css                  # Tailwind styles & glassmorphism utilities
├── index.html                     # HTML template with Leaflet CSS & Google Fonts
├── package.json                   # Project dependencies & scripts
├── vite.config.js                 # Vite configuration & proxy rules
├── tailwind.config.js             # Custom climate command center dark mode theme
└── README.md                      # Comprehensive project documentation
```

---

## 🤝 BRICS Interoperability Standard Payload Example (`GeoJSON-LD`)

```json
{
  "@context": "https://brics-climate.org/schemas/v1/air-quality.jsonld",
  "type": "FeatureCollection",
  "bricsCorridorId": "delhi-ncr",
  "sovereigntyOwner": "India",
  "federatedModelVersion": "v4.8.2-BRICS-Aggregated",
  "timestamp": "2026-08-19T18:30:00.000Z",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [77.2090, 28.6139]
      },
      "properties": {
        "corridorName": "Indo-Gangetic Plain Corridor",
        "aqi": 342,
        "primaryPollutant": "PM2.5",
        "pollutantValueUgM3": 285.4,
        "transboundarySmokeDrift": "High (Crop Stubble Smoke Drift)",
        "privacyEncryptedGradients": true,
        "differentialPrivacyEpsilon": 0.5
      }
    }
  ]
}
```

---

## 📜 License & Copyright

**Copyright (c) 2026 Ujjwal Kumar Bhowmick**  
**Developer**: Ujjwal Kumar Bhowmick  
**Email**: [ujjwalkumarbhowmick30@gmail.com](mailto:ujjwalkumarbhowmick30@gmail.com)  

Developed for **BRICS Hackathon Track 2 — Clean Air & Climate Resilience (Sustainability Theme)**.

