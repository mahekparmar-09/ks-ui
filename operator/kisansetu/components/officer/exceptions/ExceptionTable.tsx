'use client';

import React, { useState } from 'react';
import { OperationalException, ExceptionSeverity, ExceptionStatus } from '../../../types/officerTypes';

interface ExceptionTableProps {
  exceptions: OperationalException[];
  onOpenResolveModal: (exception: OperationalException) => void;
}

export const ExceptionTable: React.FC<ExceptionTableProps> = ({
  exceptions,
  onOpenResolveModal,
}) => {
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filtered = exceptions.filter((exc) => {
    if (statusFilter !== 'ALL' && exc.status !== statusFilter) return false;
    if (categoryFilter !== 'ALL' && exc.category !== categoryFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchCode = exc.issueCode.toLowerCase().includes(q);
      const matchDesc = exc.description.toLowerCase().includes(q);
      const matchFarmer = exc.farmerName?.toLowerCase().includes(q) || false;
      const matchToken = exc.tokenNumber?.toLowerCase().includes(q) || false;
      return matchCode || matchDesc || matchFarmer || matchToken;
    }
    return true;
  });

  const getSeverityBadge = (sev: ExceptionSeverity) => {
    switch (sev) {
      case 'CRITICAL':
        return <span className="rounded-full bg-rose-600 px-2 py-0.5 text-[10px] font-black text-white">CRITICAL</span>;
      case 'HIGH':
        return <span className="rounded-full bg-orange-500 px-2 py-0.5 text-[10px] font-bold text-white">HIGH</span>;
      case 'MEDIUM':
        return <span className="rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-bold text-white">MEDIUM</span>;
      case 'LOW':
        return <span className="rounded-full bg-blue-500 px-2 py-0.5 text-[10px] font-bold text-white">LOW</span>;
      default:
        return null;
    }
  };

  const getStatusBadge = (st: ExceptionStatus) => {
    switch (st) {
      case 'PENDING':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-bold text-rose-800">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-600 animate-pulse"></span>
            Pending
          </span>
        );
      case 'IN_PROGRESS':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-600"></span>
            In Progress
          </span>
        );
      case 'RESOLVED':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-[#176B3A]">
            ✓ Resolved
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="rounded-2xl border border-gray-200/90 bg-white p-5 shadow-xs">
      {/* Top Filter and Search Bar */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between border-b border-gray-100 pb-4">
        <div>
          <h3 className="text-base font-black text-gray-900">Mandi Exceptions & Incident Registry</h3>
          <p className="text-xs text-gray-500">Traceable logs of dispute resolutions, no-shows, and equipment delays</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[220px]">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search issue code, token, farmer..."
              className="w-full rounded-xl border border-gray-300 bg-gray-50 py-2 pl-9 pr-3 text-xs text-gray-900 focus:border-amber-600 focus:bg-white focus:outline-none"
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">🔍</span>
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-xl border border-gray-300 bg-gray-50 py-2 px-3 text-xs font-bold text-gray-700 focus:border-amber-600 focus:outline-none"
          >
            <option value="ALL">All Exception Categories</option>
            <option value="NO_SHOW">Farmer No-Show</option>
            <option value="LATE_ARRIVAL">Late Arrival</option>
            <option value="DOCUMENT_MISMATCH">Document Mismatch</option>
            <option value="QUALITY_REJECTED">Quality / Moisture Rejection</option>
            <option value="SCALE_MALFUNCTION">Scale Malfunction</option>
          </select>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        {['ALL', 'PENDING', 'IN_PROGRESS', 'RESOLVED'].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setStatusFilter(tab)}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
              statusFilter === tab
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {tab.replace(/_/g, ' ')}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-gray-200 bg-gray-50/80 text-[11px] font-bold uppercase tracking-wider text-gray-500">
            <tr>
              <th className="py-3 px-3">Issue ID</th>
              <th className="py-3 px-3">Category & Severity</th>
              <th className="py-3 px-3">Associated Farmer / Token</th>
              <th className="py-3 px-3">Incident Description</th>
              <th className="py-3 px-3">Reported Time</th>
              <th className="py-3 px-3">Status</th>
              <th className="py-3 px-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((exc) => (
              <tr key={exc.id} className="hover:bg-gray-50/80 transition-colors">
                <td className="py-3 px-3 font-mono font-bold text-gray-900">
                  {exc.issueCode}
                </td>
                <td className="py-3 px-3">
                  <p className="font-bold text-gray-900">{exc.categoryLabel}</p>
                  <div className="mt-1">{getSeverityBadge(exc.severity)}</div>
                </td>
                <td className="py-3 px-3">
                  {exc.farmerName ? (
                    <div>
                      <p className="font-bold text-gray-900">{exc.farmerName}</p>
                      <p className="font-mono text-[11px] text-emerald-800 font-bold">{exc.tokenNumber}</p>
                    </div>
                  ) : (
                    <span className="text-gray-400 italic">Mandi Operational / Equipment</span>
                  )}
                </td>
                <td className="py-3 px-3 max-w-xs">
                  <p className="text-gray-700 line-clamp-2 leading-relaxed">{exc.description}</p>
                  {exc.resolutionRemarks && (
                    <div className="mt-1 rounded-md bg-emerald-50 p-1.5 border border-emerald-200 text-[10px] text-emerald-800">
                      <strong>Resolution:</strong> {exc.resolutionRemarks}
                    </div>
                  )}
                </td>
                <td className="py-3 px-3 text-gray-500 whitespace-nowrap">
                  {exc.reportedAt}
                </td>
                <td className="py-3 px-3 whitespace-nowrap">
                  {getStatusBadge(exc.status)}
                </td>
                <td className="py-3 px-3 text-right whitespace-nowrap">
                  {exc.status !== 'RESOLVED' ? (
                    <button
                      type="button"
                      onClick={() => onOpenResolveModal(exc)}
                      className="rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-emerald-800"
                    >
                      Resolve Issue →
                    </button>
                  ) : (
                    <span className="text-[11px] font-bold text-emerald-700">✓ Audited</span>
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
