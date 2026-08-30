'use client';

import React from 'react';

export const CounterStatus: React.FC = () => {
  const counters = [
    {
      id: 'C-01',
      name: 'Counter #01',
      crop: 'Basmati Paddy',
      servingToken: 'TK-1052',
      farmer: 'Manpreet Singh Gill',
      operator: 'Harpreet Kaur (Insp.)',
      status: 'BUSY',
      statusColor: 'bg-emerald-100 text-emerald-800',
    },
    {
      id: 'C-02',
      name: 'Counter #02',
      crop: 'Wheat (FAQ)',
      servingToken: 'TK-1048',
      farmer: 'Gurpreet Singh Dhillon',
      operator: 'Rajesh Sharma (You)',
      status: 'ACTIVE_NOW',
      statusColor: 'bg-[#176B3A] text-white',
    },
    {
      id: 'C-03',
      name: 'Counter #03',
      crop: 'Mustard (Oilseed)',
      servingToken: 'TK-1050',
      farmer: 'Balwinder Singh Sandhu',
      operator: 'Vikas Saini (Insp.)',
      status: 'BUSY',
      statusColor: 'bg-emerald-100 text-emerald-800',
    },
    {
      id: 'C-04',
      name: 'Counter #04',
      crop: 'Gram & Pulses',
      servingToken: 'TK-1047',
      farmer: 'Virender Malik',
      operator: 'Sunil Dutt (Insp.)',
      status: 'IDLE_NEXT',
      statusColor: 'bg-amber-100 text-amber-800',
    },
  ];

  return (
    <div className="rounded-2xl border border-gray-200/90 bg-white p-5 shadow-xs">
      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-base text-[#176B3A]">
            🏛️
          </span>
          <div>
            <h3 className="text-sm font-bold text-gray-900">Procurement Counter Grid Status</h3>
            <p className="text-xs text-gray-500">Live multi-counter synchronization</p>
          </div>
        </div>
        <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
          4 / 4 Counters Active
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {counters.map((c) => (
          <div
            key={c.id}
            className={`rounded-xl p-3.5 border transition-all ${
              c.status === 'ACTIVE_NOW'
                ? 'border-2 border-[#176B3A] bg-[#FFF3D6]/50 shadow-xs'
                : 'border-gray-200 bg-gray-50/70 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-900">{c.name}</span>
              <span className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${c.statusColor}`}>
                {c.status === 'ACTIVE_NOW' ? 'YOUR COUNTER' : c.status}
              </span>
            </div>

            <p className="mt-2 text-xs font-semibold text-[#176B3A]">{c.crop}</p>

            <div className="mt-2.5 rounded-lg bg-white p-2 border border-gray-100">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold text-gray-400">Serving:</span>
                <span className="font-mono text-xs font-extrabold text-gray-900">{c.servingToken}</span>
              </div>
              <p className="text-xs font-medium text-gray-700 truncate mt-0.5">{c.farmer}</p>
            </div>

            <p className="mt-2 text-[10px] text-gray-500 font-medium truncate">
              Officer: {c.operator}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
