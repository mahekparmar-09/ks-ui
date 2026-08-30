'use client';

import React from 'react';
import Link from 'next/link';
import { QueueItem } from '../../../types/officerTypes';

interface QueuePreviewProps {
  queueItems: QueueItem[];
}

export const QueuePreview: React.FC<QueuePreviewProps> = ({ queueItems }) => {
  // Show first 5 priority items
  const displayItems = queueItems.slice(0, 5);

  const getStatusBadge = (status: QueueItem['status']) => {
    switch (status) {
      case 'IN_WEIGHMENT':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-800">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600 animate-pulse"></span>
            In Weighment
          </span>
        );
      case 'QUALITY_CHECK':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-semibold text-purple-800">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-600 animate-pulse"></span>
            Quality Inspection
          </span>
        );
      case 'CHECKED_IN':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-[#176B3A]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600"></span>
            Checked-In
          </span>
        );
      case 'BOOKED':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-semibold text-gray-700">
            Booked
          </span>
        );
      case 'COMPLETED':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
            ✅ Completed
          </span>
        );
      case 'SKIPPED':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
            Skipped
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="rounded-2xl border border-gray-200/90 bg-white p-5 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF3D6] text-lg text-[#176B3A]">
            🎫
          </span>
          <div>
            <h3 className="text-sm font-bold text-gray-900">Live Yard Queue Snapshot</h3>
            <p className="text-xs text-gray-500">Upcoming farmers in order of priority</p>
          </div>
        </div>

        <Link
          href="/officer/queue"
          className="inline-flex items-center gap-1 text-xs font-bold text-[#176B3A] hover:underline"
        >
          <span>View Full Queue (34 Farmers)</span>
          <span>→</span>
        </Link>
      </div>

      {/* Desktop / Tablet Table View */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-gray-100 bg-gray-50/70 text-[11px] font-bold uppercase tracking-wider text-gray-500">
            <tr>
              <th className="py-2.5 px-3">Token #</th>
              <th className="py-2.5 px-3">Farmer & Village</th>
              <th className="py-2.5 px-3">Produce & Qty</th>
              <th className="py-2.5 px-3">Slot / Arrival</th>
              <th className="py-2.5 px-3">Vehicle</th>
              <th className="py-2.5 px-3">Status</th>
              <th className="py-2.5 px-3 text-right">Quick Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {displayItems.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50/80 transition-colors">
                <td className="py-3 px-3">
                  <span className="font-mono font-extrabold text-gray-900 bg-gray-100 px-2 py-0.5 rounded-md border border-gray-200">
                    {item.tokenNumber}
                  </span>
                </td>
                <td className="py-3 px-3">
                  <p className="font-bold text-gray-900">{item.farmer.name}</p>
                  <p className="text-[11px] text-gray-500">{item.farmer.village}, {item.farmer.district}</p>
                </td>
                <td className="py-3 px-3">
                  <p className="font-semibold text-gray-900">{item.produceName}</p>
                  <p className="text-[11px] text-gray-500">{item.estimatedQuantityQtl} Qtl (Est.)</p>
                </td>
                <td className="py-3 px-3">
                  <p className="font-medium text-gray-900">{item.slotTime}</p>
                  <p className="text-[11px] text-gray-500">
                    {item.arrivalTime ? `Arrived: ${item.arrivalTime}` : 'Not checked-in'}
                  </p>
                </td>
                <td className="py-3 px-3">
                  <span className="font-mono text-[11px] text-gray-700">{item.vehicleNumber}</span>
                </td>
                <td className="py-3 px-3">{getStatusBadge(item.status)}</td>
                <td className="py-3 px-3 text-right">
                  {item.status === 'CHECKED_IN' && (
                    <Link
                      href="/officer/weighment"
                      className="inline-flex items-center gap-1 rounded-lg bg-[#176B3A] px-2.5 py-1 text-[11px] font-bold text-white shadow-xs hover:bg-[#12582F]"
                    >
                      <span>Direct to Scale</span>
                    </Link>
                  )}
                  {item.status === 'IN_WEIGHMENT' && (
                    <Link
                      href="/officer/weighment"
                      className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-2.5 py-1 text-[11px] font-bold text-white shadow-xs hover:bg-blue-700"
                    >
                      <span>Record Weight</span>
                    </Link>
                  )}
                  {item.status === 'QUALITY_CHECK' && (
                    <Link
                      href="/officer/procurement"
                      className="inline-flex items-center gap-1 rounded-lg bg-purple-600 px-2.5 py-1 text-[11px] font-bold text-white shadow-xs hover:bg-purple-700"
                    >
                      <span>Assess Quality</span>
                    </Link>
                  )}
                  {item.status === 'BOOKED' && (
                    <Link
                      href="/officer/queue"
                      className="inline-flex items-center gap-1 rounded-lg border border-gray-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-gray-700 hover:bg-gray-50"
                    >
                      <span>Check In</span>
                    </Link>
                  )}
                  {item.status === 'COMPLETED' && (
                    <Link
                      href="/officer/procurement"
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 hover:underline"
                    >
                      <span>Certificate</span>
                    </Link>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
