/**
 * Copyright (c) 2026 Ujjwal Kumar Bhowmick
 * Developer: Ujjwal Kumar Bhowmick
 * Email: ujjwalkumarbhowmick30@gmail.com
 */

import React from 'react';
import { Shield, Activity, Globe, AlertTriangle, Cpu, BarChart3, Radio, FileCode2, Layers } from 'lucide-react';
import { BRICS_LANGUAGES, UI_TRANSLATIONS } from '../data/mockData';

export default function Navbar({
  activeTab,
  setActiveTab,
  selectedCorridor,
  setSelectedCorridor,
  corridors,
  currentLang,
  setCurrentLang,
  onOpenCitizenModal,
  onOpenAlertModal,
  onOpenInteropModal,
  isLiveStreamConnected
}) {
  const t = UI_TRANSLATIONS[currentLang] || UI_TRANSLATIONS.EN;

  return (
    <header className="sticky top-0 z-40 bg-[#0b1120]/90 backdrop-blur-md border-b border-slate-800 text-slate-100">
      <div className="max-w-[1920px] mx-auto px-4 py-2.5 flex items-center justify-between gap-4">
        
        {/* Left: Platform Logo & BRICS Theme Badge */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 via-emerald-500 to-amber-500 p-0.5 shadow-lg shadow-cyan-500/20">
              <div className="w-full h-full bg-[#0b1120] rounded-[10px] flex items-center justify-center">
                <Shield className="w-5 h-5 text-cyan-400 animate-pulse" />
              </div>
            </div>
            <span className="absolute -bottom-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-lg tracking-tight text-white flex items-center gap-1.5">
                {t.title}
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800/60 font-semibold">
                  Track 2 • BRICS
                </span>
              </h1>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              {t.subtitle}
            </p>
          </div>
        </div>

        {/* Middle: Navigation Tabs */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-800/80 text-xs font-medium">
          <button
            onClick={() => setActiveTab('map')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'map'
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-900/40 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>{t.commandCenter}</span>
          </button>

          <button
            onClick={() => setActiveTab('federated')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'federated'
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-900/40 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Cpu className="w-4 h-4" />
            <span>{t.federatedAi}</span>
          </button>

          <button
            onClick={() => setActiveTab('predictive')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'predictive'
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-900/40 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>{t.predictions}</span>
          </button>
        </nav>

        {/* Right Controls: Corridor Selector, Citizen Report Button, Alert Dispatch, Language */}
        <div className="flex items-center gap-2">
          
          {/* Corridor Dropdown */}
          <div className="relative">
            <select
              value={selectedCorridor.id}
              onChange={(e) => {
                const found = corridors.find(c => c.id === e.target.value);
                if (found) setSelectedCorridor(found);
              }}
              className="bg-slate-900 text-slate-200 text-xs rounded-xl px-3 py-1.5 border border-slate-700/80 focus:outline-none focus:border-cyan-500 font-medium cursor-pointer max-w-[220px] sm:max-w-[280px] md:max-w-none truncate"
            >
              {Object.entries(
                corridors.reduce((acc, c) => {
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

          {/* Interoperability GeoJSON Modal Button */}
          <button
            onClick={onOpenInteropModal}
            title={t.interoperability}
            className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs px-2.5 py-1.5 rounded-xl border border-slate-700/70 transition-all font-mono shrink-0 cursor-pointer"
          >
            <FileCode2 className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden md:inline">BRICS Standard</span>
          </button>

          {/* Citizen Photo Upload Button */}
          <button
            onClick={onOpenCitizenModal}
            className="flex items-center gap-1.5 bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-500 hover:to-emerald-500 text-white text-xs px-3 py-1.5 rounded-xl shadow-md shadow-cyan-900/30 transition-all font-semibold shrink-0 cursor-pointer whitespace-nowrap"
          >
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            <span>{t.uploadReport}</span>
          </button>

          {/* Emergency Alert Button */}
          <button
            onClick={onOpenAlertModal}
            className="flex items-center gap-1.5 bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white text-xs px-3 py-1.5 rounded-xl shadow-md shadow-rose-900/30 transition-all font-semibold shrink-0 cursor-pointer"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{t.dispatchIntervention}</span>
          </button>

          {/* Multilingual Selector */}
          <div className="relative">
            <select
              value={currentLang}
              onChange={(e) => setCurrentLang(e.target.value)}
              className="bg-slate-900 text-slate-200 text-xs rounded-xl px-2.5 py-1.5 border border-slate-700/80 focus:outline-none focus:border-cyan-500 font-mono font-medium cursor-pointer"
            >
              {BRICS_LANGUAGES.map(lang => (
                <option key={lang.code} value={lang.code}>
                  {lang.flag} {lang.code}
                </option>
              ))}
            </select>
          </div>

        </div>

      </div>
    </header>
  );
}
