'use client';

import React, { useState } from 'react';
import { QueueItem } from '../../../types/officerTypes';

interface CheckInModalProps {
  item: QueueItem | null;
  onClose: () => void;
  onConfirm: (itemId: string, gateNo: string) => void;
}

export const CheckInModal: React.FC<CheckInModalProps> = ({ item, onClose, onConfirm }) => {
  const [gateNo, setGateNo] = useState('GATE-02-' + Math.floor(100 + Math.random() * 900));
  const [aadhaarVerified, setAadhaarVerified] = useState(true);
  const [landVerified, setLandVerified] = useState(true);
  const [trolleyVerified, setTrolleyVerified] = useState(true);

  if (!item) return null;

  const handleCheckInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirm(item.id, gateNo);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-xl text-[#176B3A]">
              🚪
            </span>
            <div>
              <h3 className="text-base font-bold text-gray-900">Physical Gate Check-In & Verification</h3>
              <p className="text-xs text-gray-500">Token: <span className="font-mono font-bold text-gray-800">{item.tokenNumber}</span></p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-lg">✕</button>
        </div>

        <form onSubmit={handleCheckInSubmit} className="mt-4 space-y-4">
          {/* Farmer Card */}
          <div className="rounded-xl bg-gray-50 p-3.5 border border-gray-200">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-extrabold text-gray-900">{item.farmer.name}</p>
                <p className="text-xs text-gray-600 font-medium">Village: {item.farmer.village}, Dist: {item.farmer.district}</p>
                <p className="text-xs text-gray-500 font-mono mt-0.5">Phone: {item.farmer.phone}</p>
              </div>
              <span className="rounded-lg bg-[#FFF3D6] border border-[#F2B84B] px-2 py-0.5 text-xs font-bold text-[#17231D]">
                {item.produceName} ({item.estimatedQuantityQtl} Qtl)
              </span>
            </div>
          </div>

          {/* Verification Checklist */}
          <div className="space-y-2 rounded-xl border border-gray-200 p-3.5">
            <p className="text-xs font-bold text-gray-800 uppercase tracking-wider">Mandi Security Checklist</p>
            
            <label className="flex items-center gap-2.5 text-xs text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={aadhaarVerified}
                onChange={(e) => setAadhaarVerified(e.target.checked)}
                className="h-4 w-4 rounded text-[#176B3A] focus:ring-[#176B3A]"
              />
              <span>Physical Farmer Aadhaar / Photo ID matches ({item.farmer.aadhaarMasked})</span>
            </label>

            <label className="flex items-center gap-2.5 text-xs text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={landVerified}
                onChange={(e) => setLandVerified(e.target.checked)}
                className="h-4 w-4 rounded text-[#176B3A] focus:ring-[#176B3A]"
              />
              <span>Meri Fasal Mera Byora Land Record Verified ({item.farmer.landAreaAcres} Acres registered)</span>
            </label>

            <label className="flex items-center gap-2.5 text-xs text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={trolleyVerified}
                onChange={(e) => setTrolleyVerified(e.target.checked)}
                className="h-4 w-4 rounded text-[#176B3A] focus:ring-[#176B3A]"
              />
              <span>Vehicle physical number verified: <strong className="font-mono">{item.vehicleNumber}</strong></span>
            </label>
          </div>

          {/* Gate Entry Number Input */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Assigned Gate Entry Pass #</label>
            <input
              type="text"
              value={gateNo}
              onChange={(e) => setGateNo(e.target.value)}
              className="w-full rounded-xl border border-gray-300 p-2.5 text-xs font-mono text-gray-900 focus:border-[#176B3A] focus:outline-none"
              required
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-gray-300 bg-white py-2.5 text-xs font-bold text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!aadhaarVerified || !landVerified || !trolleyVerified}
              className="flex-1 rounded-xl bg-[#176B3A] py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#12582F] disabled:opacity-50"
            >
              Confirm Gate Entry & Add to Yard
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface SkipReasonModalProps {
  item: QueueItem | null;
  onClose: () => void;
  onConfirm: (itemId: string, reason: string) => void;
}

export const SkipReasonModal: React.FC<SkipReasonModalProps> = ({ item, onClose, onConfirm }) => {
  const [reason, setReason] = useState('Farmer absent after 3 public address announcements.');

  if (!item) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirm(item.id, reason);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 text-2xl text-rose-600">
          ⚠️
        </div>
        <h3 className="mt-4 text-base font-bold text-gray-900">Mark Token # {item.tokenNumber} as Skipped / No-Show?</h3>
        <p className="mt-1 text-xs text-gray-500">
          Farmer: <strong className="text-gray-800">{item.farmer.name}</strong> • Counter: {item.assignedCounter}
        </p>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Reason for Skip / No-Show (Required)</label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full rounded-xl border border-gray-300 p-2.5 text-xs text-gray-800 focus:border-rose-500 focus:outline-none"
            >
              <option value="Farmer absent after 3 public address announcements.">Farmer absent after 3 public address announcements.</option>
              <option value="Vehicle parked in incorrect bay / unable to locate tractor.">Vehicle parked in incorrect bay / unable to locate tractor.</option>
              <option value="Farmer requested 15-minute grace period.">Farmer requested 15-minute grace period.</option>
              <option value="Document mismatch held for supervisor inspection.">Document mismatch held for supervisor inspection.</option>
            </select>
          </div>

          <p className="text-[11px] text-gray-500 leading-relaxed">
            Note: Skipped farmers can be easily requeued without losing booking rights once they report to Counter 2.
          </p>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-gray-300 bg-white py-2.5 text-xs font-bold text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 rounded-xl bg-rose-600 py-2.5 text-xs font-bold text-white shadow-md hover:bg-rose-700"
            >
              Confirm Skip
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface FarmerDetailsModalProps {
  item: QueueItem | null;
  onClose: () => void;
}

export const FarmerDetailsModal: React.FC<FarmerDetailsModalProps> = ({ item, onClose }) => {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div>
            <span className="font-mono text-xs font-bold bg-emerald-100 text-[#176B3A] px-2 py-0.5 rounded-md">
              {item.tokenNumber}
            </span>
            <h3 className="text-lg font-bold text-gray-900 mt-1">{item.farmer.name}</h3>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
        </div>

        <div className="mt-4 space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-2 bg-gray-50 p-3 rounded-xl">
            <div>
              <p className="text-gray-400 font-medium">Village & District</p>
              <p className="font-bold text-gray-800">{item.farmer.village}, {item.farmer.district}</p>
            </div>
            <div>
              <p className="text-gray-400 font-medium">Phone Number</p>
              <p className="font-mono font-bold text-gray-800">{item.farmer.phone}</p>
            </div>
            <div className="mt-2">
              <p className="text-gray-400 font-medium">Aadhaar (Masked)</p>
              <p className="font-mono font-bold text-gray-800">{item.farmer.aadhaarMasked}</p>
            </div>
            <div className="mt-2">
              <p className="text-gray-400 font-medium">DBT Bank Account</p>
              <p className="font-mono font-bold text-emerald-800">{item.farmer.bankAccountMasked}</p>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 p-3">
            <p className="text-[11px] font-bold text-gray-400 uppercase">Crop & Land Record</p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              <div>
                <p className="text-gray-500">Produce</p>
                <p className="font-bold text-[#176B3A]">{item.produceName}</p>
              </div>
              <div>
                <p className="text-gray-500">Variety</p>
                <p className="font-semibold text-gray-800">{item.cropVariety}</p>
              </div>
              <div>
                <p className="text-gray-500">Land Area</p>
                <p className="font-bold text-gray-800">{item.farmer.landAreaAcres} Acres</p>
              </div>
            </div>
          </div>

          {item.aiPreCheck && (
            <div className="rounded-xl bg-[#FFF3D6] p-3 border border-[#F2B84B]">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#17231D] text-xs">Assistive AI Quality Pre-Check</span>
                <span className="font-mono text-[10px] text-gray-600">Score: {item.aiPreCheck.confidenceScore}%</span>
              </div>
              <div className="mt-2 grid grid-cols-3 gap-2 text-[11px]">
                <div>
                  <span className="text-gray-600">Moisture:</span>
                  <span className="font-bold text-gray-900 ml-1">{item.aiPreCheck.moisturePercent}%</span>
                </div>
                <div>
                  <span className="text-gray-600">Foreign Matter:</span>
                  <span className="font-bold text-gray-900 ml-1">{item.aiPreCheck.foreignMatterPercent}%</span>
                </div>
                <div>
                  <span className="text-gray-600">Suggested:</span>
                  <span className="font-bold text-emerald-800 ml-1">Grade A FAQ</span>
                </div>
              </div>
              <p className="mt-1 text-[10px] text-gray-600 italic">"{item.aiPreCheck.notes}"</p>
            </div>
          )}
        </div>

        <div className="mt-5">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl bg-gray-900 py-2.5 text-xs font-bold text-white hover:bg-black"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
};
