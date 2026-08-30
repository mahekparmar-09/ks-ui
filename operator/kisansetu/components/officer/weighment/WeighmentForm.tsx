'use client';

import React, { useState, useEffect } from 'react';
import { QueueItem, WeighmentRecord } from '../../../types/officerTypes';
import { mockAvailableScales } from '../../../data/mockWeighments';
import { mockOfficerProfile } from '../../../data/mockOfficer';
import { WeightSummary } from './WeightSummary';

interface WeighmentFormProps {
  queueItems: QueueItem[];
  selectedTokenNumber?: string;
  onSaveWeighment: (record: WeighmentRecord) => void;
}

export const WeighmentForm: React.FC<WeighmentFormProps> = ({
  queueItems,
  selectedTokenNumber,
  onSaveWeighment,
}) => {
  // Find token or default to first
  const initialToken = queueItems.find((q) => q.tokenNumber === selectedTokenNumber) || queueItems[0];
  const [selectedTokenId, setSelectedTokenId] = useState<string>(initialToken?.id || 'Q-1048');

  const currentItem = queueItems.find((q) => q.id === selectedTokenId) || queueItems[0];

  // Weight State
  const [scaleId, setScaleId] = useState<string>('WB-01');
  const [grossWeightKg, setGrossWeightKg] = useState<number>(8450);
  const [tareWeightKg, setTareWeightKg] = useState<number>(2610);
  const [bagCount, setBagCount] = useState<number>(currentItem?.estimatedQuantityQtl || 58);
  const [bagAllowanceKg, setBagAllowanceKg] = useState<number>(50); // ~1kg per gunny bag
  const [vehicleNumber, setVehicleNumber] = useState<string>(currentItem?.vehicleNumber || 'HR-05-AW-4921');
  const [vehicleType, setVehicleType] = useState<string>(currentItem?.vehicleType || 'Tractor Trolley');
  const [liveTimestamp, setLiveTimestamp] = useState<string>('');

  useEffect(() => {
    setLiveTimestamp(
      new Date().toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      })
    );
  }, []);

  // Net Weight Calculation
  // Net = Gross - Tare
  const rawNetKg = Math.max(0, grossWeightKg - tareWeightKg);
  const finalBillableKg = Math.max(0, rawNetKg - bagAllowanceKg);
  const finalBillableQtl = parseFloat((finalBillableKg / 100).toFixed(2));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (grossWeightKg <= tareWeightKg) {
      alert('Gross weight must be strictly greater than tare weight.');
      return;
    }

    const newRecord: WeighmentRecord = {
      id: 'WB-' + Date.now(),
      slipNumber: 'WB-SLIP-2026-0' + Math.floor(1000 + Math.random() * 9000),
      tokenNumber: currentItem.tokenNumber,
      farmerName: currentItem.farmer.name,
      farmerPhone: currentItem.farmer.phone,
      village: `${currentItem.farmer.village}, ${currentItem.farmer.district}`,
      produceName: `${currentItem.produceName} (${currentItem.cropVariety})`,
      vehicleNumber: vehicleNumber,
      vehicleType: vehicleType,
      grossWeightKg: grossWeightKg,
      tareWeightKg: tareWeightKg,
      netWeightKg: rawNetKg,
      netWeightQtl: parseFloat((rawNetKg / 100).toFixed(2)),
      bagCount: bagCount,
      bagAllowanceKg: bagAllowanceKg,
      finalBillableWeightKg: finalBillableKg,
      finalBillableWeightQtl: finalBillableQtl,
      scaleId: mockAvailableScales.find((s) => s.id === scaleId)?.name || 'Weighbridge WB-01',
      recordedBy: mockOfficerProfile.fullName,
      recordedById: mockOfficerProfile.officerCode,
      timestamp: liveTimestamp || new Date().toLocaleString('en-IN'),
      status: 'WEIGHED',
    };

    onSaveWeighment(newRecord);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left: Input Form (7 cols) */}
      <div className="rounded-2xl border border-gray-200/90 bg-white p-5 shadow-xs lg:col-span-7">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-lg text-blue-800">
              ⚖️
            </span>
            <div>
              <h3 className="text-sm font-bold text-gray-900">Weighbridge Entry & Calibration Console</h3>
              <p className="text-xs text-gray-500">Record certified weighment slip for gate clearance</p>
            </div>
          </div>
          <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
            Scale Station
          </span>
        </div>

        <form onSubmit={handleSave} className="mt-4 space-y-4">
          {/* Token & Farmer Selection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Select Arrived Token #
              </label>
              <select
                value={selectedTokenId}
                onChange={(e) => {
                  setSelectedTokenId(e.target.value);
                  const found = queueItems.find((q) => q.id === e.target.value);
                  if (found) {
                    setVehicleNumber(found.vehicleNumber);
                    setVehicleType(found.vehicleType);
                    setBagCount(found.estimatedQuantityQtl);
                  }
                }}
                className="w-full rounded-xl border border-gray-300 bg-gray-50 p-2.5 text-xs font-bold text-gray-900 focus:border-blue-600 focus:bg-white focus:outline-none"
              >
                {queueItems.map((q) => (
                  <option key={q.id} value={q.id}>
                    {q.tokenNumber} - {q.farmer.name} ({q.produceName})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Assigned Weighbridge Scale
              </label>
              <select
                value={scaleId}
                onChange={(e) => setScaleId(e.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-gray-50 p-2.5 text-xs font-bold text-gray-900 focus:border-blue-600 focus:bg-white focus:outline-none"
              >
                {mockAvailableScales.map((s) => (
                  <option key={s.id} value={s.id} disabled={s.status === 'CALIBRATING'}>
                    {s.name} ({s.status})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Farmer & Produce Snapshot */}
          <div className="rounded-xl bg-gray-50 p-3 border border-gray-200 text-xs">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-extrabold text-gray-900">{currentItem.farmer.name}</p>
                <p className="text-gray-600 font-medium">{currentItem.farmer.village} • Ph: {currentItem.farmer.phone}</p>
              </div>
              <div className="text-right">
                <span className="font-bold text-[#176B3A]">{currentItem.produceName}</span>
                <p className="text-gray-500 font-mono text-[11px]">{currentItem.cropVariety}</p>
              </div>
            </div>
          </div>

          {/* Vehicle Info */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Vehicle Reg Number</label>
              <input
                type="text"
                value={vehicleNumber}
                onChange={(e) => setVehicleNumber(e.target.value)}
                className="w-full rounded-xl border border-gray-300 p-2 text-xs font-mono font-bold text-gray-900 focus:border-blue-600 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Vehicle Type</label>
              <input
                type="text"
                value={vehicleType}
                onChange={(e) => setVehicleType(e.target.value)}
                className="w-full rounded-xl border border-gray-300 p-2 text-xs text-gray-900 focus:border-blue-600 focus:outline-none"
                required
              />
            </div>
          </div>

          {/* Weight Inputs (Gross & Tare) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="rounded-xl bg-blue-50/50 p-3 border border-blue-200">
              <label className="block text-xs font-black text-blue-950 mb-1">
                1. Gross Loaded Weight (KG)
              </label>
              <input
                type="number"
                value={grossWeightKg}
                onChange={(e) => setGrossWeightKg(parseFloat(e.target.value) || 0)}
                className="w-full rounded-xl border border-blue-300 bg-white p-2.5 text-base font-extrabold text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <span className="text-[10px] text-gray-500 mt-1 block">Tractor + Trolley + Full Grain Lot</span>
            </div>

            <div className="rounded-xl bg-amber-50/50 p-3 border border-amber-200">
              <label className="block text-xs font-black text-amber-950 mb-1">
                2. Tare (Empty Vehicle) Weight (KG)
              </label>
              <input
                type="number"
                value={tareWeightKg}
                onChange={(e) => setTareWeightKg(parseFloat(e.target.value) || 0)}
                className="w-full rounded-xl border border-amber-300 bg-white p-2.5 text-base font-extrabold text-amber-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                required
              />
              <span className="text-[10px] text-gray-500 mt-1 block">Unloaded vehicle empty weight</span>
            </div>
          </div>

          {/* Gunny Bag Deductions */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block font-bold text-gray-700 mb-1">Gunny Bags Count</label>
              <input
                type="number"
                value={bagCount}
                onChange={(e) => {
                  const val = parseInt(e.target.value) || 0;
                  setBagCount(val);
                  setBagAllowanceKg(val * 1); // standard ~1 kg per jute bag
                }}
                className="w-full rounded-xl border border-gray-300 p-2 text-xs text-gray-900 focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-bold text-gray-700 mb-1">Bag Tare Allowance (KG)</label>
              <input
                type="number"
                value={bagAllowanceKg}
                onChange={(e) => setBagAllowanceKg(parseFloat(e.target.value) || 0)}
                className="w-full rounded-xl border border-gray-300 p-2 text-xs text-gray-900 focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          {/* Officer Identity & Live Timestamp */}
          <div className="rounded-xl bg-gray-50 p-3 border border-gray-200 text-[11px] text-gray-600 flex flex-col sm:flex-row justify-between gap-1">
            <span>
              <strong>Weighbridge Operator:</strong> {mockOfficerProfile.fullName} ({mockOfficerProfile.officerCode})
            </span>
            <span className="font-mono text-gray-500">
              {liveTimestamp}
            </span>
          </div>

          {/* Save Button */}
          <button
            type="submit"
            className="w-full rounded-xl bg-[#176B3A] py-3 text-sm font-bold text-white shadow-md hover:bg-[#12582F] active:scale-98 transition-all flex items-center justify-center gap-2"
          >
            <span>💾</span>
            <span>Save Certified Weighment & Generate Mandi Slip</span>
          </button>
        </form>
      </div>

      {/* Right: Digital Telemetry Gauge (5 cols) */}
      <div className="space-y-4 lg:col-span-5">
        <WeightSummary
          grossWeight={grossWeightKg}
          tareWeight={tareWeightKg}
          netWeight={finalBillableKg}
          netQuintals={finalBillableQtl}
          selectedScale={mockAvailableScales.find((s) => s.id === scaleId)?.name || 'Weighbridge WB-01'}
        />

        {/* Calculation Formula Card */}
        <div className="rounded-2xl border border-gray-200/90 bg-white p-4 shadow-xs text-xs space-y-2">
          <p className="font-bold text-gray-900 uppercase tracking-wider text-[11px]">
            Weighment Math Verification
          </p>
          <div className="space-y-1.5 font-mono text-[11px] text-gray-700 bg-gray-50 p-3 rounded-xl border border-gray-200">
            <div className="flex justify-between">
              <span>Gross Weight:</span>
              <span className="font-bold">{grossWeightKg.toLocaleString()} kg</span>
            </div>
            <div className="flex justify-between text-amber-700">
              <span>- Tare Vehicle Weight:</span>
              <span className="font-bold">{tareWeightKg.toLocaleString()} kg</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>- Gunny Bag Tare Allowance:</span>
              <span className="font-bold">{bagAllowanceKg} kg</span>
            </div>
            <div className="flex justify-between border-t border-gray-300 pt-1.5 text-sm font-extrabold text-[#176B3A]">
              <span>= Net Billable Weight:</span>
              <span>{finalBillableKg.toLocaleString()} kg ({finalBillableQtl} Qtl)</span>
            </div>
          </div>
          <p className="text-[10px] text-gray-400">
            Formula: Net Weight = Gross Weight - Tare Weight - Bag Tare Allowance
          </p>
        </div>
      </div>
    </div>
  );
};
