'use client';

import React from 'react';
import { ProcurementRecord } from '../../../types/officerTypes';

interface ProcurementSummaryProps {
  records: ProcurementRecord[];
  onViewCertificate: (record: ProcurementRecord) => void;
}

export const ProcurementSummary: React.FC<ProcurementSummaryProps> = ({
  records,
  onViewCertificate,
}) => {
  return (
    <div className="rounded-2xl border border-gray-200/90 bg-white p-5 shadow-xs">
      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-base text-[#176B3A]">
            📋
          </span>
          <div>
            <h3 className="text-sm font-bold text-gray-900">Today's Approved Procurements Log</h3>
            <p className="text-xs text-gray-500">Official certified purchases queued for DBT settlement</p>
          </div>
        </div>

        <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
          {records.length} Completed Batches
        </span>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-gray-200 bg-gray-50/80 text-[11px] font-bold uppercase tracking-wider text-gray-500">
            <tr>
              <th className="py-2.5 px-3">Cert # / Token</th>
              <th className="py-2.5 px-3">Farmer</th>
              <th className="py-2.5 px-3">Produce & Grade</th>
              <th className="py-2.5 px-3">Accepted Qty</th>
              <th className="py-2.5 px-3">Rate</th>
              <th className="py-2.5 px-3">Net Disbursed</th>
              <th className="py-2.5 px-3">DBT Status</th>
              <th className="py-2.5 px-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {records.map((r) => (
              <tr key={r.id} className="hover:bg-gray-50/80 transition-colors">
                <td className="py-3 px-3">
                  <p className="font-mono font-bold text-gray-900">{r.tokenNumber}</p>
                  <p className="text-[10px] font-mono text-gray-400 truncate max-w-[120px]">{r.certificateNumber}</p>
                </td>
                <td className="py-3 px-3">
                  <p className="font-bold text-gray-900">{r.farmer.name}</p>
                  <p className="text-[11px] text-gray-500">{r.farmer.village}</p>
                </td>
                <td className="py-3 px-3">
                  <p className="font-bold text-[#176B3A]">{r.produceName}</p>
                  <span className="inline-block text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200">
                    Grade A (FAQ)
                  </span>
                </td>
                <td className="py-3 px-3 font-mono font-bold text-gray-900">
                  {r.actualAcceptedQuantityQtl} Qtl
                </td>
                <td className="py-3 px-3 font-mono text-gray-700">
                  ₹{r.effectiveRatePerQtl}
                </td>
                <td className="py-3 px-3 font-mono font-black text-emerald-800 text-sm">
                  ₹{r.netPayableAmount.toLocaleString('en-IN')}
                </td>
                <td className="py-3 px-3">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-[#176B3A]">
                    ✓ DBT Initiated
                  </span>
                </td>
                <td className="py-3 px-3 text-right">
                  <button
                    type="button"
                    onClick={() => onViewCertificate(r)}
                    className="inline-flex items-center gap-1 rounded-lg bg-gray-100 hover:bg-gray-200 px-2.5 py-1 text-xs font-bold text-gray-800 transition-colors"
                  >
                    <span>View Cert</span>
                    <span>📄</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
