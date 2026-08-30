'use client';

import React from 'react';

interface RateItem {
  crop: string;
  rate: number;
  bonus: number;
  total: number;
  unit: string;
}

interface CentreStatusProps {
  yardCapacity: number;
  rates: RateItem[];
}

export const CentreStatus: React.FC<CentreStatusProps> = ({ yardCapacity, rates }) => {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {/* 1. Mandi Operational Infrastructure Panel */}
      <div className="rounded-2xl border border-gray-200/90 bg-white p-5 shadow-xs lg:col-span-2">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-lg text-emerald-800">
              🏢
            </span>
            <div>
              <h3 className="text-sm font-bold text-gray-900">Mandi Centre Operational Status</h3>
              <p className="text-xs text-gray-500">APMC Karnal Yard #4 • Live Telemetry</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-[#176B3A]">
            <span className="h-2 w-2 rounded-full bg-emerald-600 animate-pulse"></span>
            Optimal Operation
          </span>
        </div>

        {/* Sub-grid of metrics */}
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {/* Counters */}
          <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-gray-600">Active Counters</span>
              <span className="text-sm font-bold text-emerald-700">4 / 4 Online</span>
            </div>
            <div className="mt-2 space-y-1.5 text-xs text-gray-700">
              <div className="flex justify-between items-center text-[11px]">
                <span>C-1 (Basmati)</span>
                <span className="font-mono font-semibold text-gray-900">#TK-1052</span>
              </div>
              <div className="flex justify-between items-center text-[11px] font-semibold text-[#176B3A]">
                <span>C-2 (Wheat) ★</span>
                <span className="font-mono">#TK-1048 (You)</span>
              </div>
              <div className="flex justify-between items-center text-[11px]">
                <span>C-3 (Mustard)</span>
                <span className="font-mono font-semibold text-gray-900">#TK-1050</span>
              </div>
              <div className="flex justify-between items-center text-[11px]">
                <span>C-4 (Pulses)</span>
                <span className="font-mono font-semibold text-gray-900">#TK-1047</span>
              </div>
            </div>
          </div>

          {/* Weighbridges */}
          <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-gray-600">Weighbridges</span>
              <span className="text-sm font-bold text-emerald-700">3 / 4 Active</span>
            </div>
            <div className="mt-2 space-y-1.5 text-xs text-gray-700">
              <div className="flex justify-between items-center text-[11px]">
                <span>WB-01 (Main Inbound)</span>
                <span className="text-emerald-600 font-semibold">🟢 In Use</span>
              </div>
              <div className="flex justify-between items-center text-[11px]">
                <span>WB-02 (Outbound)</span>
                <span className="text-emerald-600 font-semibold">🟢 In Use</span>
              </div>
              <div className="flex justify-between items-center text-[11px]">
                <span>PS-03 (Bag Platform)</span>
                <span className="text-emerald-600 font-semibold">🟢 Ready</span>
              </div>
              <div className="flex justify-between items-center text-[11px]">
                <span>WB-04 (Auxiliary)</span>
                <span className="text-amber-600 font-semibold">🟡 Calibrating</span>
              </div>
            </div>
          </div>

          {/* Yard Capacity Gauge */}
          <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-3.5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-gray-600">Yard Bay Capacity</span>
                <span className="text-sm font-bold text-gray-900">{yardCapacity}%</span>
              </div>
              <div className="mt-3 w-full rounded-full bg-gray-200 h-2.5 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-[#6FAE3D] to-[#F2B84B]"
                  style={{ width: `${yardCapacity}%` }}
                ></div>
              </div>
            </div>
            <p className="mt-2 text-[11px] text-gray-500 leading-tight">
              68 vehicles in yard. Capacity limit: 100 vehicles. Unloading bays clear.
            </p>
          </div>
        </div>
      </div>

      {/* 2. Official Government MSP & Rate Board */}
      <div className="rounded-2xl border border-gray-200/90 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-base text-amber-800">
              🏷️
            </span>
            <h3 className="text-sm font-bold text-gray-900">Today's Official MSP Board</h3>
          </div>
          <span className="text-[10px] font-bold text-gray-400 uppercase">Govt. Notified</span>
        </div>

        <div className="mt-3 divide-y divide-gray-100">
          {rates.map((item, idx) => (
            <div key={idx} className="py-2.5 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-gray-900">{item.crop}</p>
                <p className="text-[10px] text-gray-500">
                  MSP ₹{item.rate.toLocaleString()} {item.bonus > 0 ? `+ Bonus ₹${item.bonus}` : ''}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-extrabold text-[#176B3A]">
                  ₹{item.total.toLocaleString()}
                </p>
                <p className="text-[10px] font-medium text-gray-400">/ Quintal</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 rounded-xl bg-[#FFF3D6] p-2.5 text-center">
          <p className="text-[11px] font-medium text-[#17231D]">
            All prices DBT integrated via PFMS Direct Farmer Transfer
          </p>
        </div>
      </div>
    </div>
  );
};
