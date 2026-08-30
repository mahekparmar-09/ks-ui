'use client';

import React from 'react';
import { AIQualityPreCheck, QualityGrade } from '../../../types/officerTypes';

interface QualityDecisionProps {
  aiPreCheck?: AIQualityPreCheck;
  officialMoisture: number;
  setOfficialMoisture: (val: number) => void;
  officialForeignMatter: number;
  setOfficialForeignMatter: (val: number) => void;
  officialGrade: QualityGrade;
  setOfficialGrade: (grade: QualityGrade) => void;
  cropName: string;
}

export const QualityDecision: React.FC<QualityDecisionProps> = ({
  aiPreCheck,
  officialMoisture,
  setOfficialMoisture,
  officialForeignMatter,
  setOfficialForeignMatter,
  officialGrade,
  setOfficialGrade,
  cropName,
}) => {
  return (
    <div className="rounded-2xl border border-gray-200/90 bg-white p-5 shadow-xs">
      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-100 text-lg text-purple-800">
            🔬
          </span>
          <div>
            <h3 className="text-sm font-bold text-gray-900">Crop Quality Assessment & Official Grading</h3>
            <p className="text-xs text-gray-500">Dual verification: Assistive AI Pre-Check + Physical Officer Assessment</p>
          </div>
        </div>

        <span className="rounded-full bg-purple-50 border border-purple-200 px-3 py-1 text-xs font-bold text-purple-800">
          Official Decision Console
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Left: Assistive AI Pre-Check (Advisory Only) */}
        <div className="rounded-2xl border-2 border-dashed border-[#F2B84B] bg-[#FFF3D6]/40 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-base">🤖</span>
              <span className="text-xs font-extrabold text-[#17231D]">
                Assistive AI Crop-Quality Scan
              </span>
            </div>
            <span className="rounded-full bg-[#F2B84B] px-2 py-0.5 text-[10px] font-black text-[#17231D]">
              Advisory Pre-Check
            </span>
          </div>

          <p className="mt-2 text-[11px] text-gray-600 leading-relaxed">
            Automated computer-vision & sensor scan conducted at inbound sampling tray:
          </p>

          <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
            <div className="rounded-xl bg-white p-2.5 border border-amber-200 text-center">
              <p className="text-[10px] text-gray-500 font-bold uppercase">Moisture</p>
              <p className="text-sm font-extrabold text-gray-900 mt-0.5">
                {aiPreCheck ? `${aiPreCheck.moisturePercent}%` : '11.6%'}
              </p>
              <span className="text-[10px] font-semibold text-emerald-700">✓ Optimal (≤12%)</span>
            </div>

            <div className="rounded-xl bg-white p-2.5 border border-amber-200 text-center">
              <p className="text-[10px] text-gray-500 font-bold uppercase">Foreign Matter</p>
              <p className="text-sm font-extrabold text-gray-900 mt-0.5">
                {aiPreCheck ? `${aiPreCheck.foreignMatterPercent}%` : '0.7%'}
              </p>
              <span className="text-[10px] font-semibold text-emerald-700">✓ Clean</span>
            </div>

            <div className="rounded-xl bg-white p-2.5 border border-amber-200 text-center">
              <p className="text-[10px] text-gray-500 font-bold uppercase">Suggested Grade</p>
              <p className="text-xs font-black text-[#176B3A] mt-0.5">Grade A (FAQ)</p>
              <span className="text-[10px] text-gray-500 font-mono">Conf: 94.8%</span>
            </div>
          </div>

          <div className="mt-3 rounded-xl bg-white/80 p-2.5 border border-amber-200 text-[11px] text-gray-700 italic">
            "{aiPreCheck?.notes || 'Clean bold grains, uniform color luster, moisture within standard Fair Average Quality limits.'}"
          </div>

          <div className="mt-2.5 text-[10px] text-amber-900 font-medium">
            ⚠️ <strong>Statutory Note:</strong> AI metrics are assistive only. Final grading and procurement authority strictly rest with the authorized Procurement Officer.
          </div>
        </div>

        {/* Right: Official Authorized Officer Grading Inputs */}
        <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-gray-900 uppercase tracking-wider">
                Officer Physical Inspection Decision
              </span>
              <span className="rounded-md bg-[#176B3A] text-white text-[10px] font-bold px-2 py-0.5">
                Authorized Input
              </span>
            </div>

            {/* Inputs */}
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">
                  Official Moisture % (Max 12.0%)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={officialMoisture}
                  onChange={(e) => setOfficialMoisture(parseFloat(e.target.value) || 0)}
                  className="w-full rounded-xl border border-gray-300 bg-white p-2 text-xs font-bold text-gray-900 focus:border-[#176B3A] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">
                  Foreign Matter % (Max 1.5%)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={officialForeignMatter}
                  onChange={(e) => setOfficialForeignMatter(parseFloat(e.target.value) || 0)}
                  className="w-full rounded-xl border border-gray-300 bg-white p-2 text-xs font-bold text-gray-900 focus:border-[#176B3A] focus:outline-none"
                />
              </div>
            </div>

            {/* Official Grade Selector */}
            <div className="mt-3">
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                Authorized Quality Grade Classification
              </label>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                <button
                  type="button"
                  onClick={() => setOfficialGrade('GRADE_A_FAQ')}
                  className={`rounded-xl p-2 text-center text-xs font-bold transition-all ${
                    officialGrade === 'GRADE_A_FAQ'
                      ? 'bg-[#176B3A] text-white shadow-xs'
                      : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  Grade A (FAQ)
                </button>

                <button
                  type="button"
                  onClick={() => setOfficialGrade('GRADE_B')}
                  className={`rounded-xl p-2 text-center text-xs font-bold transition-all ${
                    officialGrade === 'GRADE_B'
                      ? 'bg-amber-600 text-white shadow-xs'
                      : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  Grade B (Minor Chaff)
                </button>

                <button
                  type="button"
                  onClick={() => setOfficialGrade('SUB_STANDARD')}
                  className={`rounded-xl p-2 text-center text-xs font-bold transition-all ${
                    officialGrade === 'SUB_STANDARD'
                      ? 'bg-orange-600 text-white shadow-xs'
                      : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  Sub-Standard
                </button>

                <button
                  type="button"
                  onClick={() => setOfficialGrade('REJECTED')}
                  className={`rounded-xl p-2 text-center text-xs font-bold transition-all ${
                    officialGrade === 'REJECTED'
                      ? 'bg-rose-600 text-white shadow-xs'
                      : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  Reject Lot ✕
                </button>
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between text-xs font-semibold text-emerald-800 bg-emerald-50 p-2.5 rounded-xl border border-emerald-200">
            <span>Selected Grade: <strong>{officialGrade.replace(/_/g, ' ')}</strong></span>
            <span>Applicable MSP Base: <strong>Full Rate Applicable</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
};
