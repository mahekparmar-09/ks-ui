'use client';

import React from 'react';
import { QueueItem } from '../../../types/officerTypes';

interface FarmerProcurementCardProps {
  tokenItem: QueueItem;
}

export const FarmerProcurementCard: React.FC<FarmerProcurementCardProps> = ({ tokenItem }) => {
  return (
    <div className="rounded-2xl border border-gray-200/90 bg-white p-5 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-3.5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-xl text-[#176B3A]">
            👤
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-black bg-[#F2B84B] text-[#17231D] px-2 py-0.5 rounded-md">
                {tokenItem.tokenNumber}
              </span>
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                Gate Entry: {tokenItem.gateEntryNumber}
              </span>
            </div>
            <h2 className="text-lg font-black text-gray-900 mt-1">
              {tokenItem.farmer.name}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-gray-500">Mandi Reg ID:</span>
          <span className="font-mono text-xs font-bold text-gray-900 bg-gray-100 px-2.5 py-1 rounded-lg border border-gray-200">
            {tokenItem.farmer.registrationNumber}
          </span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {/* Address */}
        <div className="rounded-xl bg-gray-50 p-3 border border-gray-200/60">
          <p className="text-[10px] font-bold uppercase text-gray-400">Village & District</p>
          <p className="text-xs font-extrabold text-gray-900 mt-0.5">
            {tokenItem.farmer.village}, {tokenItem.farmer.district}
          </p>
          <p className="text-[11px] text-gray-500 font-mono mt-0.5">
            {tokenItem.farmer.phone}
          </p>
        </div>

        {/* Land Holding */}
        <div className="rounded-xl bg-gray-50 p-3 border border-gray-200/60">
          <p className="text-[10px] font-bold uppercase text-gray-400">Verified Land Area</p>
          <p className="text-xs font-extrabold text-gray-900 mt-0.5">
            {tokenItem.farmer.landAreaAcres} Acres
          </p>
          <p className="text-[11px] text-emerald-700 font-medium mt-0.5">
            ✓ MFMB Portal Synced
          </p>
        </div>

        {/* DBT Bank Account */}
        <div className="rounded-xl bg-gray-50 p-3 border border-gray-200/60">
          <p className="text-[10px] font-bold uppercase text-gray-400">Direct Benefit Transfer (DBT)</p>
          <p className="text-xs font-extrabold text-emerald-800 font-mono mt-0.5">
            {tokenItem.farmer.bankAccountMasked}
          </p>
          <p className="text-[10px] text-gray-500 font-mono">
            IFSC: {tokenItem.farmer.ifscCode}
          </p>
        </div>

        {/* Vehicle / Logistics */}
        <div className="rounded-xl bg-gray-50 p-3 border border-gray-200/60">
          <p className="text-[10px] font-bold uppercase text-gray-400">Unloading Vehicle</p>
          <p className="text-xs font-extrabold text-gray-900 font-mono mt-0.5">
            {tokenItem.vehicleNumber}
          </p>
          <p className="text-[11px] text-gray-500 mt-0.5">
            {tokenItem.vehicleType}
          </p>
        </div>
      </div>
    </div>
  );
};
