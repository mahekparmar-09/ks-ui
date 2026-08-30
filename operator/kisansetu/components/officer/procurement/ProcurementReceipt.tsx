'use client';

import React from 'react';
import { ProcurementRecord } from '../../../types/officerTypes';

interface ProcurementReceiptModalProps {
  record: ProcurementRecord | null;
  onClose: () => void;
}

export const ProcurementReceiptModal: React.FC<ProcurementReceiptModalProps> = ({
  record,
  onClose,
}) => {
  if (!record) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-2xl text-gray-900 border border-gray-200">
        {/* Top Print Actions */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-4 no-print">
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-[#176B3A]">
            ✓ Approved Government Procurement Certificate
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#176B3A] px-3.5 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-[#12582F]"
            >
              <span>🖨️</span>
              <span>Print Certificate</span>
            </button>
            <button
              onClick={onClose}
              className="rounded-xl border border-gray-300 p-1.5 text-gray-500 hover:bg-gray-100"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Certificate Content - Print Friendly Layout */}
        <div className="mt-4 border-2 border-emerald-800/80 rounded-2xl p-6 bg-[#FAFAF5]">
          {/* Header */}
          <div className="text-center border-b-2 border-emerald-800/30 pb-4">
            <div className="flex items-center justify-center gap-2">
              <span className="text-2xl">🌾</span>
              <h2 className="text-xl font-black text-[#176B3A] tracking-tight">KisanSetu Procurement System</h2>
            </div>
            <p className="text-xs font-bold text-gray-800 uppercase tracking-widest mt-1">
              State Agricultural Marketing Board • APMC Mandi Yard #4, Karnal
            </p>
            <p className="text-[11px] text-gray-500 font-medium">
              Official Farmers MSP Produce Procurement & DBT Disbursal Certificate
            </p>
          </div>

          {/* Certificate Metadata */}
          <div className="mt-4 flex flex-wrap justify-between gap-2 text-xs border-b border-gray-200 pb-3">
            <div>
              <span className="text-gray-500">Certificate No:</span>
              <strong className="ml-1 font-mono text-gray-900">{record.certificateNumber}</strong>
            </div>
            <div>
              <span className="text-gray-500">Token ID:</span>
              <strong className="ml-1 font-mono text-emerald-800">{record.tokenNumber}</strong>
            </div>
            <div>
              <span className="text-gray-500">Date & Time:</span>
              <strong className="ml-1 text-gray-900">{record.procuredAt}</strong>
            </div>
          </div>

          {/* Farmer & Mandi Info */}
          <div className="mt-4 grid grid-cols-2 gap-4 text-xs">
            <div className="rounded-xl bg-white p-3 border border-gray-200">
              <p className="text-[10px] font-bold text-gray-400 uppercase">Farmer Profile</p>
              <p className="font-extrabold text-sm text-gray-900 mt-0.5">{record.farmer.name}</p>
              <p className="text-gray-600">Village: {record.farmer.village}, Dist: {record.farmer.district}</p>
              <p className="text-gray-600 font-mono">Mobile: {record.farmer.phone}</p>
              <p className="text-gray-600 font-mono">Aadhaar: {record.farmer.aadhaarMasked}</p>
              <p className="text-gray-600 font-mono">Reg ID: {record.farmer.registrationNumber}</p>
            </div>

            <div className="rounded-xl bg-white p-3 border border-gray-200">
              <p className="text-[10px] font-bold text-gray-400 uppercase">Procurement Centre & Officer</p>
              <p className="font-extrabold text-sm text-[#176B3A] mt-0.5">APMC Yard #4, Sector 12, Karnal</p>
              <p className="text-gray-600">Inspecting Officer: {record.officerName}</p>
              <p className="text-gray-600 font-mono">Officer ID: {record.officerId}</p>
              <p className="text-gray-600">Counter: Counter #02 (Grain Desk)</p>
              <p className="text-emerald-700 font-semibold">Weighbridge: WB-01 (Verified)</p>
            </div>
          </div>

          {/* Crop & Weighment Breakdown */}
          <div className="mt-4 overflow-hidden rounded-xl border border-gray-300 bg-white">
            <table className="w-full text-left text-xs">
              <thead className="bg-emerald-50/80 text-[11px] font-bold text-[#176B3A] border-b border-gray-200">
                <tr>
                  <th className="p-2.5">Produce Description</th>
                  <th className="p-2.5">Official Quality Grade</th>
                  <th className="p-2.5">Net Accepted Qty</th>
                  <th className="p-2.5">Applied Rate (₹/Qtl)</th>
                  <th className="p-2.5 text-right">Total Payable</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-xs">
                <tr>
                  <td className="p-2.5 font-bold text-gray-900">
                    {record.produceName} ({record.cropVariety})
                    <p className="text-[10px] text-gray-500 font-normal">Moisture: {record.officialMoisturePercent}% • Foreign Matter: {record.officialForeignMatterPercent}%</p>
                  </td>
                  <td className="p-2.5 font-semibold text-emerald-800">
                    Grade A (FAQ)
                  </td>
                  <td className="p-2.5 font-bold text-gray-900 font-mono">
                    {record.actualAcceptedQuantityQtl} Qtl
                  </td>
                  <td className="p-2.5 font-bold text-gray-900 font-mono">
                    ₹{record.effectiveRatePerQtl}
                    <span className="block text-[10px] text-gray-500 font-normal">Base ₹{record.baseMspRatePerQtl} + Bonus ₹{record.stateBonusPerQtl}</span>
                  </td>
                  <td className="p-2.5 text-right font-black text-[#176B3A] font-mono text-sm">
                    ₹{record.netPayableAmount.toLocaleString('en-IN')}.00
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* DBT Payment Status Box */}
          <div className="mt-4 rounded-xl bg-emerald-100/60 p-3.5 border border-emerald-300 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-sm">🏦</span>
                <p className="text-xs font-black text-[#176B3A]">DBT Direct Payment Transfer Queued</p>
              </div>
              <p className="text-[11px] text-gray-700 mt-0.5">
                Amount <strong>₹{record.netPayableAmount.toLocaleString('en-IN')}.00</strong> directly credited to {record.farmer.bankAccountMasked} (IFSC: {record.farmer.ifscCode}).
              </p>
              <p className="text-[10px] font-mono text-gray-500 mt-0.5">
                PFMS Reference: {record.dbtReferenceId}
              </p>
            </div>
            <span className="rounded-lg bg-[#176B3A] px-3 py-1 text-xs font-bold text-white whitespace-nowrap">
              DBT Initiated ✓
            </span>
          </div>

          {/* Signatures & Seal */}
          <div className="mt-6 flex items-center justify-between border-t border-gray-300 pt-4 text-xs">
            <div className="text-center">
              <div className="h-10 w-24 border border-dashed border-gray-300 rounded mx-auto flex items-center justify-center text-[10px] text-gray-400">
                [Farmer Bio-Thumb]
              </div>
              <p className="text-[10px] font-bold text-gray-600 mt-1">Farmer Signature / Auth</p>
            </div>

            <div className="text-center">
              <div className="rounded-lg bg-emerald-50 border border-emerald-300 px-3 py-1 inline-block">
                <p className="font-bold text-[11px] text-[#176B3A]">DIGITALLY VERIFIED</p>
                <p className="text-[9px] font-mono text-gray-500">{record.officerId}</p>
              </div>
              <p className="text-[10px] font-bold text-gray-700 mt-1">
                {record.officerName} (Quality Inspector)
              </p>
            </div>
          </div>
        </div>

        {/* Close Button */}
        <div className="mt-6 flex justify-end gap-3 no-print">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-gray-900 px-5 py-2 text-xs font-bold text-white hover:bg-black"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
};
