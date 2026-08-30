'use client';

import React from 'react';
import Link from 'next/link';

export const AlertsPanel: React.FC = () => {
  return (
    <div className="rounded-2xl border border-rose-200/80 bg-rose-50/40 p-5 shadow-xs">
      <div className="flex items-center justify-between border-b border-rose-200/60 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-100 text-base text-rose-800">
            🚨
          </span>
          <h3 className="text-sm font-bold text-rose-950">Important Centre Alerts & Advisories</h3>
        </div>
        <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-800">
          2 Action Required
        </span>
      </div>

      <div className="mt-3 space-y-3">
        {/* Alert 1 */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl bg-white p-3.5 border border-rose-200/60 shadow-xs">
          <div className="flex items-start gap-3">
            <span className="text-xl">⚠️</span>
            <div>
              <p className="text-xs font-bold text-gray-900">Weighbridge WB-04 Zero-Tare Variance</p>
              <p className="text-[11px] text-gray-600 mt-0.5">
                Technical inspection underway. Heavy trolley arrivals being diverted to WB-01.
              </p>
            </div>
          </div>
          <Link
            href="/officer/weighment"
            className="shrink-0 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-rose-700 text-center"
          >
            Manage Scale →
          </Link>
        </div>

        {/* Alert 2 */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl bg-white p-3.5 border border-amber-200/60 shadow-xs">
          <div className="flex items-start gap-3">
            <span className="text-xl">💧</span>
            <div>
              <p className="text-xs font-bold text-gray-900">Moisture Threshold Warning for Taraori & Assandh Blocks</p>
              <p className="text-[11px] text-gray-600 mt-0.5">
                Recent morning dew reported. Ensure double-check of electronic moisture meters before approving FAQ grade.
              </p>
            </div>
          </div>
          <Link
            href="/officer/procurement"
            className="shrink-0 rounded-lg bg-[#176B3A] px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-[#12582F] text-center"
          >
            Quality Guidelines →
          </Link>
        </div>
      </div>
    </div>
  );
};
