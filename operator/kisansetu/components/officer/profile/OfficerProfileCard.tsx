'use client';

import React from 'react';
import { OfficerProfile } from '../../../types/officerTypes';

interface OfficerProfileCardProps {
  profile: OfficerProfile;
}

export const OfficerProfileCard: React.FC<OfficerProfileCardProps> = ({ profile }) => {
  const targetPercent = Math.min(
    100,
    Math.round((profile.procurementCentre.currentProcuredQtl / profile.shift.dailyTargetQtl) * 100)
  );

  return (
    <div className="rounded-3xl border border-gray-200/90 bg-white p-6 shadow-xs">
      {/* Top Banner & Avatar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-6">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#176B3A] text-2xl font-black text-white shadow-md ring-4 ring-emerald-100">
            RS
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-black text-gray-900 tracking-tight">{profile.fullName}</h2>
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-[#176B3A]">
                ✓ Govt. Verified
              </span>
            </div>
            <p className="text-xs font-semibold text-gray-600 mt-0.5">{profile.designation}</p>
            <p className="text-[11px] text-gray-400 font-mono mt-0.5">
              Emp Code: <strong className="text-gray-700">{profile.officerCode}</strong>
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-gray-50 border border-gray-200/70 p-3 text-right">
          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Department</span>
          <p className="text-xs font-bold text-gray-800 mt-0.5 max-w-xs">{profile.department}</p>
        </div>
      </div>

      {/* Grid of details */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* Mandi Centre */}
        <div className="rounded-2xl bg-gray-50/80 p-4 border border-gray-200/60">
          <p className="text-[10px] font-bold uppercase text-gray-400">Assigned Procurement Mandi</p>
          <p className="mt-1 text-sm font-extrabold text-gray-900">{profile.procurementCentre.name}</p>
          <p className="text-xs text-gray-600 mt-0.5">{profile.procurementCentre.address}</p>
          <p className="text-[11px] text-emerald-700 font-semibold mt-1">
            Mandi Code: <span className="font-mono">{profile.procurementCentre.code}</span> ({profile.procurementCentre.yardNumber})
          </p>
        </div>

        {/* Shift Details */}
        <div className="rounded-2xl bg-gray-50/80 p-4 border border-gray-200/60">
          <p className="text-[10px] font-bold uppercase text-gray-400">Current Shift Station</p>
          <p className="mt-1 text-sm font-extrabold text-[#176B3A]">{profile.shift.name}</p>
          <p className="text-xs text-gray-700 font-semibold mt-0.5">🕒 {profile.shift.timing}</p>
          <p className="text-xs text-gray-600 mt-1">
            📍 {profile.shift.assignedCounter}
          </p>
          <p className="text-xs text-blue-700 font-medium">
            ⚖️ {profile.shift.assignedWeighbridge}
          </p>
        </div>

        {/* Contact Info */}
        <div className="rounded-2xl bg-gray-50/80 p-4 border border-gray-200/60">
          <p className="text-[10px] font-bold uppercase text-gray-400">Official Contact</p>
          <p className="mt-1 text-xs font-bold text-gray-900 font-mono">✉️ {profile.contact.email}</p>
          <p className="mt-1 text-xs font-bold text-gray-900 font-mono">📞 {profile.contact.mobile}</p>
          <p className="mt-1 text-[11px] text-gray-500 font-mono">Alt: {profile.contact.altMobile}</p>
        </div>
      </div>

      {/* Target Progress Bar */}
      <div className="mt-6 rounded-2xl bg-gradient-to-r from-emerald-50 to-[#FFF3D6] p-4 border border-emerald-200/80">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-gray-900">Today's Station Target Progress</span>
          <span className="font-mono font-extrabold text-[#176B3A]">
            {profile.procurementCentre.currentProcuredQtl} / {profile.shift.dailyTargetQtl} Quintals ({targetPercent}%)
          </span>
        </div>
        <div className="mt-2 w-full rounded-full bg-gray-200 h-3 overflow-hidden">
          <div
            className="h-full rounded-full bg-[#176B3A] transition-all duration-500"
            style={{ width: `${targetPercent}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};
