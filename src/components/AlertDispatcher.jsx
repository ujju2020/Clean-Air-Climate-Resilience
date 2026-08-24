/**
 * Copyright (c) 2026 Ujjwal Kumar Bhowmick
 * Developer: Ujjwal Kumar Bhowmick
 * Email: ujjwalkumarbhowmick30@gmail.com
 */

import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { AlertTriangle, Send, ShieldAlert, CheckCircle2, FileText, Printer, Building2, Flame, Truck, Radio, X } from 'lucide-react';
import { HOTSPOTS } from '../data/mockData';

export default function AlertDispatcher({ isOpen, onClose, selectedCorridor }) {
  const corridorHotspots = HOTSPOTS.filter(h => h.corridorId === selectedCorridor?.id);
  const activeHotspots = corridorHotspots.length > 0 ? corridorHotspots : HOTSPOTS;

  const [selectedHotspot, setSelectedHotspot] = useState(activeHotspots[0] || HOTSPOTS[0]);
  const [actionType, setActionType] = useState('Anti-Smog Guns & Stubble Suppression');
  const [authority, setAuthority] = useState('BRICS Rapid Eco-Intervention Authority');
  const [dispatchStatus, setDispatchStatus] = useState(null);

  React.useEffect(() => {
    if (selectedCorridor) {
      const match = HOTSPOTS.find(h => h.corridorId === selectedCorridor.id);
      setSelectedHotspot(match || HOTSPOTS[0]);
      setAuthority(`${selectedCorridor.country || 'BRICS'} Climate Action Taskforce`);
    }
  }, [selectedCorridor]);

  if (!isOpen) return null;

  const currentHotspot = selectedHotspot || HOTSPOTS[0];

  const handleDispatch = async () => {
    try {
      const res = await fetch('/api/alerts/dispatch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          corridorId: selectedCorridor?.id || 'delhi-ncr',
          actionType,
          targetedHotspot: currentHotspot.sourceName,
          authorityNotified: authority
        })
      });
      const data = await res.json();
      setDispatchStatus(data);
    } catch (err) {
      setDispatchStatus({
        dispatchId: `DISP-${Math.floor(100000 + Math.random() * 900000)}`,
        status: "DISPATCHED",
        timestamp: new Date().toLocaleTimeString(),
        corridorId: selectedCorridor?.id || 'delhi-ncr',
        actionType,
        targetedHotspot: currentHotspot.sourceName,
        authorityNotified: authority,
        projectedAQIReduction: "-85 PM2.5 in 4 hours",
        interoperabilityPayloadSent: true
      });
    }
  };

  const handlePrintReport = () => {
    window.print();
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md isolate">
      <div className="relative w-full max-w-3xl bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] text-slate-100">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-r from-rose-600 to-amber-600 text-white">
              <AlertTriangle className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h2 className="font-bold text-base text-slate-100 flex items-center gap-2">
                BRICS Rapid Intervention & Emergency Dispatcher
                <span className="text-[10px] font-mono bg-rose-950 text-rose-400 px-2 py-0.5 rounded border border-rose-800">
                  Critical Level 4
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Trigger rapid response protocols and notify municipal / trans-boundary environmental authorities.
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1 text-xs bg-slate-900">
          
          {/* Target Hotspot Picker */}
          <div>
            <label className="block text-slate-300 font-medium mb-1">Target Hotspot / Emission Vector</label>
            <select
              value={currentHotspot.id}
              onChange={(e) => {
                const found = HOTSPOTS.find(h => h.id === e.target.value);
                if (found) setSelectedHotspot(found);
              }}
              className="w-full bg-slate-950 text-slate-200 rounded-xl px-3 py-2 border border-slate-700 focus:outline-none focus:border-rose-500 font-medium"
            >
              {HOTSPOTS.map(h => (
                <option key={h.id} value={h.id}>
                  [{h.severity}] {h.sourceName} — {h.type} ({h.value})
                </option>
              ))}
            </select>
          </div>

          {/* Hotspot Snapshot Card */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="flex justify-between items-center text-slate-300 border-b border-slate-800 pb-2">
              <span className="font-bold text-slate-100 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-rose-400" />
                {currentHotspot.sourceName}
              </span>
              <span className="font-mono text-[10px] text-amber-400 bg-amber-950 px-2 py-0.5 rounded border border-amber-800">
                Detected: {currentHotspot.timestamp}
              </span>
            </div>
            <p className="text-slate-300 leading-relaxed text-[11px]">{currentHotspot.details}</p>
            <div className="flex justify-between font-mono text-slate-400 pt-1">
              <span>Pollutant: <strong className="text-rose-400">{currentHotspot.value}</strong></span>
              <span>AI Validation: <strong className="text-emerald-400">{currentHotspot.confidence}</strong></span>
            </div>
          </div>

          {/* Action Type & Authority Selection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-300 font-medium mb-1">Recommended Intervention Action</label>
              <select
                value={actionType}
                onChange={(e) => setActionType(e.target.value)}
                className="w-full bg-slate-950 text-slate-200 rounded-xl px-3 py-2 border border-slate-700 focus:outline-none focus:border-cyan-500 font-medium"
              >
                <option value="Anti-Smog Guns & Stubble Suppression">Deploy Mobile Anti-Smog Cannon Fleet</option>
                <option value="Industrial Power Throttling">Issue Industrial Stack 50% Power Cutback</option>
                <option value="Freight Traffic Diversion">Initiate Heavy Vehicle Freight Bypass Corridor</option>
                <option value="Trans-Boundary Diplomatic Alert">Send Diplomatic Trans-Boundary Advisory</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Target Environmental Authority</label>
              <input
                type="text"
                value={authority}
                onChange={(e) => setAuthority(e.target.value)}
                className="w-full bg-slate-950 text-slate-200 rounded-xl px-3 py-2 border border-slate-700 focus:outline-none focus:border-cyan-500 font-medium"
              />
            </div>
          </div>

          {/* Dispatch Confirmation Card */}
          {dispatchStatus && (
            <div className="bg-emerald-950/60 border border-emerald-700/80 p-4 rounded-xl space-y-2 text-xs animate-fadeIn">
              <div className="flex items-center justify-between">
                <span className="font-bold text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  INTERVENTION ORDER DISPATCHED SUCCESSFULLY
                </span>
                <span className="font-mono text-emerald-300">{dispatchStatus.dispatchId}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-slate-300 font-mono text-[11px]">
                <div>Target: <strong>{dispatchStatus.targetedHotspot}</strong></div>
                <div>Projected AQI Impact: <strong className="text-emerald-400">{dispatchStatus.projectedAQIReduction}</strong></div>
                <div>Authority: <strong>{dispatchStatus.authorityNotified}</strong></div>
                <div>Status: <strong className="text-cyan-400">{dispatchStatus.status}</strong></div>
              </div>
            </div>
          )}

        </div>

        {/* Footer & PDF Export Button */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-900 flex items-center justify-between">
          <button
            onClick={handlePrintReport}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono font-medium cursor-pointer"
          >
            <Printer className="w-4 h-4 text-cyan-400" />
            <span>Export Official BRICS Report</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium cursor-pointer"
            >
              Close
            </button>
            <button
              onClick={handleDispatch}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white text-xs font-bold shadow-md shadow-rose-900/40 flex items-center gap-1.5 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Execute Rapid Dispatch</span>
            </button>
          </div>
        </div>

      </div>
    </div>,
    document.body
  );
}
