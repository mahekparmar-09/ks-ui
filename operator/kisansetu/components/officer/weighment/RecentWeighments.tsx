'use client';

import React, { useState } from 'react';
import { WeighmentRecord } from '../../../types/officerTypes';

interface RecentWeighmentsProps {
  records: WeighmentRecord[];
}

export const RecentWeighments: React.FC<RecentWeighmentsProps> = ({ records }) => {
  const [selectedSlip, setSelectedSlip] = useState<WeighmentRecord | null>(null);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="rounded-2xl border border-gray-200/90 bg-white p-5 shadow-xs">
      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-base text-blue-800">
            📑
          </span>
          <div>
            <h3 className="text-sm font-bold text-gray-900">Today's Certified Weighment Slips</h3>
            <p className="text-xs text-gray-500">Official weighing logs recorded on Mandi telemetry</p>
          </div>
        </div>

        <span className="text-xs font-bold text-blue-800 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
          {records.length} Recorded Slips
        </span>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-gray-200 bg-gray-50/80 text-[11px] font-bold uppercase tracking-wider text-gray-500">
            <tr>
              <th className="py-2.5 px-3">Slip # / Token</th>
              <th className="py-2.5 px-3">Farmer</th>
              <th className="py-2.5 px-3">Vehicle #</th>
              <th className="py-2.5 px-3">Gross (kg)</th>
              <th className="py-2.5 px-3">Tare (kg)</th>
              <th className="py-2.5 px-3">Net Billable Qtl</th>
              <th className="py-2.5 px-3">Scale ID</th>
              <th className="py-2.5 px-3">Time</th>
              <th className="py-2.5 px-3 text-right">Slip Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {records.map((r) => (
              <tr key={r.id} className="hover:bg-gray-50/80 transition-colors">
                <td className="py-3 px-3">
                  <p className="font-mono font-bold text-gray-900">{r.tokenNumber}</p>
                  <p className="text-[10px] font-mono text-gray-400">{r.slipNumber}</p>
                </td>
                <td className="py-3 px-3">
                  <p className="font-bold text-gray-900">{r.farmerName}</p>
                  <p className="text-[11px] text-gray-500">{r.produceName}</p>
                </td>
                <td className="py-3 px-3 font-mono font-medium text-gray-700">
                  {r.vehicleNumber}
                </td>
                <td className="py-3 px-3 font-mono text-gray-700">
                  {r.grossWeightKg.toLocaleString()}
                </td>
                <td className="py-3 px-3 font-mono text-amber-700">
                  {r.tareWeightKg.toLocaleString()}
                </td>
                <td className="py-3 px-3 font-mono font-black text-[#176B3A] text-sm">
                  {r.finalBillableWeightQtl} Qtl
                  <span className="block text-[10px] font-normal text-gray-400">({r.finalBillableWeightKg} kg)</span>
                </td>
                <td className="py-3 px-3 text-gray-600 truncate max-w-[130px]">
                  {r.scaleId}
                </td>
                <td className="py-3 px-3 text-gray-500 font-mono text-[11px] whitespace-nowrap">
                  {r.timestamp}
                </td>
                <td className="py-3 px-3 text-right">
                  <button
                    type="button"
                    onClick={() => setSelectedSlip(r)}
                    className="inline-flex items-center gap-1 rounded-lg bg-blue-50 border border-blue-200 px-2.5 py-1 text-xs font-bold text-blue-800 hover:bg-blue-100 transition-colors"
                  >
                    <span>Print Slip</span>
                    <span>🖨️</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Slip Modal */}
      {selectedSlip && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl text-gray-900 border border-gray-200">
            <div className="flex items-center justify-between border-b border-gray-200 pb-3">
              <span className="font-bold text-xs text-blue-800 bg-blue-50 px-2 py-0.5 rounded-md">
                Official Mandi Weighment Slip
              </span>
              <button onClick={() => setSelectedSlip(null)} className="text-gray-400 hover:text-gray-600 text-lg">✕</button>
            </div>

            <div className="mt-4 border-2 border-dashed border-gray-300 rounded-xl p-5 bg-[#FAFAF5]">
              <div className="text-center border-b border-gray-200 pb-3">
                <h3 className="text-base font-black text-gray-900 uppercase">APMC Mandi Weighbridge Slip</h3>
                <p className="text-xs text-gray-600">Yard #4, Karnal • HAFED Procurement</p>
                <p className="font-mono text-xs font-bold text-blue-900 mt-1">Slip No: {selectedSlip.slipNumber}</p>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-gray-500">Token ID:</span>
                  <strong className="ml-1 font-mono text-gray-900">{selectedSlip.tokenNumber}</strong>
                </div>
                <div>
                  <span className="text-gray-500">Vehicle No:</span>
                  <strong className="ml-1 font-mono text-gray-900">{selectedSlip.vehicleNumber}</strong>
                </div>
                <div>
                  <span className="text-gray-500">Farmer:</span>
                  <strong className="ml-1 text-gray-900">{selectedSlip.farmerName}</strong>
                </div>
                <div>
                  <span className="text-gray-500">Produce:</span>
                  <strong className="ml-1 text-[#176B3A]">{selectedSlip.produceName}</strong>
                </div>
              </div>

              <div className="mt-3 rounded-lg bg-white border border-gray-200 p-3 space-y-1 text-xs font-mono">
                <div className="flex justify-between">
                  <span>Gross Weight:</span>
                  <strong>{selectedSlip.grossWeightKg.toLocaleString()} kg</strong>
                </div>
                <div className="flex justify-between text-amber-700">
                  <span>Tare (Vehicle):</span>
                  <strong>{selectedSlip.tareWeightKg.toLocaleString()} kg</strong>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Gunny Bag Allowance ({selectedSlip.bagCount} bags):</span>
                  <strong>{selectedSlip.bagAllowanceKg} kg</strong>
                </div>
                <div className="flex justify-between border-t border-gray-300 pt-1 text-sm font-black text-[#176B3A]">
                  <span>Net Billable Weight:</span>
                  <span>{selectedSlip.finalBillableWeightKg.toLocaleString()} kg ({selectedSlip.finalBillableWeightQtl} Qtl)</span>
                </div>
              </div>

              <div className="mt-3 flex justify-between items-center text-[10px] text-gray-500 border-t border-gray-200 pt-2">
                <span>Recorded By: {selectedSlip.recordedBy}</span>
                <span>{selectedSlip.timestamp}</span>
              </div>
            </div>

            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => setSelectedSlip(null)}
                className="flex-1 rounded-xl border border-gray-300 bg-white py-2 text-xs font-bold text-gray-700 hover:bg-gray-50"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="flex-1 rounded-xl bg-blue-600 py-2 text-xs font-bold text-white shadow-md hover:bg-blue-700 flex items-center justify-center gap-1.5"
              >
                <span>🖨️</span>
                <span>Print Official Slip</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
