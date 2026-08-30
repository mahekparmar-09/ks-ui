'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface QuickActionsProps {
  onCheckInFarmer?: () => void;
  onCallNextToken?: () => void;
}

export const QuickActions: React.FC<QuickActionsProps> = ({
  onCheckInFarmer,
  onCallNextToken,
}) => {
  const [announcementMsg, setAnnouncementMsg] = useState<string | null>(null);

  const handleCallToken = () => {
    if (onCallNextToken) {
      onCallNextToken();
    } else {
      setAnnouncementMsg('📢 PA System: "Token #TK-1049, Farmer Ramesh Chander, please report to Counter 2"');
      setTimeout(() => setAnnouncementMsg(null), 4000);
    }
  };

  return (
    <div className="rounded-2xl border border-gray-200/90 bg-white p-5 shadow-xs">
      <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-base text-[#176B3A]">
          ⚡
        </span>
        <h3 className="text-sm font-bold text-gray-900">Procurement Officer Fast Actions</h3>
      </div>

      {announcementMsg && (
        <div className="mt-3 rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs font-semibold text-[#176B3A] animate-in fade-in">
          {announcementMsg}
        </div>
      )}

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {/* Action 1: Call Next Token */}
        <button
          type="button"
          onClick={handleCallToken}
          className="flex flex-col items-center justify-center rounded-xl border border-emerald-600/30 bg-[#176B3A] p-3.5 text-center text-white shadow-xs hover:bg-[#12582F] active:scale-98 transition-all group"
        >
          <span className="text-2xl transition-transform group-hover:scale-110">📢</span>
          <span className="mt-2 text-xs font-bold">Call Next Token</span>
          <span className="text-[10px] text-emerald-200">#TK-1049</span>
        </button>

        {/* Action 2: Check-in Farmer */}
        <Link
          href="/officer/queue"
          className="flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-gray-50/80 p-3.5 text-center text-gray-800 hover:bg-gray-100 hover:border-gray-300 active:scale-98 transition-all group"
        >
          <span className="text-2xl transition-transform group-hover:scale-110">🎫</span>
          <span className="mt-2 text-xs font-bold text-gray-900">Check In Farmer</span>
          <span className="text-[10px] text-gray-500">Scan / Verify</span>
        </Link>

        {/* Action 3: New Weighment */}
        <Link
          href="/officer/weighment"
          className="flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-gray-50/80 p-3.5 text-center text-gray-800 hover:bg-gray-100 hover:border-gray-300 active:scale-98 transition-all group"
        >
          <span className="text-2xl transition-transform group-hover:scale-110">⚖️</span>
          <span className="mt-2 text-xs font-bold text-gray-900">Record Weighment</span>
          <span className="text-[10px] text-gray-500">Gross & Tare Net</span>
        </Link>

        {/* Action 4: Report Exception */}
        <Link
          href="/officer/exceptions"
          className="flex flex-col items-center justify-center rounded-xl border border-amber-200 bg-amber-50/60 p-3.5 text-center text-amber-900 hover:bg-amber-100/70 hover:border-amber-300 active:scale-98 transition-all group"
        >
          <span className="text-2xl transition-transform group-hover:scale-110">⚠️</span>
          <span className="mt-2 text-xs font-bold text-amber-900">Report Exception</span>
          <span className="text-[10px] text-amber-700">No-show / Mismatch</span>
        </Link>

        {/* Action 5: Day End Summary */}
        <Link
          href="/officer/procurement"
          className="flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-gray-50/80 p-3.5 text-center text-gray-800 hover:bg-gray-100 hover:border-gray-300 active:scale-98 transition-all group"
        >
          <span className="text-2xl transition-transform group-hover:scale-110">📊</span>
          <span className="mt-2 text-xs font-bold text-gray-900">Procurement Certs</span>
          <span className="text-[10px] text-gray-500">DBT Disbursal</span>
        </Link>
      </div>
    </div>
  );
};
