'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { QueueItem } from '../../../types/officerTypes';

interface CurrentTokenCardProps {
  currentToken: QueueItem;
  onCallNext: () => void;
  onSkipToken: (token: QueueItem) => void;
  onRequeueToken: (token: QueueItem) => void;
}

export const CurrentTokenCard: React.FC<CurrentTokenCardProps> = ({
  currentToken,
  onCallNext,
  onSkipToken,
  onRequeueToken,
}) => {
  const [announcing, setAnnouncing] = useState(false);

  const handleAnnounce = () => {
    setAnnouncing(true);
    setTimeout(() => setAnnouncing(false), 2500);
  };

  return (
    <div className="rounded-2xl border-2 border-[#176B3A] bg-white p-5 shadow-md relative overflow-hidden">
      {/* Top Banner Accent */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#176B3A] text-2xl text-white shadow-xs">
            🎫
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">
                Active Serving Token
              </span>
              <span className="rounded-md bg-[#F2B84B] px-2 py-0.5 text-xs font-bold text-[#17231D]">
                Counter #02
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight mt-0.5">
              {currentToken.tokenNumber}
            </h2>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleAnnounce}
            disabled={announcing}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all shadow-xs ${
              announcing
                ? 'bg-amber-500 text-white animate-pulse'
                : 'bg-emerald-50 text-[#176B3A] border border-emerald-300 hover:bg-emerald-100'
            }`}
          >
            <span>📢</span>
            <span>{announcing ? 'Announcing on PA...' : 'Repeat PA Announcement'}</span>
          </button>

          <button
            type="button"
            onClick={onCallNext}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#176B3A] px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#12582F] active:scale-98 transition-all"
          >
            <span>🔔</span>
            <span>Call Next (#TK-1049)</span>
          </button>

          <button
            type="button"
            onClick={() => onSkipToken(currentToken)}
            className="inline-flex items-center gap-1 rounded-xl border border-rose-300 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 transition-colors"
          >
            <span>Mark No-Show</span>
          </button>
        </div>
      </div>

      {/* Farmer Profile & Crop Specifications in Active Session */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Farmer Details */}
        <div className="rounded-xl bg-gray-50/90 p-3.5 border border-gray-200/70">
          <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">Farmer Information</p>
          <p className="mt-1 text-sm font-extrabold text-gray-900">{currentToken.farmer.name}</p>
          <p className="text-xs text-gray-600 font-medium mt-0.5">
            📍 {currentToken.farmer.village}, {currentToken.farmer.district}
          </p>
          <p className="text-xs text-gray-600 font-mono mt-0.5">
            📞 {currentToken.farmer.phone}
          </p>
          <p className="text-[11px] text-gray-400 mt-1">
            Reg: <span className="font-mono text-gray-700">{currentToken.farmer.registrationNumber}</span>
          </p>
        </div>

        {/* Produce & Estimated Quantity */}
        <div className="rounded-xl bg-gray-50/90 p-3.5 border border-gray-200/70">
          <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">Crop & Variety</p>
          <p className="mt-1 text-sm font-extrabold text-[#176B3A]">{currentToken.produceName}</p>
          <p className="text-xs text-gray-700 font-medium mt-0.5">{currentToken.cropVariety}</p>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-lg font-black text-gray-900">{currentToken.estimatedQuantityQtl}</span>
            <span className="text-xs font-semibold text-gray-500">Quintals (Est.)</span>
          </div>
        </div>

        {/* Gate Entry & Logistics */}
        <div className="rounded-xl bg-gray-50/90 p-3.5 border border-gray-200/70">
          <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">Slot & Transport</p>
          <p className="mt-1 text-xs font-bold text-gray-900">🕒 {currentToken.slotTime}</p>
          <p className="text-xs text-emerald-700 font-semibold mt-0.5">
            Gate Entry: {currentToken.gateEntryNumber}
          </p>
          <p className="text-xs text-gray-700 font-mono mt-1">
            🚛 {currentToken.vehicleNumber} ({currentToken.vehicleType})
          </p>
        </div>

        {/* Next Stage Navigation */}
        <div className="rounded-xl bg-[#FFF3D6] p-3.5 border border-[#F2B84B]/60 flex flex-col justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#176B3A]">Current Processing Stage</p>
            <p className="mt-1 text-xs font-extrabold text-[#17231D]">
              Weighment & Physical Quality Verification
            </p>
          </div>
          <div className="mt-2 flex gap-2">
            <Link
              href="/officer/weighment"
              className="flex-1 rounded-lg bg-[#176B3A] py-1.5 text-center text-xs font-bold text-white shadow-xs hover:bg-[#12582F] transition-colors"
            >
              Weigh Scale →
            </Link>
            <Link
              href="/officer/procurement"
              className="flex-1 rounded-lg bg-[#F2B84B] py-1.5 text-center text-xs font-bold text-[#17231D] shadow-xs hover:bg-amber-400 transition-colors"
            >
              Quality & Pay →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
