'use client';

import React from 'react';
import Link from 'next/link';
import { QueueItem } from '../../../types/officerTypes';

interface QueueRowProps {
  item: QueueItem;
  onCall: (item: QueueItem) => void;
  onCheckIn: (item: QueueItem) => void;
  onSkip: (item: QueueItem) => void;
  onRequeue: (item: QueueItem) => void;
  onViewDetails: (item: QueueItem) => void;
}

export const QueueRow: React.FC<QueueRowProps> = ({
  item,
  onCall,
  onCheckIn,
  onSkip,
  onRequeue,
  onViewDetails,
}) => {
  const getStatusBadge = (status: QueueItem['status']) => {
    switch (status) {
      case 'IN_WEIGHMENT':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-800">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600 animate-pulse"></span>
            In Weighment
          </span>
        );
      case 'QUALITY_CHECK':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-purple-800">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-600 animate-pulse"></span>
            Quality Check
          </span>
        );
      case 'CHECKED_IN':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-[#176B3A]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600"></span>
            Checked-In
          </span>
        );
      case 'BOOKED':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-semibold text-gray-600">
            Booked (En Route)
          </span>
        );
      case 'COMPLETED':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700 border border-emerald-200">
            ✅ Completed
          </span>
        );
      case 'SKIPPED':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-bold text-rose-800">
            ⚠️ Skipped (No-Show)
          </span>
        );
      case 'REQUEUED':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800">
            🔄 Requeued
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <tr className="hover:bg-gray-50/90 transition-colors border-b border-gray-100 text-xs">
      {/* Token # */}
      <td className="py-3.5 px-3 whitespace-nowrap">
        <div className="flex items-center gap-2">
          <span className="font-mono font-extrabold text-sm text-gray-900 bg-gray-100 px-2.5 py-1 rounded-lg border border-gray-300">
            {item.tokenNumber}
          </span>
          {item.waitingAhead === 0 && item.status === 'CHECKED_IN' && (
            <span className="rounded bg-[#F2B84B] px-1.5 py-0.5 text-[10px] font-extrabold text-[#17231D]">
              NEXT
            </span>
          )}
        </div>
      </td>

      {/* Farmer & Location */}
      <td className="py-3.5 px-3">
        <button
          type="button"
          onClick={() => onViewDetails(item)}
          className="text-left hover:underline"
        >
          <p className="font-extrabold text-gray-900 text-xs sm:text-sm">{item.farmer.name}</p>
          <p className="text-[11px] text-gray-500 font-medium mt-0.5">
            📍 {item.farmer.village}, {item.farmer.district}
          </p>
          <p className="text-[10px] text-gray-400 font-mono">
            {item.farmer.phone} • Reg: {item.farmer.registrationNumber}
          </p>
        </button>
      </td>

      {/* Produce & Estimated Qty */}
      <td className="py-3.5 px-3">
        <p className="font-bold text-[#176B3A]">{item.produceName}</p>
        <p className="text-[11px] text-gray-600">{item.cropVariety}</p>
        <p className="text-xs font-extrabold text-gray-900 mt-1">
          {item.estimatedQuantityQtl} <span className="font-normal text-gray-500 text-[11px]">Qtl (Est.)</span>
        </p>
      </td>

      {/* Slot Timing & Gate Status */}
      <td className="py-3.5 px-3 whitespace-nowrap">
        <p className="font-semibold text-gray-900">🕒 {item.slotTime}</p>
        <p className="text-[11px] text-gray-500 mt-0.5">
          {item.arrivalTime ? `Entry: ${item.arrivalTime}` : 'Awaiting Gate Entry'}
        </p>
        <p className="text-[10px] text-gray-400 font-mono mt-0.5">
          Gate: {item.gateEntryNumber}
        </p>
      </td>

      {/* Vehicle & Logistics */}
      <td className="py-3.5 px-3 whitespace-nowrap">
        <p className="font-mono text-xs font-semibold text-gray-800">{item.vehicleNumber}</p>
        <p className="text-[11px] text-gray-500">{item.vehicleType}</p>
        <p className="text-[10px] text-emerald-700 font-bold mt-0.5">
          {item.assignedCounter}
        </p>
      </td>

      {/* Status Badge */}
      <td className="py-3.5 px-3 whitespace-nowrap">
        <div>
          {getStatusBadge(item.status)}
          {item.waitingAhead > 0 && item.status === 'CHECKED_IN' && (
            <p className="text-[10px] text-gray-400 mt-1 font-medium">
              {item.waitingAhead} farmer(s) ahead
            </p>
          )}
        </div>
      </td>

      {/* Interactive Actions */}
      <td className="py-3.5 px-3 text-right whitespace-nowrap">
        <div className="flex items-center justify-end gap-1.5">
          {item.status === 'BOOKED' && (
            <button
              type="button"
              onClick={() => onCheckIn(item)}
              className="rounded-lg bg-[#176B3A] px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-[#12582F] active:scale-95 transition-all"
            >
              Verify & Check In
            </button>
          )}

          {item.status === 'CHECKED_IN' && (
            <>
              <button
                type="button"
                onClick={() => onCall(item)}
                className="rounded-lg bg-[#176B3A] px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-[#12582F] active:scale-95 transition-all"
              >
                📢 Call Token
              </button>
              <Link
                href={`/officer/weighment?token=${item.tokenNumber}`}
                className="rounded-lg border border-blue-300 bg-blue-50 px-2.5 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-100"
                title="Direct to weighbridge"
              >
                ⚖️ Weigh
              </Link>
              <button
                type="button"
                onClick={() => onSkip(item)}
                className="rounded-lg border border-gray-300 bg-white px-2 py-1.5 text-xs font-semibold text-gray-600 hover:bg-gray-50"
                title="Skip token if absent"
              >
                Skip
              </button>
            </>
          )}

          {item.status === 'IN_WEIGHMENT' && (
            <Link
              href={`/officer/weighment?token=${item.tokenNumber}`}
              className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-blue-700 active:scale-95"
            >
              Record Weight →
            </Link>
          )}

          {item.status === 'QUALITY_CHECK' && (
            <Link
              href={`/officer/procurement?token=${item.tokenNumber}`}
              className="rounded-lg bg-purple-600 px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-purple-700 active:scale-95"
            >
              Grade & Procure →
            </Link>
          )}

          {item.status === 'SKIPPED' && (
            <button
              type="button"
              onClick={() => onRequeue(item)}
              className="rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-amber-600 active:scale-95"
            >
              🔄 Requeue Farmer
            </button>
          )}

          {item.status === 'COMPLETED' && (
            <Link
              href={`/officer/procurement?token=${item.tokenNumber}`}
              className="rounded-lg bg-emerald-50 border border-emerald-300 px-2.5 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
            >
              View Slip 📄
            </Link>
          )}

          <button
            type="button"
            onClick={() => onViewDetails(item)}
            className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
            title="Full Farmer Profile"
          >
            ℹ️
          </button>
        </div>
      </td>
    </tr>
  );
};
