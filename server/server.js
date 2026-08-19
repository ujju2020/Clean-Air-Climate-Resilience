/**
 * Copyright (c) 2026 Ujjwal Kumar Bhowmick
 * Developer: Ujjwal Kumar Bhowmick
 * Email: ujjwalkumarbhowmick30@gmail.com
 */

import express from 'express';
import cors from 'cors';
import { BRICS_CORRIDORS, HOTSPOTS, FEDERATED_NODES, FORECAST_DATA, CITIZEN_REPORTS } from '../src/data/mockData.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    platform: 'AURA-BRICS Federated Engine',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Corridors endpoint
app.get('/api/corridors', (req, res) => {
  res.json({ success: true, data: BRICS_CORRIDORS });
});

// Hotspots endpoint
app.get('/api/hotspots', (req, res) => {
  const { corridor } = req.query;
  if (corridor) {
    const filtered = HOTSPOTS.filter(h => h.corridorId === corridor);
    return res.json({ success: true, count: filtered.length, data: filtered });
  }
  res.json({ success: true, count: HOTSPOTS.length, data: HOTSPOTS });
});

// Federated Learning Node Metrics
app.get('/api/federated', (req, res) => {
  res.json({
    success: true,
    globalModelVersion: "v4.8.2-BRICS-Aggregated",
    globalAccuracy: "95.4%",
    privacyGuarantee: "Differential Privacy (ε = 0.5, δ = 10^-5)",
    nodes: FEDERATED_NODES
  });
});

// Forecast endpoint
app.get('/api/forecast', (req, res) => {
  res.json({ success: true, data: FORECAST_DATA });
});

// AI Computer Vision Analysis endpoint for citizen uploads
app.post('/api/vision/analyze', (req, res) => {
  const { image, lat, lng, locationName } = req.body;
  
  // Simulate AI Vision model processing delay & inference
  const opacity = (75 + Math.random() * 20).toFixed(1);
  const estimatedAQI = Math.floor(280 + Math.random() * 120);
  const confidence = (90 + Math.random() * 8).toFixed(1);
  
  const classificationOptions = [
    "Agricultural Crop Stubble Burning",
    "Unpermitted Industrial Stack Emission",
    "Wildfire / Biomass Smoke Plume",
    "Heavy Diesel Freight Queue Plume"
  ];
  const source = classificationOptions[Math.floor(Math.random() * classificationOptions.length)];

  const reportId = `cr-${Math.floor(1000 + Math.random() * 9000)}`;

  const analysisResult = {
    id: reportId,
    timestamp: "Just now",
    locationName: locationName || "Custom User Coordinates",
    lat: lat || 28.6139,
    lng: lng || 77.2090,
    imageUrl: image || "https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=600&q=80",
    aiAnalysis: {
      smokeDensityOpacity: `${opacity}%`,
      visualAQIEstimate: estimatedAQI,
      confidence: `${confidence}%`,
      sourceClassification: source,
      geotagValidated: true,
      plumeHeight: `~${Math.floor(30 + Math.random() * 60)} meters`,
      recommendedAction: "Alert Local Municipal Environmental Officer & Dispatch Anti-Smog Gun Unit"
    }
  };

  res.json({
    success: true,
    message: "Image processed successfully by AURA Vision AI Engine",
    data: analysisResult
  });
});

// Dispatch Rapid Intervention Alert
app.post('/api/alerts/dispatch', (req, res) => {
  const { corridorId, actionType, targetedHotspot, authorityNotified } = req.body;
  
  res.json({
    success: true,
    dispatchId: `DISP-${Math.floor(100000 + Math.random() * 900000)}`,
    status: "DISPATCHED",
    timestamp: new Date().toISOString(),
    corridorId: corridorId || "delhi-ncr",
    actionType: actionType || "Anti-Smog Cannon & Industrial Power Throttling",
    targetedHotspot: targetedHotspot || "Patiala Stubble Cluster",
    authorityNotified: authorityNotified || "BRICS Joint Climate Rapid Response Unit",
    projectedAQIReduction: "-85 PM2.5 in 4 hours",
    interoperabilityPayloadSent: true
  });
});

// Server-Sent Events (SSE) Live Telemetry Stream
app.get('/api/telemetry/stream', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  const intervalId = setInterval(() => {
    const randomCorridor = BRICS_CORRIDORS[Math.floor(Math.random() * BRICS_CORRIDORS.length)];
    const deltaAQI = Math.floor((Math.random() - 0.5) * 10);
    
    const telemetryPacket = {
      sensorId: `IOT-${randomCorridor.id.toUpperCase()}-${Math.floor(10 + Math.random() * 90)}`,
      corridorId: randomCorridor.id,
      corridorName: randomCorridor.name,
      flag: randomCorridor.flag,
      currentAQI: Math.max(30, randomCorridor.aqi + deltaAQI),
      pm25: (randomCorridor.pollutantVal + (Math.random() - 0.5) * 8).toFixed(1),
      windSpeed: (randomCorridor.windSpeed + (Math.random() - 0.5) * 2).toFixed(1),
      timestamp: new Date().toLocaleTimeString()
    };

    res.write(`data: ${JSON.stringify(telemetryPacket)}\n\n`);
  }, 3000);

  req.on('close', () => {
    clearInterval(intervalId);
  });
});

app.listen(PORT, () => {
  console.log(`[AURA-BRICS Server] Running on http://localhost:${PORT}`);
});
