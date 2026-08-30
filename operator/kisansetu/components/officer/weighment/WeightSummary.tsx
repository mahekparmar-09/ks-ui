'use client';

import React from 'react';

interface WeightSummaryProps {
  grossWeight: number;
  tareWeight: number;
  netWeight: number;
  netQuintals: number;
  selectedScale: string;
}

export const WeightSummary: React.FC<WeightSummaryProps> = ({
  grossWeight,
  tareWeight,
  netWeight,
  netQuintals,
  selectedScale,
}) => {
  return (
    <div className="rounded-2xl border-2 border-blue-600/60 bg-gradient-to-br from-blue-900 to-slate-900 p-6 text-white shadow-xl relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 -mt-8 -mr-8 h-32 w-32 rounded-full bg-blue-500/20 blur-2xl"></div>

      {/* Header */}
      <div className="flex items-center justify-between border-b border-blue-700/60 pb-3">
        <div className="flex items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500"></span>
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-200 font-mono">
            LIVE SCALE TELEMETRY • {selectedScale}
          </span>
        </div>
        <span className="rounded-md bg-emerald-500/20 border border-emerald-400/40 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
          ZERO-TARE CALIBRATED
        </span>
      </div>

      {/* Main Digital Net Weight Display */}
      <div className="mt-5 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-blue-300">Calculated Net Produce Weight</p>
        <div className="mt-2 flex items-baseline justify-center gap-2">
          <span className="font-mono text-5xl sm:text-6xl font-black tracking-tight text-white drop-shadow-md">
            {netWeight > 0 ? netWeight.toLocaleString('en-IN') : '0'}
          </span>
          <span className="text-xl font-bold text-blue-300">KG</span>
        </div>

        {/* Quintals Equivalent */}
        <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-blue-800/60 border border-blue-600/60 px-4 py-1">
          <span className="text-xs text-blue-200">Quintal Equivalent:</span>
          <span className="font-mono text-sm font-extrabold text-[#F2B84B]">
            {netQuintals.toFixed(2)} Quintals
          </span>
          <span className="text-xs text-blue-300">({(netWeight / 1000).toFixed(3)} MT)</span>
        </div>
      </div>

      {/* Sub metrics: Gross & Tare */}
      <div className="mt-6 grid grid-cols-2 gap-3 border-t border-blue-700/60 pt-4 text-xs">
        <div className="rounded-xl bg-blue-950/60 border border-blue-800/80 p-2.5 text-center">
          <span className="text-[10px] font-bold uppercase text-blue-300">Gross Loaded Weight</span>
          <p className="mt-1 font-mono text-lg font-bold text-white">
            {grossWeight.toLocaleString('en-IN')} <span className="text-xs font-normal text-blue-300">kg</span>
          </p>
        </div>

        <div className="rounded-xl bg-blue-950/60 border border-blue-800/80 p-2.5 text-center">
          <span className="text-[10px] font-bold uppercase text-blue-300">Tare (Empty Vehicle)</span>
          <p className="mt-1 font-mono text-lg font-bold text-amber-300">
            {tareWeight.toLocaleString('en-IN')} <span className="text-xs font-normal text-blue-300">kg</span>
          </p>
        </div>
      </div>
    </div>
  );
};
