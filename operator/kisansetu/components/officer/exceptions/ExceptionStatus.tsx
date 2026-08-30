'use client';

import React from 'react';
import { OperationalException } from '../../../types/officerTypes';

interface ExceptionStatusProps {
  exceptions: OperationalException[];
  onRaiseNew: () => void;
}

export const ExceptionStatus: React.FC<ExceptionStatusProps> = ({ exceptions, onRaiseNew }) => {
  const total = exceptions.length;
  const pending = exceptions.filter((e) => e.status === 'PENDING').length;
  const inProgress = exceptions.filter((e) => e.status === 'IN_PROGRESS').length;
  const resolved = exceptions.filter((e) => e.status === 'RESOLVED').length;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {/* 1. Raise Exception Trigger Card */}
      <div className="rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50/50 p-4 flex flex-col justify-between shadow-xs">
        <div>
          <span className="text-xs font-black uppercase text-amber-800 tracking-wider">
            Operational Desk
          </span>
          <p className="text-xs text-gray-600 mt-1 font-medium">Log unusual mandi incident or farmer dispute</p>
        </div>
        <button
          type="button"
          onClick={onRaiseNew}
          className="mt-3 flex items-center justify-center gap-1.5 rounded-xl bg-amber-600 px-3 py-2 text-xs font-bold text-white shadow-xs hover:bg-amber-700 active:scale-95 transition-all"
        >
          <span>➕</span>
          <span>Raise New Exception</span>
        </button>
      </div>

      {/* 2. Total Exceptions */}
      <div className="rounded-2xl border border-gray-200/90 bg-white p-4 shadow-xs">
        <div className="flex items-center justify-between text-gray-500">
          <span className="text-xs font-semibold">Total Logged</span>
          <span className="text-lg">⚠️</span>
        </div>
        <p className="mt-2 text-2xl font-black text-gray-900">{total}</p>
        <p className="text-[11px] text-gray-500 mt-0.5">Reported today</p>
      </div>

      {/* 3. Pending Review */}
      <div className="rounded-2xl border border-rose-200 bg-rose-50/40 p-4 shadow-xs">
        <div className="flex items-center justify-between text-rose-600">
          <span className="text-xs font-bold">Pending Review</span>
          <span className="text-lg">🚨</span>
        </div>
        <p className="mt-2 text-2xl font-black text-rose-700">{pending}</p>
        <p className="text-[11px] text-rose-600 mt-0.5 font-medium">Awaiting action</p>
      </div>

      {/* 4. In Progress */}
      <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-4 shadow-xs">
        <div className="flex items-center justify-between text-amber-600">
          <span className="text-xs font-bold">In Progress</span>
          <span className="text-lg">🔄</span>
        </div>
        <p className="mt-2 text-2xl font-black text-amber-700">{inProgress}</p>
        <p className="text-[11px] text-amber-600 mt-0.5 font-medium">Under investigation</p>
      </div>

      {/* 5. Resolved */}
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-4 shadow-xs">
        <div className="flex items-center justify-between text-emerald-600">
          <span className="text-xs font-bold">Resolved</span>
          <span className="text-lg">✅</span>
        </div>
        <p className="mt-2 text-2xl font-black text-[#176B3A]">{resolved}</p>
        <p className="text-[11px] text-emerald-600 mt-0.5 font-medium">Audited & closed</p>
      </div>
    </div>
  );
};
