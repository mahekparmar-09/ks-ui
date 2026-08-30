'use client';

import React, { useState } from 'react';
import { OperationalException, ExceptionSeverity, QueueItem } from '../../../types/officerTypes';
import { mockOfficerProfile } from '../../../data/mockOfficer';

interface RaiseExceptionModalProps {
  queueItems: QueueItem[];
  onClose: () => void;
  onSubmit: (exception: OperationalException) => void;
}

export const RaiseExceptionModal: React.FC<RaiseExceptionModalProps> = ({
  queueItems,
  onClose,
  onSubmit,
}) => {
  const [tokenNumber, setTokenNumber] = useState<string>('TK-1048');
  const [category, setCategory] = useState<OperationalException['category']>('NO_SHOW');
  const [severity, setSeverity] = useState<ExceptionSeverity>('MEDIUM');
  const [description, setDescription] = useState<string>('');

  const selectedFarmer = queueItems.find((q) => q.tokenNumber === tokenNumber);

  const getCategoryLabel = (cat: OperationalException['category']) => {
    switch (cat) {
      case 'NO_SHOW':
        return 'Farmer No-Show / Absent at Call';
      case 'LATE_ARRIVAL':
        return 'Late Arrival (> 90 mins after slot)';
      case 'DOCUMENT_MISMATCH':
        return 'Land Record / Aadhaar Mismatch';
      case 'QUALITY_REJECTED':
        return 'Moisture Exceeds FAQ Upper Limit';
      case 'SCALE_MALFUNCTION':
        return 'Weighbridge Sensor Malfunction';
      case 'COUNTER_PAUSED':
        return 'Counter Offline / Shift Handover';
      case 'NETWORK_ISSUE':
        return 'Mandi Local Network / Server Outage';
      default:
        return 'Other Operational Exception';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) {
      alert('Please provide an operational description of the issue.');
      return;
    }

    const newIssue: OperationalException = {
      id: 'EXC-' + Date.now(),
      issueCode: 'ISS-' + category.slice(0, 2) + '-' + Math.floor(1000 + Math.random() * 9000),
      tokenNumber: tokenNumber === 'NONE' ? undefined : tokenNumber,
      farmerName: selectedFarmer?.farmer.name,
      farmerPhone: selectedFarmer?.farmer.phone,
      category: category,
      categoryLabel: getCategoryLabel(category),
      severity: severity,
      description: description,
      reportedAt: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
      reportedBy: `${mockOfficerProfile.fullName} (${mockOfficerProfile.shift.assignedCounter})`,
      status: 'PENDING',
      assignedOfficer: mockOfficerProfile.fullName,
    };

    onSubmit(newIssue);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl text-gray-900 border border-gray-200">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-lg text-amber-800">
              ⚠️
            </span>
            <div>
              <h3 className="text-base font-bold text-gray-900">Raise Operational Incident / Exception</h3>
              <p className="text-xs text-gray-500">Log traceable issue for supervisor and mandi audit</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-lg">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5 text-xs">
          {/* Related Token / Farmer */}
          <div>
            <label className="block font-bold text-gray-700 mb-1">Associated Token # / Farmer (If applicable)</label>
            <select
              value={tokenNumber}
              onChange={(e) => setTokenNumber(e.target.value)}
              className="w-full rounded-xl border border-gray-300 bg-gray-50 p-2.5 text-xs font-bold text-gray-900 focus:border-amber-600 focus:bg-white focus:outline-none"
            >
              <option value="NONE">-- General Mandi Issue (No specific token) --</option>
              {queueItems.map((q) => (
                <option key={q.id} value={q.tokenNumber}>
                  {q.tokenNumber} - {q.farmer.name} ({q.produceName})
                </option>
              ))}
            </select>
          </div>

          {/* Category Dropdown */}
          <div>
            <label className="block font-bold text-gray-700 mb-1">Exception Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as any)}
              className="w-full rounded-xl border border-gray-300 bg-gray-50 p-2.5 text-xs font-semibold text-gray-900 focus:border-amber-600 focus:bg-white focus:outline-none"
            >
              <option value="NO_SHOW">Farmer No-Show / Absent at Call</option>
              <option value="LATE_ARRIVAL">Late Arrival (&gt; 90 mins after slot)</option>
              <option value="DOCUMENT_MISMATCH">Land Record / Aadhaar Mismatch</option>
              <option value="QUALITY_REJECTED">Moisture Exceeds FAQ Upper Limit</option>
              <option value="SCALE_MALFUNCTION">Weighbridge Sensor Malfunction</option>
              <option value="COUNTER_PAUSED">Counter Offline / Shift Handover</option>
              <option value="NETWORK_ISSUE">Mandi Local Network / Server Outage</option>
              <option value="OTHER">Other Operational Issue</option>
            </select>
          </div>

          {/* Severity Radio */}
          <div>
            <label className="block font-bold text-gray-700 mb-1">Severity Level</label>
            <div className="grid grid-cols-4 gap-2">
              {(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'] as ExceptionSeverity[]).map((sev) => (
                <button
                  key={sev}
                  type="button"
                  onClick={() => setSeverity(sev)}
                  className={`rounded-xl py-2 text-center text-xs font-bold transition-all ${
                    severity === sev
                      ? sev === 'CRITICAL'
                        ? 'bg-rose-600 text-white'
                        : sev === 'HIGH'
                        ? 'bg-orange-600 text-white'
                        : sev === 'MEDIUM'
                        ? 'bg-amber-600 text-white'
                        : 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {sev}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block font-bold text-gray-700 mb-1">Detailed Incident Description & Justification</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the operational issue, farmer interaction, or equipment malfunction..."
              className="w-full rounded-xl border border-gray-300 p-2.5 text-xs text-gray-900 focus:border-amber-600 focus:outline-none"
              required
            ></textarea>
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
              className="flex-1 rounded-xl bg-amber-600 py-2.5 text-xs font-bold text-white shadow-md hover:bg-amber-700"
            >
              Submit & Log Incident
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface ResolveExceptionModalProps {
  exception: OperationalException | null;
  onClose: () => void;
  onResolve: (id: string, remarks: string) => void;
}

export const ResolveExceptionModal: React.FC<ResolveExceptionModalProps> = ({
  exception,
  onClose,
  onResolve,
}) => {
  const [remarks, setRemarks] = useState<string>('');

  if (!exception) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!remarks.trim()) {
      alert('Please enter mandatory resolution remarks before marking as resolved.');
      return;
    }
    onResolve(exception.id, remarks);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl text-gray-900 border border-gray-200">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-lg text-[#176B3A]">
              ✓
            </span>
            <div>
              <h3 className="text-base font-bold text-gray-900">Resolve Operational Exception</h3>
              <p className="font-mono text-xs text-gray-500">{exception.issueCode}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-lg">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3 text-xs">
          <div className="rounded-xl bg-gray-50 p-3 border border-gray-200">
            <p className="font-bold text-gray-900">{exception.categoryLabel}</p>
            <p className="text-gray-600 mt-1">{exception.description}</p>
            {exception.farmerName && (
              <p className="text-[11px] text-gray-500 font-medium mt-1">
                Farmer: {exception.farmerName} • Token: {exception.tokenNumber}
              </p>
            )}
          </div>

          <div>
            <label className="block font-bold text-gray-700 mb-1">
              Official Resolution Action & Remarks (Mandatory)
            </label>
            <textarea
              rows={3}
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="e.g. Mandi Secretary granted late grace entry; farmer passed gate verification."
              className="w-full rounded-xl border border-gray-300 p-2.5 text-xs text-gray-900 focus:border-[#176B3A] focus:outline-none"
              required
            ></textarea>
          </div>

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
              className="flex-1 rounded-xl bg-[#176B3A] py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#12582F]"
            >
              Confirm Resolution
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
