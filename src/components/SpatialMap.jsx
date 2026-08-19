/**
 * Copyright (c) 2026 Ujjwal Kumar Bhowmick
 * Developer: Ujjwal Kumar Bhowmick
 * Email: ujjwalkumarbhowmick30@gmail.com
 */

import React, { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Flame, Factory, Wind, AlertCircle, Eye, Satellite, Layers, RefreshCw, Zap, ShieldAlert } from 'lucide-react';

// Fix standard Leaflet default icon paths in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom HTML Markers
const createHotspotIcon = (type, severity) => {
  let bgColor = 'bg-rose-600';
  let borderColor = 'border-rose-400';
  let iconSvg = '🔥';

  if (type.includes('Industrial')) {
    bgColor = 'bg-amber-600';
    borderColor = 'border-amber-400';
    iconSvg = '🏭';
  } else if (type.includes('Port') || type.includes('Construction')) {
    bgColor = 'bg-blue-600';
    borderColor = 'border-blue-400';
    iconSvg = '🚜';
  }

  const html = `
    <div class="relative flex items-center justify-center">
      <span class="animate-ping absolute inline-flex h-8 w-8 rounded-full ${bgColor} opacity-60"></span>
      <div class="relative w-8 h-8 rounded-full ${bgColor} border-2 ${borderColor} shadow-lg shadow-black flex items-center justify-center text-sm font-bold text-white">
        ${iconSvg}
      </div>
    </div>
  `;

  return L.divAnchor ? L.divAnchor : L.divIcon({
    html,
    className: 'custom-map-icon',
    iconSize: [32, 32],
    iconAnchor: [16, 16]
  });
};

// Component to dynamically re-center Leaflet map when corridor changes
function MapViewSetter({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, zoom, { duration: 1.5 });
  }, [center, zoom, map]);
  return null;
}

// Wind Particle Dispersion Canvas Overlay
function WindVectorCanvasOverlay({ enabled, windSpeed, windDir }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationFrameId;
    let width = (canvas.width = canvas.parentElement.clientWidth);
    let height = (canvas.height = canvas.parentElement.clientHeight);

    // Generate random wind particles
    const particleCount = 85;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() * 1.5 + 0.8) * (windSpeed / 10),
      vy: (Math.random() * 0.8 - 0.4),
      size: Math.random() * 2 + 1,
      alpha: Math.random() * 0.6 + 0.2,
      life: Math.random() * 100
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life += 0.5;

        if (p.x > width || p.y < 0 || p.y > height || p.life > 120) {
          p.x = 0;
          p.y = Math.random() * height;
          p.life = 0;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(56, 189, 248, ${p.alpha})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = 'rgba(56, 189, 248, 0.8)';
        ctx.fill();

        // Draw small wind direction tail
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 6, p.y - p.vy * 6);
        ctx.strokeStyle = `rgba(56, 189, 248, ${p.alpha * 0.5})`;
        ctx.lineWidth = p.size;
        ctx.stroke();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      if (canvas && canvas.parentElement) {
        width = canvas.width = canvas.parentElement.clientWidth;
        height = canvas.height = canvas.parentElement.clientHeight;
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [enabled, windSpeed, windDir]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-[10] opacity-80"
    />
  );
}

export default function SpatialMap({
  selectedCorridor,
  hotspots,
  citizenReports,
  onSelectHotspot,
  onSelectReport
}) {
  const [activeLayer, setActiveLayer] = useState('sentinel'); // 'sentinel', 'modis', 'standard'
  const [showWindVectors, setShowWindVectors] = useState(true);
  const [showHeatmaps, setShowHeatmaps] = useState(true);

  return (
    <div className="relative w-full h-full flex flex-col rounded-2xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-950">
      
      {/* Map Control Bar Overlay */}
      <div className="absolute top-3 left-3 z-[400] flex flex-wrap items-center gap-2 bg-[#0f172a]/90 backdrop-blur-md p-2 rounded-xl border border-slate-800 text-xs shadow-xl">
        <div className="flex items-center gap-1.5 font-semibold text-slate-200 px-2 border-r border-slate-700">
          <Satellite className="w-4 h-4 text-cyan-400" />
          <span>Satellite Layer:</span>
        </div>

        <button
          onClick={() => setActiveLayer('sentinel')}
          className={`px-2.5 py-1 rounded-lg transition-all ${
            activeLayer === 'sentinel'
              ? 'bg-cyan-600 text-white font-semibold shadow-md shadow-cyan-900/50'
              : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
          }`}
        >
          Sentinel-5P NO2 Column
        </button>

        <button
          onClick={() => setActiveLayer('modis')}
          className={`px-2.5 py-1 rounded-lg transition-all ${
            activeLayer === 'modis'
              ? 'bg-amber-600 text-white font-semibold shadow-md shadow-amber-900/50'
              : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
          }`}
        >
          MODIS Stubble / Fire
        </button>

        <button
          onClick={() => setActiveLayer('standard')}
          className={`px-2.5 py-1 rounded-lg transition-all ${
            activeLayer === 'standard'
              ? 'bg-slate-700 text-white font-semibold'
              : 'bg-slate-800/80 text-slate-400 hover:bg-slate-700'
          }`}
        >
          Base Cartography
        </button>

        <div className="h-4 w-px bg-slate-700 mx-1"></div>

        {/* Toggles */}
        <button
          onClick={() => setShowWindVectors(!showWindVectors)}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-lg transition-all ${
            showWindVectors
              ? 'bg-emerald-950 text-emerald-400 border border-emerald-700/80 font-medium'
              : 'bg-slate-800/80 text-slate-400'
          }`}
        >
          <Wind className="w-3.5 h-3.5" />
          <span>Wind Particles</span>
        </button>

        <button
          onClick={() => setShowHeatmaps(!showHeatmaps)}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-lg transition-all ${
            showHeatmaps
              ? 'bg-purple-950 text-purple-400 border border-purple-700/80 font-medium'
              : 'bg-slate-800/80 text-slate-400'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Plume Radii</span>
        </button>
      </div>

      {/* Corridor Key Stats Overlay Badge (Top Right) */}
      <div className="absolute top-3 right-3 z-[400] bg-[#0f172a]/95 backdrop-blur-md px-3 py-2 rounded-xl border border-slate-800 text-xs shadow-xl min-w-[200px]">
        <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-1.5 mb-1.5">
          <span className="font-semibold text-slate-300 flex items-center gap-1.5">
            <span>{selectedCorridor.flag}</span>
            <span>{selectedCorridor.country}</span>
          </span>
          <span className="font-mono text-[10px] text-cyan-400 bg-cyan-950 px-1.5 py-0.5 rounded border border-cyan-800">
            AQI {selectedCorridor.aqi}
          </span>
        </div>
        
        <div className="space-y-1 text-[11px] text-slate-300">
          <div className="flex justify-between">
            <span className="text-slate-400">Primary Pollutant:</span>
            <span className="font-mono font-semibold text-rose-400">{selectedCorridor.primaryPollutant} ({selectedCorridor.pollutantVal} µg/m³)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Wind Velocity:</span>
            <span className="font-mono text-cyan-300">{selectedCorridor.windSpeed} km/h {selectedCorridor.windDir}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Trans-Boundary Risk:</span>
            <span className="font-medium text-amber-400">{selectedCorridor.transboundaryRisk.split(' ')[0]}</span>
          </div>
        </div>
      </div>

      {/* Leaflet Map */}
      <div className="relative flex-1 w-full h-full">
        <MapContainer
          center={selectedCorridor.center}
          zoom={selectedCorridor.zoom}
          scrollWheelZoom={true}
          className="w-full h-full"
        >
          <MapViewSetter center={selectedCorridor.center} zoom={selectedCorridor.zoom} />

          {/* Dark Tile Layer */}
          <TileLayer
            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />

          {/* Simulated Satellite Overlay Colors */}
          {activeLayer === 'sentinel' && (
            <Circle
              center={selectedCorridor.center}
              radius={80000}
              pathOptions={{
                color: '#38bdf8',
                fillColor: '#38bdf8',
                fillOpacity: 0.18,
                stroke: true,
                dashArray: '4, 8'
              }}
            />
          )}

          {activeLayer === 'modis' && (
            <Circle
              center={selectedCorridor.center}
              radius={70000}
              pathOptions={{
                color: '#f59e0b',
                fillColor: '#f97316',
                fillOpacity: 0.22,
                stroke: true
              }}
            />
          )}

          {/* Hotspot Plume Heatmap Circles & Markers */}
          {hotspots.map((hs) => (
            <React.Fragment key={hs.id}>
              {showHeatmaps && (
                <Circle
                  center={[hs.lat, hs.lng]}
                  radius={hs.severity === 'Critical' ? 14000 : 8000}
                  pathOptions={{
                    color: hs.severity === 'Critical' ? '#f43f5e' : '#f59e0b',
                    fillColor: hs.severity === 'Critical' ? '#f43f5e' : '#f59e0b',
                    fillOpacity: 0.28
                  }}
                />
              )}

              <Marker
                position={[hs.lat, hs.lng]}
                icon={createHotspotIcon(hs.type, hs.severity)}
                eventHandlers={{
                  click: () => onSelectHotspot(hs)
                }}
              >
                <Popup className="dark-popup">
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-700 pb-1 gap-2">
                      <span className="font-bold text-slate-100 flex items-center gap-1">
                        <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                        {hs.sourceName}
                      </span>
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-rose-950 text-rose-400 border border-rose-800">
                        {hs.severity}
                      </span>
                    </div>

                    <div className="space-y-1 text-slate-300">
                      <p className="text-[11px] leading-tight text-slate-400">{hs.details}</p>
                      <div className="flex justify-between font-mono pt-1 text-[11px]">
                        <span>{hs.pollutant}: <strong className="text-rose-400">{hs.value}</strong></span>
                        <span>AQI Impact: <strong className="text-amber-400">+{hs.aqiImpact}</strong></span>
                      </div>
                      <div className="flex justify-between text-[10px] text-slate-400 pt-1">
                        <span>AI Confidence: <strong className="text-emerald-400">{hs.confidence}</strong></span>
                        <span>{hs.timestamp}</span>
                      </div>
                    </div>
                  </div>
                </Popup>
              </Marker>
            </React.Fragment>
          ))}

          {/* Citizen Report Markers */}
          {citizenReports.map((cr) => (
            <Marker
              key={cr.id}
              position={[cr.lat, cr.lng]}
              eventHandlers={{
                click: () => onSelectReport(cr)
              }}
            >
              <Popup>
                <div className="space-y-1.5 text-xs max-w-[220px]">
                  <div className="font-bold text-cyan-300 border-b border-slate-700 pb-1">
                    📸 {cr.locationName}
                  </div>
                  <img
                    src={cr.imageUrl}
                    alt="Citizen report"
                    className="w-full h-24 object-cover rounded-lg border border-slate-700"
                  />
                  <div className="text-[11px] text-slate-300 font-mono">
                    <div>Source: <span className="text-amber-400">{cr.aiAnalysis.sourceClassification}</span></div>
                    <div>Opacity: <span className="text-emerald-400">{cr.aiAnalysis.smokeDensityOpacity}</span></div>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}

        </MapContainer>

        {/* Wind Particles Overlay */}
        <WindVectorCanvasOverlay
          enabled={showWindVectors}
          windSpeed={selectedCorridor.windSpeed}
          windDir={selectedCorridor.windDir}
        />
      </div>

      {/* Bottom Map Legend */}
      <div className="bg-[#0b1120] border-t border-slate-800 p-2.5 px-4 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-3">
        <div className="flex items-center gap-4">
          <span className="font-semibold text-slate-300 flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            Detection Sources:
          </span>
          <span className="flex items-center gap-1 text-[#38bdf8]">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block"></span> Sentinel-5P TROPOMI
          </span>
          <span className="flex items-center gap-1 text-[#f59e0b]">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"></span> MODIS Stubble/Wildfire
          </span>
          <span className="flex items-center gap-1 text-[#10b981]">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"></span> Citizen Sensors & Crowd-Air
          </span>
        </div>

        <div className="flex items-center gap-3 font-mono text-[11px]">
          <span>AQI Levels:</span>
          <span className="px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-400">0-50 Good</span>
          <span className="px-1.5 py-0.5 rounded bg-amber-950 text-amber-400">51-150 Moderate</span>
          <span className="px-1.5 py-0.5 rounded bg-rose-950 text-rose-400">151-300 Unhealthy</span>
          <span className="px-1.5 py-0.5 rounded bg-purple-950 text-purple-400">300+ Hazardous</span>
        </div>
      </div>

    </div>
  );
}
