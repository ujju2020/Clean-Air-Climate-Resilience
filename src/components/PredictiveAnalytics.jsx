/**
 * Copyright (c) 2026 Ujjwal Kumar Bhowmick
 * Developer: Ujjwal Kumar Bhowmick
 * Email: ujjwalkumarbhowmick30@gmail.com
 */

import React, { useState } from 'react';
import { BarChart3, TrendingUp, Sliders, Wind, CloudRain, AlertTriangle, ShieldCheck, RefreshCw, Zap } from 'lucide-react';
import { ResponsiveContainer, ComposedChart, Line, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';
import { FORECAST_DATA } from '../data/mockData';

export default function PredictiveAnalytics({ selectedCorridor }) {
  const [stubbleReduction, setStubbleReduction] = useState(40); // 0 to 100%
  const [industrialThrottle, setIndustrialThrottle] = useState(25); // 0 to 100%
  const [forecastList, setForecastList] = useState(FORECAST_DATA);

  // Recalculate dynamic mitigation AQI curve when sliders move
  const calculatedData = forecastList.map(item => {
    const stubbleImpact = (item.stubbleRatio * (stubbleReduction / 100)) * 1.8;
    const industrialImpact = (item.industrialRatio * (industrialThrottle / 100)) * 1.4;
    const totalReduction = stubbleImpact + industrialImpact;
    const mitigatedVal = Math.max(45, Math.round(item.predictedAQI - totalReduction));

    return {
      ...item,
      dynamicMitigationAQI: mitigatedVal
    };
  });

  return (
    <div className="w-full h-full p-6 space-y-6 overflow-y-auto bg-[#090d16] text-slate-100">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-gradient-to-r from-emerald-950/60 via-slate-900 to-teal-950/60 border border-emerald-800/40 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-emerald-400" />
            <h2 className="text-xl font-bold text-white tracking-tight">
              7-Day Air Quality Spike Forecast & Mitigation Simulator
            </h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-emerald-900/80 text-emerald-300 border border-emerald-700 font-semibold">
              Corridor: {selectedCorridor.name}
            </span>
          </div>
          <p className="text-xs text-slate-400 max-w-3xl">
            Powered by LSTM-Transformer AI combining satellite aerosol thickness (AOD), ground telemetry, and meteorological boundary layer height forecasts.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-900 p-2 rounded-xl border border-slate-800 text-xs font-mono">
          <Wind className="w-4 h-4 text-cyan-400" />
          <span className="text-slate-300">Wind Vector: {selectedCorridor.windSpeed} km/h {selectedCorridor.windDir}</span>
        </div>
      </div>

      {/* Sliders & What-If Scenario Simulator Panel */}
      <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
            <Sliders className="w-4 h-4 text-cyan-400" />
            <span>Interactive Policy Intervention & Scenario Simulator</span>
          </h3>
          <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
            Real-Time Model Recalculation Active
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          
          {/* Slider 1: Stubble Burning Reduction */}
          <div className="space-y-2 bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div className="flex justify-between items-center font-medium">
              <span className="text-slate-200 flex items-center gap-1.5">
                🌾 Agricultural Stubble Burning Enforcement
              </span>
              <span className="font-mono text-cyan-400 text-sm font-bold">{stubbleReduction}% Reduction</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={stubbleReduction}
              onChange={(e) => setStubbleReduction(Number(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
            <p className="text-[11px] text-slate-400">
              Simulates deployment of bio-decomposers, happy-seeder subsidies, and drone enforcement patrols across Punjab & Haryana.
            </p>
          </div>

          {/* Slider 2: Industrial Power Throttling */}
          <div className="space-y-2 bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div className="flex justify-between items-center font-medium">
              <span className="text-slate-200 flex items-center gap-1.5">
                🏭 Industrial Stack & Coal Power Throttling
              </span>
              <span className="font-mono text-amber-400 text-sm font-bold">{industrialThrottle}% Operational Cutback</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={industrialThrottle}
              onChange={(e) => setIndustrialThrottle(Number(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
            />
            <p className="text-[11px] text-slate-400">
              Simulates automated load shedding of non-essential coal stacks and anti-smog artillery deployment in key industrial hubs.
            </p>
          </div>

        </div>
      </div>

      {/* Main Forecast Chart */}
      <div className="glass-card p-6 rounded-2xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <span>7-Day AQI Curve: Unmitigated Forecast vs Policy Intervention</span>
            </h3>
            <p className="text-xs text-slate-400">
              Bars indicate unmitigated AI baseline forecast; purple line indicates projected AQI under configured policy interventions.
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="flex items-center gap-1.5 text-rose-400">
              <span className="w-3 h-3 rounded bg-rose-500/80 inline-block"></span> Baseline AQI
            </span>
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-3 h-3 rounded bg-emerald-400 inline-block"></span> Mitigated AQI
            </span>
          </div>
        </div>

        <div className="w-full h-80 pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={calculatedData} margin={{ top: 15, right: 15, left: -15, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="day" stroke="#64748b" tick={{ fontSize: 12 }} />
              <YAxis domain={[0, 480]} stroke="#64748b" tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', fontSize: '12px' }}
              />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
              <Bar dataKey="predictedAQI" fill="#f43f5e" radius={[6, 6, 0, 0]} opacity={0.75} name="Unmitigated AI Forecast (AQI)" />
              <Line type="monotone" dataKey="dynamicMitigationAQI" stroke="#10b981" strokeWidth={3} dot={{ r: 5, fill: '#10b981' }} name="Projected Mitigated AQI" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Forecast Insight Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-xs space-y-1">
            <span className="text-slate-400 block font-medium">Peak Forecasted Spike:</span>
            <div className="text-lg font-bold text-rose-400 font-mono">425 AQI (Friday)</div>
            <p className="text-[11px] text-slate-400">Caused by low wind velocity (4.8 km/h) & thermal inversion.</p>
          </div>

          <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-xs space-y-1">
            <span className="text-slate-400 block font-medium">Maximum Policy Impact:</span>
            <div className="text-lg font-bold text-emerald-400 font-mono">-215 AQI Drop</div>
            <p className="text-[11px] text-slate-400">Achievable when stubble enforcement is maintained above 60%.</p>
          </div>

          <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-xs space-y-1">
            <span className="text-slate-400 block font-medium">Cross-Border Advisory:</span>
            <div className="text-lg font-bold text-amber-400 font-mono">Plume Drift Warning</div>
            <p className="text-[11px] text-slate-400">Smoke drift expected to cross neighboring economic borders within 36h.</p>
          </div>
        </div>

      </div>

    </div>
  );
}
