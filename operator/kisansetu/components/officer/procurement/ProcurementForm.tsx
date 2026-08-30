'use client';

import React, { useState } from 'react';
import { QueueItem, QualityGrade, ProcurementRecord } from '../../../types/officerTypes';
import { mockCropMspRates } from '../../../data/mockOfficerProcurement';
import { mockOfficerProfile } from '../../../data/mockOfficer';

interface ProcurementFormProps {
  tokenItem: QueueItem;
  officialMoisture: number;
  officialForeignMatter: number;
  officialGrade: QualityGrade;
  onCompleteProcurement: (record: ProcurementRecord) => void;
  onRejectProcurement: (reason: string) => void;
}

export const ProcurementForm: React.FC<ProcurementFormProps> = ({
  tokenItem,
  officialMoisture,
  officialForeignMatter,
  officialGrade,
  onCompleteProcurement,
  onRejectProcurement,
}) => {
  const cropRateConfig = mockCropMspRates[tokenItem.produceName as keyof typeof mockCropMspRates] || {
    baseMsp: 2275,
    stateBonus: 125,
    maxMoistureAllowed: 12.0,
    maxForeignMatterAllowed: 1.5,
    moistureDeductionPerPercent: 25,
  };

  const [acceptedQty, setAcceptedQty] = useState<number>(tokenItem.acceptedQuantityQtl || tokenItem.estimatedQuantityQtl);
  const [remarks, setRemarks] = useState<string>(
    'Grade A FAQ Wheat verified. Moisture 11.5% within acceptable limit (<=12%). All bags weighed on WB-01. Approved for DBT transfer.'
  );
  const [rejectionReason, setRejectionReason] = useState<string>('');
  const [showRejectInput, setShowRejectInput] = useState<boolean>(false);

  // Rate Calculations
  const baseMsp = cropRateConfig.baseMsp;
  const stateBonus = cropRateConfig.stateBonus;
  let deduction = 0;

  if (officialGrade === 'GRADE_B') {
    deduction = 50; // ₹50/qtl deduction for minor impurities
  } else if (officialGrade === 'SUB_STANDARD') {
    deduction = 150;
  }

  const effectiveRate = baseMsp + stateBonus - deduction;
  const totalGrossAmount = acceptedQty * (baseMsp + stateBonus);
  const totalDeductions = acceptedQty * deduction;
  const totalNetAmount = acceptedQty * effectiveRate;

  const handleApprove = () => {
    const newRecord: ProcurementRecord = {
      id: 'PROC-' + Date.now(),
      certificateNumber: 'KS-PROC-HAR-KRN-2026-' + Math.floor(10000 + Math.random() * 90000),
      tokenNumber: tokenItem.tokenNumber,
      farmer: tokenItem.farmer,
      produceName: tokenItem.produceName,
      cropVariety: tokenItem.cropVariety,
      estimatedQuantityQtl: tokenItem.estimatedQuantityQtl,
      actualAcceptedQuantityQtl: acceptedQty,
      aiPreCheck: tokenItem.aiPreCheck || {
        moisturePercent: 11.6,
        moistureStatus: 'OPTIMAL',
        foreignMatterPercent: 0.7,
        foreignMatterStatus: 'CLEAN',
        discoloredPercent: 1.1,
        suggestedGrade: 'GRADE_A_FAQ',
        confidenceScore: 94.8,
        assessedAt: '08:56 AM',
        notes: 'AI Pre-Scan optimal.',
      },
      officialMoisturePercent: officialMoisture,
      officialForeignMatterPercent: officialForeignMatter,
      officialQualityGrade: officialGrade,
      baseMspRatePerQtl: baseMsp,
      stateBonusPerQtl: stateBonus,
      deductionPerQtl: deduction,
      effectiveRatePerQtl: effectiveRate,
      grossPayableAmount: totalGrossAmount,
      totalDeductions: totalDeductions,
      netPayableAmount: totalNetAmount,
      dbtStatus: 'INITIATED',
      dbtReferenceId: 'DBT-HAR-' + Date.now().toString().slice(-8),
      status: 'APPROVED',
      procuredAt: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
      officerName: mockOfficerProfile.fullName,
      officerId: mockOfficerProfile.officerCode,
      officialRemarks: remarks,
    };
    onCompleteProcurement(newRecord);
  };

  const handleReject = () => {
    if (!rejectionReason.trim()) {
      alert('Please specify an official reason for rejection.');
      return;
    }
    onRejectProcurement(rejectionReason);
  };

  return (
    <div className="rounded-2xl border border-gray-200/90 bg-white p-5 shadow-xs">
      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-base text-[#176B3A]">
            💰
          </span>
          <h3 className="text-sm font-bold text-gray-900">Procurement Settlement & Rate Engine</h3>
        </div>
        <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
          Govt. MSP & DBT Billing
        </span>
      </div>

      {/* Stepper */}
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 text-xs font-semibold">
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-2.5 text-center text-emerald-800">
          <span className="block text-[10px] font-bold uppercase text-emerald-600">Step 1</span>
          ✓ Gate Check-in
        </div>
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-2.5 text-center text-emerald-800">
          <span className="block text-[10px] font-bold uppercase text-emerald-600">Step 2</span>
          ✓ Scale Weighment
        </div>
        <div className="rounded-xl bg-purple-50 border-2 border-purple-400 p-2.5 text-center text-purple-900">
          <span className="block text-[10px] font-bold uppercase text-purple-600">Step 3 (Active)</span>
          Quality & Grading
        </div>
        <div className="rounded-xl bg-gray-50 border border-gray-200 p-2.5 text-center text-gray-400">
          <span className="block text-[10px] font-bold uppercase">Step 4</span>
          DBT Payment Order
        </div>
      </div>

      {/* Inputs & Rate Calculation Breakdown */}
      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Left: Quantity & Pricing Breakdown */}
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Final Accepted Net Quantity (Quintals)
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                step="0.01"
                value={acceptedQty}
                onChange={(e) => setAcceptedQty(parseFloat(e.target.value) || 0)}
                className="w-full rounded-xl border border-gray-300 bg-gray-50 p-2.5 text-sm font-extrabold text-gray-900 focus:border-[#176B3A] focus:bg-white focus:outline-none"
              />
              <span className="flex items-center px-3 rounded-xl bg-gray-100 text-xs font-bold text-gray-700">
                Quintals
              </span>
            </div>
            <p className="text-[11px] text-gray-500 mt-1">
              Weighed Net: <strong>{tokenItem.estimatedQuantityQtl} Qtl</strong> on Weighbridge WB-01
            </p>
          </div>

          {/* Rate Table */}
          <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-600">Base MSP Rate:</span>
              <span className="font-mono font-bold text-gray-900">₹{baseMsp.toLocaleString()} / Qtl</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">State Cabinet Incentive Bonus:</span>
              <span className="font-mono font-bold text-emerald-700">+ ₹{stateBonus.toLocaleString()} / Qtl</span>
            </div>
            {deduction > 0 && (
              <div className="flex justify-between text-rose-600">
                <span>Quality Deduction ({officialGrade}):</span>
                <span className="font-mono font-bold">- ₹{deduction.toLocaleString()} / Qtl</span>
              </div>
            )}
            <div className="flex justify-between border-t border-gray-200 pt-2 font-bold text-sm text-gray-900">
              <span>Effective Applied Rate:</span>
              <span className="font-mono text-[#176B3A]">₹{effectiveRate.toLocaleString()} / Qtl</span>
            </div>
          </div>
        </div>

        {/* Right: Net Settlement Payable Card */}
        <div className="rounded-2xl border-2 border-emerald-600/40 bg-emerald-50/60 p-4 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#176B3A]">
              Total Authorized DBT Disbursal
            </span>
            <div className="mt-2">
              <span className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
                ₹{totalNetAmount.toLocaleString('en-IN')}.00
              </span>
              <p className="text-xs text-gray-600 font-medium mt-1">
                Net amount for {acceptedQty} Quintals @ ₹{effectiveRate}/Qtl
              </p>
            </div>

            <div className="mt-3 rounded-xl bg-white p-2.5 border border-emerald-200 text-[11px] text-gray-700">
              <p>
                <strong>Beneficiary:</strong> {tokenItem.farmer.name}
              </p>
              <p className="font-mono text-gray-600">
                <strong>Account:</strong> {tokenItem.farmer.bankAccountMasked} (IFSC: {tokenItem.farmer.ifscCode})
              </p>
            </div>
          </div>

          <div className="mt-3 text-[10px] text-emerald-800 font-medium">
            ✓ Direct Payment Transfer scheduled within 48 hours via PFMS gateway upon approval.
          </div>
        </div>
      </div>

      {/* Remarks field */}
      <div className="mt-4">
        <label className="block text-xs font-bold text-gray-700 mb-1">
          Official Officer Remarks / Verification Notes (Mandatory for Audit)
        </label>
        <textarea
          rows={2}
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
          className="w-full rounded-xl border border-gray-300 p-2.5 text-xs text-gray-900 focus:border-[#176B3A] focus:outline-none"
          placeholder="Enter inspector remarks and physical lot condition..."
        ></textarea>
      </div>

      {/* Rejection Details if toggled */}
      {showRejectInput && (
        <div className="mt-3 rounded-xl border border-rose-300 bg-rose-50 p-3.5 space-y-2 animate-in fade-in">
          <label className="block text-xs font-bold text-rose-900">
            Official Rejection Reason (Required for Rejection Order)
          </label>
          <input
            type="text"
            value={rejectionReason}
            onChange={(e) => setRejectionReason(e.target.value)}
            placeholder="e.g. Moisture exceeds FAQ maximum 12% (Measured 14.8%), foreign matter high."
            className="w-full rounded-xl border border-rose-300 p-2 text-xs text-gray-900 focus:outline-none focus:border-rose-500"
          />
          <div className="flex gap-2 justify-end pt-1">
            <button
              type="button"
              onClick={() => setShowRejectInput(false)}
              className="px-3 py-1.5 text-xs font-semibold text-gray-600 hover:bg-white rounded-lg"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleReject}
              className="rounded-lg bg-rose-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-rose-700 shadow-xs"
            >
              Confirm Formal Rejection
            </button>
          </div>
        </div>
      )}

      {/* Main Buttons */}
      {!showRejectInput && (
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleApprove}
            className="flex-1 rounded-xl bg-[#176B3A] py-3 text-sm font-bold text-white shadow-md hover:bg-[#12582F] active:scale-98 transition-all flex items-center justify-center gap-2"
          >
            <span>📜</span>
            <span>Approve & Issue Procurement Certificate (₹{totalNetAmount.toLocaleString('en-IN')})</span>
          </button>

          <button
            type="button"
            onClick={() => setShowRejectInput(true)}
            className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-xs font-bold text-rose-700 hover:bg-rose-100 transition-colors"
          >
            Reject Produce Lot ✕
          </button>
        </div>
      )}
    </div>
  );
};
