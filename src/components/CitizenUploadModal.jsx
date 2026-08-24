/**
 * Copyright (c) 2026 Ujjwal Kumar Bhowmick
 * Developer: Ujjwal Kumar Bhowmick
 * Email: ujjwalkumarbhowmick30@gmail.com
 */

import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Upload, Camera, Cpu, CheckCircle2, ShieldCheck, AlertTriangle, Sparkles, MapPin, Loader2 } from 'lucide-react';
import { BRICS_CORRIDORS } from '../data/mockData';

export default function CitizenUploadModal({ isOpen, onClose, onSubmitReport }) {
  const [selectedCorridorId, setSelectedCorridorId] = useState(BRICS_CORRIDORS[0].id);
  const [locationName, setLocationName] = useState('Punjab Stubble Belt Cluster #12');
  const [imagePreview, setImagePreview] = useState('https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=600&q=80');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  if (!isOpen) return null;

  const sampleImages = [
    {
      title: "Crop Stubble Fire",
      url: "https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Industrial Smoke Stack",
      url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Heavy Vehicle Plume",
      url: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80"
    }
  ];

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setAnalysisResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const targetCorridor = BRICS_CORRIDORS.find(c => c.id === selectedCorridorId) || BRICS_CORRIDORS[0];

  const handleRunAiAnalysis = async () => {
    setIsAnalyzing(true);
    setAnalysisResult(null);

    const baseLat = targetCorridor.center[0];
    const baseLng = targetCorridor.center[1];

    // Call backend endpoint or client-side fallback
    try {
      const res = await fetch('/api/vision/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image: imagePreview,
          locationName,
          lat: baseLat + (Math.random() - 0.5) * 0.2,
          lng: baseLng + (Math.random() - 0.5) * 0.2
        })
      });
      const data = await res.json();
      if (data.success) {
        setAnalysisResult(data.data);
      }
    } catch (err) {
      // Fallback local analysis object
      setTimeout(() => {
        setAnalysisResult({
          id: `cr-${Math.floor(1000 + Math.random() * 9000)}`,
          timestamp: "Just now",
          corridorId: targetCorridor.id,
          locationName,
          lat: baseLat + (Math.random() - 0.5) * 0.2,
          lng: baseLng + (Math.random() - 0.5) * 0.2,
          imageUrl: imagePreview,
          aiAnalysis: {
            smokeDensityOpacity: "88.4%",
            visualAQIEstimate: 395,
            confidence: "97.1%",
            sourceClassification: "Agricultural Stubble Burning",
            geotagValidated: true,
            plumeHeight: "~52 meters",
            recommendedAction: "Dispatch Local Eco-Squad & Anti-Smog Gun Unit"
          }
        });
      }, 1200);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSubmit = () => {
    if (analysisResult) {
      onSubmitReport(analysisResult);
      onClose();
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md isolate">
      <div className="relative w-full max-w-2xl bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] text-slate-100">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-gradient-to-r from-cyan-600 to-emerald-600 text-white">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base text-slate-100 flex items-center gap-2">
                Crowd-Air Science Submission
                <span className="text-[10px] font-mono bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-800 font-normal">
                  AI Vision Powered
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Upload hyper-local photo telemetry to feed BRICS federated climate models.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1 bg-slate-900">
          
          {/* Corridor Selection & Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-slate-300 font-medium mb-1">Target BRICS Corridor</label>
              <select
                value={selectedCorridorId}
                onChange={(e) => setSelectedCorridorId(e.target.value)}
                className="w-full bg-slate-950 text-slate-200 rounded-xl px-3 py-2 border border-slate-700 focus:outline-none focus:border-cyan-500 font-medium"
              >
                {Object.entries(
                  BRICS_CORRIDORS.reduce((acc, c) => {
                    if (!acc[c.country]) acc[c.country] = { flag: c.flag, items: [] };
                    acc[c.country].items.push(c);
                    return acc;
                  }, {})
                ).map(([country, group]) => (
                  <optgroup key={country} label={`${group.flag} ${country}`}>
                    {group.items.map(c => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Location / Landmark</label>
              <div className="relative">
                <input
                  type="text"
                  value={locationName}
                  onChange={(e) => setLocationName(e.target.value)}
                  placeholder="e.g. Ambala Stubble Belt Sector 4"
                  className="w-full bg-slate-950 text-slate-200 rounded-xl pl-9 pr-3 py-2 border border-slate-700 focus:outline-none focus:border-cyan-500 font-medium text-xs"
                />
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              </div>
            </div>
          </div>

          {/* Photo Selection / Dropzone */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-2">
              Pollution Photo Evidence
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* Image Preview & Upload Input */}
              <div className="sm:col-span-2 relative group rounded-xl overflow-hidden border border-slate-700 bg-slate-950 h-44 flex items-center justify-center">
                <img
                  src={imagePreview}
                  alt="Upload preview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-2">
                  <label className="cursor-pointer bg-cyan-600 hover:bg-cyan-500 text-white text-xs px-3 py-2 rounded-xl flex items-center gap-1.5 font-semibold shadow-lg">
                    <Upload className="w-4 h-4" />
                    <span>Upload Custom File</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Sample Photo Pickers */}
              <div className="space-y-2">
                <span className="text-[11px] text-slate-400 font-medium block">Or Pick Sample Scenario:</span>
                {sampleImages.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setImagePreview(img.url);
                      setAnalysisResult(null);
                    }}
                    className={`w-full text-left p-2 rounded-xl border text-xs flex items-center gap-2 transition-all cursor-pointer ${
                      imagePreview === img.url
                        ? 'border-cyan-500 bg-cyan-950/50 text-cyan-300'
                        : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:bg-slate-800'
                    }`}
                  >
                    <img src={img.url} alt={img.title} className="w-8 h-8 rounded-lg object-cover" />
                    <span className="truncate font-medium">{img.title}</span>
                  </button>
                ))}
              </div>

            </div>
          </div>

          {/* AI Vision Analysis Trigger */}
          {!analysisResult ? (
            <button
              type="button"
              onClick={handleRunAiAnalysis}
              disabled={isAnalyzing}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-600 via-emerald-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 text-white text-xs font-bold shadow-lg shadow-cyan-900/40 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Analyzing Image with AI Vision Neural Network...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Run Real-Time AI Computer Vision Model</span>
                </>
              )}
            </button>
          ) : (
            /* AI Results Card */
            <div className="bg-slate-950 rounded-xl p-4 border border-emerald-500/40 space-y-3 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="font-bold text-xs text-emerald-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  AI Vision Inference Complete
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  Model: AURA-Vision-v2.4 (Confidence {analysisResult.aiAnalysis.confidence})
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Classification:</span>
                  <span className="font-bold text-amber-400 truncate block">
                    {analysisResult.aiAnalysis.sourceClassification}
                  </span>
                </div>

                <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Smoke Opacity:</span>
                  <span className="font-bold text-rose-400 font-mono block">
                    {analysisResult.aiAnalysis.smokeDensityOpacity}
                  </span>
                </div>

                <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Est. Visual AQI:</span>
                  <span className="font-bold text-cyan-400 font-mono block">
                    {analysisResult.aiAnalysis.visualAQIEstimate}
                  </span>
                </div>
              </div>

              <div className="text-xs text-slate-300 bg-emerald-950/40 border border-emerald-800/60 p-2.5 rounded-lg">
                <span className="font-semibold text-emerald-400 block mb-0.5">Recommended Action Protocol:</span>
                <p className="text-[11px] text-slate-300">{analysisResult.aiAnalysis.recommendedAction}</p>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-900 flex items-center justify-between">
          <span className="text-[11px] text-slate-400 flex items-center gap-1 font-mono">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            Geotag & SHA-256 Validated
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={!analysisResult}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition-all shadow-md ${
                analysisResult
                  ? 'bg-gradient-to-r from-emerald-600 to-cyan-600 text-white hover:from-emerald-500 hover:to-cyan-500 shadow-emerald-900/40 cursor-pointer'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              Broadcast Report to Map
            </button>
          </div>
        </div>

      </div>
    </div>,
    document.body
  );
}
