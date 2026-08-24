/**
 * Copyright (c) 2026 Ujjwal Kumar Bhowmick
 * Developer: Ujjwal Kumar Bhowmick
 * Email: ujjwalkumarbhowmick30@gmail.com
 */

import React from 'react';
import { createPortal } from 'react-dom';
import { X, FileCode2, Copy, CheckCircle2, ShieldCheck, Globe } from 'lucide-react';

export default function InteroperabilityModal({ isOpen, onClose, selectedCorridor }) {
  const [copied, setCopied] = React.useState(false);

  if (!isOpen || !selectedCorridor) return null;

  const geoJsonSchema = {
    "@context": "https://brics-climate.org/schemas/v1/air-quality.jsonld",
    "type": "FeatureCollection",
    "bricsCorridorId": selectedCorridor.id || "unknown",
    "sovereigntyOwner": selectedCorridor.country || "BRICS Member",
    "federatedModelVersion": "v4.8.2-BRICS-Aggregated",
    "timestamp": new Date().toISOString(),
    "features": [
      {
        "type": "Feature",
        "geometry": {
          "type": "Point",
          "coordinates": selectedCorridor.center ? [selectedCorridor.center[1], selectedCorridor.center[0]] : [0, 0]
        },
        "properties": {
          "corridorName": selectedCorridor.name || "BRICS Corridor",
          "aqi": selectedCorridor.aqi || 0,
          "primaryPollutant": selectedCorridor.primaryPollutant || "PM2.5",
          "pollutantValueUgM3": selectedCorridor.pollutantVal || 0,
          "transboundarySmokeDrift": selectedCorridor.transboundaryRisk || "Moderate",
          "privacyEncryptedGradients": true,
          "differentialPrivacyEpsilon": 0.5
        }
      }
    ]
  };

  const jsonString = JSON.stringify(geoJsonSchema, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md isolate">
      <div className="relative w-full max-w-2xl bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] text-slate-100">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white">
              <FileCode2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base text-slate-100 flex items-center gap-2">
                BRICS Open Climate Data Standard
                <span className="text-[10px] font-mono bg-cyan-950 text-cyan-400 px-2 py-0.5 rounded border border-cyan-800">
                  GeoJSON-LD Interoperable
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Standardized data payload for cross-nation model weight sharing & sensor data exchange.
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* JSON Display */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1 bg-slate-900">
          <div className="flex justify-between items-center text-xs">
            <span className="font-mono text-slate-400">Payload Schema: GeoJSON-LD v1.2</span>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-mono text-xs bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800 cursor-pointer"
            >
              {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied to Clipboard' : 'Copy JSON'}</span>
            </button>
          </div>

          <pre className="bg-[#090d16] p-4 rounded-xl border border-slate-800 text-cyan-300 text-xs font-mono overflow-x-auto leading-relaxed max-h-[50vh]">
            {jsonString}
          </pre>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-800 bg-slate-900 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold cursor-pointer"
          >
            Close Inspector
          </button>
        </div>

      </div>
    </div>,
    document.body
  );
}
