'use client';

import React, { useState } from 'react';
import { mockWeighmentRecords } from '../../../data/mockWeighments';
import { WeighmentRecord } from '../../../types/officerTypes';

export default function WeighmentPage() {
  const [farmerName, setFarmerName] = useState('Ramesh Patil');
  const [tokenNumber, setTokenNumber] = useState('K-023');
  const [produce, setProduce] = useState('Wheat');
  const [grossWeight, setGrossWeight] = useState<string>('185.5');
  const [tareWeight, setTareWeight] = useState<string>('9.0');
  const [saved, setSaved] = useState(false);
  const [records, setRecords] = useState<WeighmentRecord[]>(mockWeighmentRecords);

  const gross = parseFloat(grossWeight) || 0;
  const tare = parseFloat(tareWeight) || 0;
  const net = Math.max(0, gross - tare);

  const handleSave = () => {
    if (!farmerName || !tokenNumber || gross <= 0) return;
    const newRecord: WeighmentRecord = {
      id: `W-${Date.now()}`,
      tokenNumber,
      farmerName,
      produceName: produce,
      grossWeightKg: gross,
      tareWeightKg: tare,
      netWeightKg: net,
      unit: 'kg',
      recordedBy: 'Ramesh Patil',
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    };
    setRecords(prev => [newRecord, ...prev]);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const now = new Date().toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
  }) + ' • ' + new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-[#176B3A]">Weighment</h1>
        <p className="mt-1 text-sm text-gray-500">Record accurate produce weight for procurement.</p>
      </div>

      {/* Main two-column layout */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
        {/* Left: Weighment Form */}
        <div className="lg:col-span-3 rounded-[20px] border border-gray-100 bg-white p-6 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-5">Weighment Form</p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Farmer Name</label>
              <input
                type="text"
                value={farmerName}
                onChange={e => setFarmerName(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm focus:border-[#176B3A] focus:outline-none focus:bg-white transition-colors"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Token Number</label>
              <input
                type="text"
                value={tokenNumber}
                onChange={e => setTokenNumber(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm focus:border-[#176B3A] focus:outline-none focus:bg-white transition-colors"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Produce</label>
              <select
                value={produce}
                onChange={e => setProduce(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm focus:border-[#176B3A] focus:outline-none"
              >
                {['Wheat', 'Onion', 'Tomato', 'Soybean', 'Maize'].map(p => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">
                Gross Weight <span className="text-gray-400 font-normal">(kg)</span>
              </label>
              <input
                type="number"
                step="0.1"
                value={grossWeight}
                onChange={e => setGrossWeight(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm focus:border-[#176B3A] focus:outline-none focus:bg-white transition-colors"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">
                Tare Weight <span className="text-gray-400 font-normal">(kg)</span>
              </label>
              <input
                type="number"
                step="0.1"
                value={tareWeight}
                onChange={e => setTareWeight(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm focus:border-[#176B3A] focus:outline-none focus:bg-white transition-colors"
              />
            </div>
          </div>

          {/* Net Weight — computed live */}
          <div className="mt-5 rounded-[20px] border-2 border-dashed border-[#F2B84B] bg-[#FFF9EC] p-5">
            <div className="flex items-baseline justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">Net Weight</p>
                <p className="text-4xl font-black text-[#176B3A] mt-1">{net.toFixed(1)} <span className="text-xl font-semibold text-gray-600">kg</span></p>
                <p className="text-xs text-gray-500 mt-2">= Gross ({gross.toFixed(1)}) − Tare ({tare.toFixed(1)})</p>
              </div>
              <div className="text-right text-xs text-gray-400">
                <p className="font-medium text-gray-700">Recorded By</p>
                <p>Ramesh Patil</p>
                <p className="mt-1">{now}</p>
              </div>
            </div>
          </div>

          <button
            onClick={handleSave}
            className={`mt-5 w-full rounded-2xl py-3.5 text-sm font-semibold transition-all ${saved ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-[#176B3A] text-white hover:bg-[#145E33]'}`}
          >
            {saved ? '✓ Weighment Saved Successfully' : 'Save Weighment'}
          </button>
        </div>

        {/* Right: Summary widget */}
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-[20px] border border-gray-100 bg-white p-6 shadow-xs">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Quick Summary</p>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between border-b border-gray-50 pb-3">
                <span className="text-gray-500">Farmer</span>
                <span className="font-semibold text-gray-900">{farmerName || '—'}</span>
              </div>
              <div className="flex justify-between border-b border-gray-50 pb-3">
                <span className="text-gray-500">Token</span>
                <span className="font-bold text-[#176B3A]">{tokenNumber || '—'}</span>
              </div>
              <div className="flex justify-between border-b border-gray-50 pb-3">
                <span className="text-gray-500">Produce</span>
                <span className="font-semibold">{produce}</span>
              </div>
              <div className="flex justify-between border-b border-gray-50 pb-3">
                <span className="text-gray-500">Gross</span>
                <span className="font-semibold">{gross.toFixed(1)} kg</span>
              </div>
              <div className="flex justify-between border-b border-gray-50 pb-3">
                <span className="text-gray-500">Tare</span>
                <span className="font-semibold">{tare.toFixed(1)} kg</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700 font-semibold">Net</span>
                <span className="text-xl font-black text-[#176B3A]">{net.toFixed(1)} kg</span>
              </div>
            </div>
          </div>

          <div className="rounded-[20px] border border-gray-100 bg-white p-5 shadow-xs">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">Weighbridge</p>
            <div className="flex items-center gap-2 mb-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60"></span>
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
              </span>
              <span className="text-sm font-semibold text-emerald-700">WB-01 Online</span>
            </div>
            <p className="text-xs text-gray-400">Last calibrated: Today, 8:00 AM</p>
            <p className="text-xs text-gray-400">Capacity: 0–60,000 kg</p>
          </div>
        </div>
      </div>

      {/* Recent Weighments Table */}
      <div className="rounded-[20px] border border-gray-100 bg-white shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-50">
          <h2 className="font-bold text-gray-900">Recent Weighments</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50/60">
                {['Token', 'Farmer', 'Produce', 'Gross (kg)', 'Tare (kg)', 'Net (kg)', 'Recorded By', 'Time'].map(h => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {records.map((rec) => (
                <tr key={rec.id} className="hover:bg-gray-50/40 transition-colors">
                  <td className="px-5 py-3.5 font-bold text-[#176B3A] whitespace-nowrap">{rec.tokenNumber}</td>
                  <td className="px-5 py-3.5 font-medium text-gray-900 whitespace-nowrap">{rec.farmerName}</td>
                  <td className="px-5 py-3.5 text-gray-600 whitespace-nowrap">{rec.produceName}</td>
                  <td className="px-5 py-3.5 text-gray-700 whitespace-nowrap">{rec.grossWeightKg.toFixed(1)}</td>
                  <td className="px-5 py-3.5 text-gray-700 whitespace-nowrap">{rec.tareWeightKg.toFixed(1)}</td>
                  <td className="px-5 py-3.5 font-bold text-[#176B3A] whitespace-nowrap">{rec.netWeightKg.toFixed(1)}</td>
                  <td className="px-5 py-3.5 text-gray-600 whitespace-nowrap">{rec.recordedBy}</td>
                  <td className="px-5 py-3.5 text-gray-500 whitespace-nowrap">{rec.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
