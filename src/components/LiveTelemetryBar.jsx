/**
 * Copyright (c) 2026 Ujjwal Kumar Bhowmick
 * Developer: Ujjwal Kumar Bhowmick
 * Email: ujjwalkumarbhowmick30@gmail.com
 */

import React, { useEffect, useState } from 'react';
import { Radio, Activity, RefreshCw } from 'lucide-react';

export default function LiveTelemetryBar({ onStreamStatusChange }) {
  const [telemetry, setTelemetry] = useState(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Connect to Server-Sent Events stream
    const eventSource = new EventSource('/api/telemetry/stream');

    eventSource.onopen = () => {
      setIsConnected(true);
      if (onStreamStatusChange) onStreamStatusChange(true);
    };

    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        setTelemetry(data);
      } catch (err) {
        console.error("SSE parse error", err);
      }
    };

    eventSource.onerror = (err) => {
      setIsConnected(false);
      if (onStreamStatusChange) onStreamStatusChange(false);
      eventSource.close();
    };

    return () => {
      eventSource.close();
    };
  }, []);

  return (
    <div className="bg-[#0f172a] border-t border-slate-800 text-xs px-4 py-2 flex items-center justify-between font-mono text-slate-300">
      
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1.5 font-semibold text-slate-200">
          <span className="relative flex h-2.5 w-2.5">
            {isConnected && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>}
            <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${isConnected ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
          </span>
          <span>LIVE TELEMETRY STREAM</span>
        </span>

        {telemetry ? (
          <div className="flex items-center gap-3 text-slate-400 truncate">
            <span className="text-slate-200">{telemetry.flag} {telemetry.corridorName}</span>
            <span>Sensor: <strong className="text-cyan-400">{telemetry.sensorId}</strong></span>
            <span>AQI: <strong className="text-rose-400">{telemetry.currentAQI}</strong></span>
            <span>PM2.5: <strong className="text-amber-400">{telemetry.pm25} µg/m³</strong></span>
            <span>Wind: <strong className="text-emerald-400">{telemetry.windSpeed} km/h</strong></span>
          </div>
        ) : (
          <span className="text-slate-500 italic">Receiving live IoT telemetry stream from BRICS sensors...</span>
        )}
      </div>

      <div className="hidden sm:flex items-center gap-3 text-[11px] text-slate-500">
        <span>Protocol: HTTP/2 SSE</span>
        <span>Latency: &lt; 40ms</span>
      </div>

    </div>
  );
}
