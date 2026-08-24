/**
 * Copyright (c) 2026 Ujjwal Kumar Bhowmick
 * Developer: Ujjwal Kumar Bhowmick
 * Email: ujjwalkumarbhowmick30@gmail.com
 */

import React, { useState } from 'react';
import { Cpu, ShieldCheck, Database, RefreshCw, Layers, CheckCircle2, Lock, Zap, ArrowUpRight } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { FEDERATED_NODES } from '../data/mockData';

const ACCURACY_TREND_DATA = [
  { epoch: "R1", federatedAccuracy: 72.4, centralizedBaseline: 70.1, privacyLoss: 0.1 },
  { epoch: "R2", federatedAccuracy: 79.8, centralizedBaseline: 76.5, privacyLoss: 0.2 },
  { epoch: "R3", federatedAccuracy: 84.5, centralizedBaseline: 82.0, privacyLoss: 0.3 },
  { epoch: "R4", federatedAccuracy: 88.9, centralizedBaseline: 87.2, privacyLoss: 0.35 },
  { epoch: "R5", federatedAccuracy: 92.1, centralizedBaseline: 90.8, privacyLoss: 0.4 },
  { epoch: "R6", federatedAccuracy: 94.6, centralizedBaseline: 93.4, privacyLoss: 0.45 },
  { epoch: "R7 (Current)", federatedAccuracy: 96.2, centralizedBaseline: 94.8, privacyLoss: 0.5 },
];

export default function FederatedDashboard() {
  const [nodes, setNodes] = useState(FEDERATED_NODES);
  const [isAggregating, setIsAggregating] = useState(false);

  const triggerAggregationRound = () => {
    setIsAggregating(true);
    setTimeout(() => {
      setNodes(prev => prev.map(n => ({
        ...n,
        lastSync: 'Just now',
        gradientStatus: 'Synced',
        localAccuracy: `${(parseFloat(n.localAccuracy) + 0.2).toFixed(1)}%`
      })));
      setIsAggregating(false);
    }, 1500);
  };

  return (
    <div className="w-full h-full p-6 space-y-6 overflow-y-auto bg-[#090d16] text-slate-100">
      
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-gradient-to-r from-purple-950/60 via-slate-900 to-indigo-950/60 border border-purple-800/40 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Cpu className="w-6 h-6 text-purple-400" />
            <h2 className="text-xl font-bold text-white tracking-tight">
              BRICS Privacy-Preserving Federated AI Network
            </h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-purple-900/80 text-purple-300 border border-purple-700 font-semibold">
              Differential Privacy ε = 0.5
            </span>
          </div>
          <p className="text-xs text-slate-400 max-w-3xl">
            BRICS member states securely train localized air quality models on sovereign sensor & satellite feeds. 
            Only encrypted mathematical gradients (model weights) are aggregated globally, preserving raw data sovereignty.
          </p>
        </div>

        <button
          onClick={triggerAggregationRound}
          disabled={isAggregating}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-purple-900/40 transition-all cursor-pointer whitespace-nowrap"
        >
          <RefreshCw className={`w-4 h-4 ${isAggregating ? 'animate-spin' : ''}`} />
          <span>{isAggregating ? 'Aggregating Gradients...' : 'Trigger Global Model Aggregation'}</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-4 rounded-xl space-y-1">
          <span className="text-xs text-slate-400 flex items-center justify-between">
            Global AI Accuracy
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </span>
          <div className="text-2xl font-bold font-mono text-emerald-400">96.2%</div>
          <span className="text-[10px] text-slate-500 font-mono">+1.6% increase over last 3 aggregation rounds</span>
        </div>

        <div className="glass-card p-4 rounded-xl space-y-1">
          <span className="text-xs text-slate-400 flex items-center justify-between">
            Active Sovereign Nodes
            <Cpu className="w-4 h-4 text-purple-400" />
          </span>
          <div className="text-2xl font-bold font-mono text-purple-400">{nodes.length} / {nodes.length} BRICS+</div>
          <span className="text-[10px] text-slate-500 font-mono">100% network consensus reached</span>
        </div>

        <div className="glass-card p-4 rounded-xl space-y-1">
          <span className="text-xs text-slate-400 flex items-center justify-between">
            Total Training Telemetry
            <Database className="w-4 h-4 text-cyan-400" />
          </span>
          <div className="text-2xl font-bold font-mono text-cyan-400">20.1 TB</div>
          <span className="text-[10px] text-slate-500 font-mono">7.8 Million citizen & satellite samples</span>
        </div>

        <div className="glass-card p-4 rounded-xl space-y-1">
          <span className="text-xs text-slate-400 flex items-center justify-between">
            Privacy Defense Layer
            <Lock className="w-4 h-4 text-amber-400" />
          </span>
          <div className="text-2xl font-bold font-mono text-amber-400">Zero Raw Leak</div>
          <span className="text-[10px] text-slate-500 font-mono">Homomorphic Encryption Enabled</span>
        </div>
      </div>

      {/* Main Section: Node Cards & Training Convergence Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Federated Node List (2 columns on large screens) */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            <span>BRICS Federated Node Directory</span>
          </h3>

          <div className="space-y-3">
            {nodes.map(node => (
              <div
                key={node.id}
                className="glass-card p-4 rounded-xl hover:border-slate-700 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{node.flag}</span>
                    <span className="font-bold text-sm text-slate-100">{node.country} Node</span>
                    <span className="text-xs text-slate-400 font-mono">({node.institution})</span>
                  </div>

                  <div className="text-xs text-slate-400 space-x-3">
                    <span>Dataset: <strong className="text-slate-200 font-mono">{node.datasetSize}</strong></span>
                    <span>Sensors: <strong className="text-cyan-400 font-mono">{node.participatingSensors}</strong></span>
                  </div>

                  <p className="text-[11px] text-slate-400 font-mono pt-0.5">
                    Focus: <span className="text-slate-300">{node.specialization}</span>
                  </p>
                </div>

                <div className="flex sm:flex-col items-end justify-between sm:justify-center gap-1 border-t sm:border-t-0 border-slate-800 pt-2 sm:pt-0">
                  <span className={`px-2.5 py-0.5 rounded-md text-xs font-mono font-semibold ${
                    node.gradientStatus === 'Synced'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : 'bg-amber-950 text-amber-400 border border-amber-800'
                  }`}>
                    {node.gradientStatus}
                  </span>

                  <span className="text-xs text-slate-400 font-mono">
                    Local Acc: <strong className="text-emerald-400">{node.localAccuracy}</strong>
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">{node.lastSync}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Training Convergence Chart */}
        <div className="glass-card p-5 rounded-2xl flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-sm font-bold text-slate-200 flex items-center justify-between mb-1">
              <span>Model Convergence Curve</span>
              <span className="text-[10px] font-mono text-cyan-400">Epoch R1 - R7</span>
            </h3>
            <p className="text-xs text-slate-400">
              Comparing Federated Aggregated model vs single-nation centralized baseline accuracy.
            </p>
          </div>

          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ACCURACY_TREND_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorFed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0.0}/>
                  </linearGradient>
                  <linearGradient id="colorCent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.5}/>
                    <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="epoch" stroke="#64748b" tick={{ fontSize: 11 }} />
                <YAxis domain={[65, 100]} stroke="#64748b" tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.5rem', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="federatedAccuracy" stroke="#a855f7" strokeWidth={2} fillOpacity={1} fill="url(#colorFed)" name="BRICS Federated AI (%)" />
                <Area type="monotone" dataKey="centralizedBaseline" stroke="#38bdf8" strokeWidth={2} fillOpacity={1} fill="url(#colorCent)" name="Centralized Baseline (%)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-1 font-mono">
            <div className="flex justify-between">
              <span>Differential Noise (Laplace):</span>
              <span className="text-purple-400 font-bold">b = 0.02</span>
            </div>
            <div className="flex justify-between">
              <span>Security Guarantee:</span>
              <span className="text-emerald-400 font-bold">k-Anonymity Verified</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
