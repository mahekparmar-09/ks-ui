'use client';

import React from 'react';
import Link from 'next/link';

interface StatsProps {
  totalBooked: number;
  checkedIn: number;
  waiting: number;
  servingToken: string;
  servingFarmer: string;
  completed: number;
  pending: number;
  totalQtl: number;
  totalAmount: number;
}

export const OverviewStats: React.FC<StatsProps> = ({
  totalBooked,
  checkedIn,
  waiting,
  servingToken,
  servingFarmer,
  completed,
  pending,
  totalQtl,
  totalAmount,
}) => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {/* 1. Serving Token Highlight Card */}
      <div className="rounded-2xl border-2 border-[#F2B84B] bg-[#FFF3D6] p-4 shadow-sm xl:col-span-2 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-2 -mr-2 h-16 w-16 rounded-full bg-[#F2B84B]/20 blur-xl"></div>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#176B3A]">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Currently Serving
          </span>
          <span className="rounded-md bg-[#176B3A] px-2 py-0.5 text-[11px] font-bold text-white">
            Counter #02
          </span>
        </div>

        <div className="mt-2 flex items-baseline justify-between">
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-[#17231D] tracking-tight">
              {servingToken}
            </p>
            <p className="text-xs font-semibold text-gray-800 mt-0.5 truncate max-w-[200px]">
              {servingFarmer} • Wheat (64.2 Qtl)
            </p>
          </div>
          <Link
            href="/officer/procurement"
            className="rounded-xl bg-[#176B3A] px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-[#12582F] transition-colors"
          >
            Process →
          </Link>
        </div>
      </div>

      {/* 2. Total Booked Farmers */}
      <div className="rounded-2xl border border-gray-200/90 bg-white p-4 shadow-xs">
        <div className="flex items-center justify-between text-gray-500">
          <span className="text-xs font-semibold">Booked Today</span>
          <span className="text-lg">📋</span>
        </div>
        <p className="mt-2 text-2xl font-bold text-gray-900">{totalBooked}</p>
        <div className="mt-1 flex items-center gap-1 text-[11px] text-gray-500 font-medium">
          <span className="text-emerald-600 font-bold">100%</span> allocated quota
        </div>
      </div>

      {/* 3. Checked In */}
      <div className="rounded-2xl border border-gray-200/90 bg-white p-4 shadow-xs">
        <div className="flex items-center justify-between text-gray-500">
          <span className="text-xs font-semibold">Checked-In</span>
          <span className="text-lg">🚪</span>
        </div>
        <p className="mt-2 text-2xl font-bold text-emerald-700">{checkedIn}</p>
        <div className="mt-1 flex items-center gap-1 text-[11px] text-gray-500 font-medium">
          <span className="text-emerald-600 font-bold">{Math.round((checkedIn / totalBooked) * 100)}%</span> in mandi premises
        </div>
      </div>

      {/* 4. Waiting in Yard */}
      <div className="rounded-2xl border border-gray-200/90 bg-white p-4 shadow-xs">
        <div className="flex items-center justify-between text-gray-500">
          <span className="text-xs font-semibold">Waiting in Yard</span>
          <span className="text-lg">⏳</span>
        </div>
        <p className="mt-2 text-2xl font-bold text-amber-600">{waiting}</p>
        <div className="mt-1 flex items-center gap-1 text-[11px] text-gray-500 font-medium">
          Est. wait: <span className="font-semibold text-gray-800">~18 mins</span>
        </div>
      </div>

      {/* 5. Completed Today */}
      <div className="rounded-2xl border border-gray-200/90 bg-white p-4 shadow-xs">
        <div className="flex items-center justify-between text-gray-500">
          <span className="text-xs font-semibold">Completed</span>
          <span className="text-lg">✅</span>
        </div>
        <p className="mt-2 text-2xl font-bold text-gray-900">{completed}</p>
        <div className="mt-1 flex items-center gap-1 text-[11px] text-gray-500 font-medium">
          <span className="font-semibold text-emerald-700">{totalQtl} Qtl</span> procured
        </div>
      </div>
    </div>
  );
};
