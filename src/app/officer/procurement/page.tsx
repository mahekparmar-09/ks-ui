'use client';

import React, { useState } from 'react';
import { mockQueueData } from '../../../data/mockOfficerQueue';

const WORKFLOW_STEPS = ['Received', 'Weighed', 'Quality / Acceptance', 'Completed'];

type Decision = 'ACCEPT' | 'REJECT' | 'HOLD' | null;
type Grade = 'A' | 'B' | 'C' | '';

const MSP_RATES: Record<string, number> = {
  'Wheat': 2275,
  'Onion': 1500,
  'Tomato': 1200,
  'Soybean': 4300,
  'Maize': 1870,
};

export default function ProcurementPage() {
  const farmer = mockQueueData.find(q => q.status === 'SERVING')!;
  const aiCheck = farmer.aiPreCheck;
  const netQty = farmer.actualAcceptedQuantityKg ?? farmer.estimatedQuantityKg;

  const [decision, setDecision] = useState<Decision>(null);
  const [grade, setGrade] = useState<Grade>('');
  const [rejectionReason, setRejectionReason] = useState('');
  const [currentStep, setCurrentStep] = useState(2); // 0-indexed, 2 = Quality step
  const [completed, setCompleted] = useState(false);

  const baseRate = MSP_RATES[farmer.produceName] ?? 2000;
  const bonusRate = grade === 'A' ? 125 : 0;
  const appliedRate = baseRate + bonusRate;
  const totalAmount = (netQty / 100) * appliedRate;

  const handleComplete = () => {
    if (decision === 'ACCEPT' && grade) {
      setCurrentStep(3);
      setCompleted(true);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold text-[#176B3A]">Procurement Processing</h1>
        <p className="mt-1 text-sm text-gray-500">Review produce, weighment, quality and final acceptance.</p>
      </div>

      {/* Workflow stepper */}
      <div className="rounded-[20px] border border-gray-100 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between">
          {WORKFLOW_STEPS.map((step, i) => (
            <React.Fragment key={step}>
              <div className="flex flex-col items-center gap-1.5 flex-1">
                <div className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold border-2 transition-all ${
                  i < currentStep ? 'bg-[#176B3A] border-[#176B3A] text-white'
                  : i === currentStep ? 'border-[#176B3A] text-[#176B3A] bg-white'
                  : 'border-gray-200 text-gray-400 bg-white'
                }`}>
                  {i < currentStep ? '✓' : i + 1}
                </div>
                <span className={`text-xs font-medium text-center leading-tight ${i === currentStep ? 'text-[#176B3A] font-semibold' : i < currentStep ? 'text-gray-600' : 'text-gray-400'}`}>
                  {step}
                </span>
              </div>
              {i < WORKFLOW_STEPS.length - 1 && (
                <div className={`h-0.5 flex-1 mx-2 mb-5 ${i < currentStep ? 'bg-[#176B3A]' : 'bg-gray-200'}`} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Left: Farmer Details */}
        <div className="space-y-5">
          {/* Farmer Details Card */}
          <div className="rounded-[20px] border border-gray-100 bg-white p-6 shadow-xs">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Farmer Details</p>
            <div className="space-y-3">
              {[
                ['Farmer', farmer.farmer.name],
                ['Token', farmer.tokenNumber],
                ['Mobile', farmer.farmer.phone],
                ['Produce', farmer.produceName],
                ['Crop Variety', farmer.cropVariety ?? '—'],
                ['Estimated Quantity', `${farmer.estimatedQuantityKg} kg`],
                ['Check-in Time', farmer.arrivalTime ?? '—'],
                ['Village', `${farmer.farmer.village}, ${farmer.farmer.district}`],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between py-2 border-b border-gray-50 text-sm">
                  <span className="text-gray-500 font-medium">{label}</span>
                  <span className="font-semibold text-gray-900 text-right">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Weight Details */}
          <div className="rounded-[20px] border border-gray-100 bg-white p-6 shadow-xs">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Weight Details</p>
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b border-gray-50 text-sm">
                <span className="text-gray-500">Estimated Quantity</span>
                <span className="font-semibold">{farmer.estimatedQuantityKg} kg</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-50 text-sm">
                <span className="text-gray-500">Actual Accepted Quantity</span>
                <span className="font-bold text-[#176B3A] text-base">{netQty} kg</span>
              </div>
              <div className="flex justify-between py-2 text-sm">
                <span className="text-gray-500">Unit</span>
                <span className="font-semibold">kg</span>
              </div>
            </div>
            <button className="mt-4 rounded-xl border border-[#176B3A] px-4 py-2 text-sm font-semibold text-[#176B3A] hover:bg-emerald-50 transition-colors">
              View Weighment →
            </button>
          </div>
        </div>

        {/* Right: AI Pre-check + Officer Decision */}
        <div className="space-y-5">
          {/* AI Quality Pre-check */}
          {aiCheck && (
            <div className="rounded-[20px] border border-gray-100 bg-white p-6 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">AI Quality Pre-check</p>
                <span className="rounded-full bg-amber-50 border border-amber-200 px-2.5 py-1 text-xs font-semibold text-amber-700">
                  Assistive Only
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-4 text-center">
                  <p className="text-xs text-gray-500 mb-1">Suggested Grade</p>
                  <p className="text-3xl font-black text-[#176B3A]">{aiCheck.suggestedGrade}</p>
                </div>
                <div className="rounded-2xl bg-gray-50 border border-gray-100 p-4 text-center">
                  <p className="text-xs text-gray-500 mb-1">Confidence</p>
                  <p className="text-3xl font-black text-gray-800">{aiCheck.confidence}%</p>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between py-1.5 border-b border-gray-50">
                  <span className="text-gray-500">Moisture</span>
                  <span className="font-semibold">{aiCheck.moisturePercent}%</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-gray-50">
                  <span className="text-gray-500">Foreign Matter</span>
                  <span className="font-semibold">{aiCheck.foreignMatterPercent}%</span>
                </div>
                <p className="text-xs text-gray-500 pt-2">{aiCheck.notes}</p>
              </div>

              <div className="mt-4 rounded-2xl bg-amber-50 border border-amber-100 p-3">
                <p className="text-xs text-amber-800 leading-relaxed">
                  ⚠️ This result is <strong>assistive only</strong>. Final quality grade and acceptance decision must be made by the authorised procurement officer.
                </p>
              </div>
            </div>
          )}

          {/* Officer Decision */}
          <div className="rounded-[20px] border border-gray-100 bg-white p-6 shadow-xs">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Officer Decision</p>

            {/* Accept / Reject / Hold */}
            <div className="flex gap-2 mb-5">
              {(['ACCEPT', 'REJECT', 'HOLD'] as Decision[]).map(d => (
                <button
                  key={d}
                  onClick={() => setDecision(d)}
                  className={`flex-1 rounded-2xl border py-2.5 text-sm font-semibold transition-all ${
                    decision === d
                      ? d === 'ACCEPT' ? 'bg-[#176B3A] border-[#176B3A] text-white'
                        : d === 'REJECT' ? 'bg-rose-600 border-rose-600 text-white'
                        : 'bg-amber-500 border-amber-500 text-white'
                      : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {d === 'ACCEPT' ? 'Accept' : d === 'REJECT' ? 'Reject' : 'Hold'}
                </button>
              ))}
            </div>

            {/* Grade & Rate */}
            {decision === 'ACCEPT' && (
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">Quality Grade</label>
                  <select
                    value={grade}
                    onChange={e => setGrade(e.target.value as Grade)}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm focus:border-[#176B3A] focus:outline-none"
                  >
                    <option value="">Select grade...</option>
                    <option value="A">Grade A (Excellent)</option>
                    <option value="B">Grade B (Good)</option>
                    <option value="C">Grade C (Fair)</option>
                  </select>
                </div>
                {grade && (
                  <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
                    <p className="text-xs text-gray-500 mb-1">Applied Rate</p>
                    <p className="text-xl font-bold text-[#176B3A]">₹{appliedRate.toLocaleString('en-IN')} / quintal</p>
                    {bonusRate > 0 && (
                      <p className="text-xs text-emerald-700 mt-1">Includes Grade A bonus of ₹{bonusRate}/qtl</p>
                    )}
                  </div>
                )}
              </div>
            )}

            {decision === 'REJECT' && (
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2">Rejection Reason</label>
                <textarea
                  value={rejectionReason}
                  onChange={e => setRejectionReason(e.target.value)}
                  placeholder="Provide a reason for rejection..."
                  rows={3}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm focus:border-rose-400 focus:outline-none resize-none"
                />
              </div>
            )}

            {/* Summary */}
            {decision === 'ACCEPT' && grade && (
              <div className="mt-5 rounded-[20px] border border-gray-100 bg-gray-50 p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Procurement Summary</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Accepted Quantity</span>
                    <span className="font-semibold">{netQty} kg</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Applied Rate</span>
                    <span className="font-semibold">₹{appliedRate.toLocaleString('en-IN')} / qtl</span>
                  </div>
                  <div className="flex justify-between border-t border-gray-200 pt-2 mt-2">
                    <span className="font-semibold text-gray-700">Estimated Total</span>
                    <span className="text-lg font-bold text-[#176B3A]">₹{totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                  <p className="text-xs text-emerald-700 font-semibold">Ready for Completion</p>
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          {!completed ? (
            <div className="flex gap-3">
              <button className="flex-1 rounded-2xl border border-gray-200 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                Save Draft
              </button>
              {decision === 'ACCEPT' && grade && (
                <button
                  onClick={handleComplete}
                  className="flex-1 rounded-2xl bg-[#176B3A] py-3 text-sm font-semibold text-white hover:bg-[#145E33] transition-colors"
                >
                  Complete Procurement
                </button>
              )}
              {decision === 'REJECT' && rejectionReason && (
                <button className="flex-1 rounded-2xl bg-rose-600 py-3 text-sm font-semibold text-white hover:bg-rose-700 transition-colors">
                  Reject Procurement
                </button>
              )}
            </div>
          ) : (
            <div className="rounded-[20px] border border-emerald-200 bg-emerald-50 p-5 text-center">
              <p className="text-3xl mb-2">✅</p>
              <p className="text-base font-bold text-emerald-800">Procurement Completed</p>
              <p className="text-sm text-emerald-700 mt-1">Payment process initiated via DBT for {farmer.farmer.name}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
