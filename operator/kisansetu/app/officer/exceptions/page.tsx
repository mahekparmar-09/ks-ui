'use client';

import React, { useState } from 'react';
import { mockExceptionsData } from '../../../data/mockExceptions';
import { OperationalException, ExceptionStatus } from '../../../types/officerTypes';

const EXCEPTION_TYPES = [
  'Farmer No-Show',
  'Farmer Arrived Late',
  'Document Issue',
  'Produce Rejected',
  'Weighing Machine Unavailable',
  'Counter Unavailable',
  'Network / Technical Issue',
  'Other Operational Issue',
];

const statusColor = (status: ExceptionStatus) =>
  status === 'Pending' ? 'bg-amber-50 text-amber-700 border-amber-200'
  : status === 'In Progress' ? 'bg-blue-50 text-blue-700 border-blue-200'
  : 'bg-emerald-50 text-emerald-700 border-emerald-200';

export default function ExceptionsPage() {
  const [exceptions, setExceptions] = useState<OperationalException[]>(mockExceptionsData);
  const [showRaiseModal, setShowRaiseModal] = useState(false);
  const [resolveTarget, setResolveTarget] = useState<OperationalException | null>(null);
  const [resolution, setResolution] = useState('');
  const [resolutionRemarks, setResolutionRemarks] = useState('');
  const [newExc, setNewExc] = useState({ tokenNumber: '', farmerName: '', exceptionType: '', description: '' });

  const pending = exceptions.filter(e => e.status === 'Pending').length;
  const inProgress = exceptions.filter(e => e.status === 'In Progress').length;
  const resolved = exceptions.filter(e => e.status === 'Resolved').length;

  const handleResolve = (id: string) => {
    setExceptions(prev => prev.map(e => e.id === id ? { ...e, status: 'Resolved' as ExceptionStatus, resolution, resolutionRemarks } : e));
    setResolution('');
    setResolutionRemarks('');
    setResolveTarget(null);
  };

  const handleRaise = () => {
    const raised: OperationalException = {
      id: `EXC-${Date.now()}`,
      ...newExc,
      status: 'Pending',
      reportedTime: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      assignedOfficer: 'Ramesh Patil',
    };
    setExceptions(prev => [raised, ...prev]);
    setNewExc({ tokenNumber: '', farmerName: '', exceptionType: '', description: '' });
    setShowRaiseModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-[#176B3A]">Exceptions</h1>
          <p className="mt-1 text-sm text-gray-500">Track and resolve operational issues at the centre.</p>
        </div>
        <button
          onClick={() => setShowRaiseModal(true)}
          className="rounded-2xl bg-[#176B3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#145E33] transition-colors"
        >
          + Raise Exception
        </button>
      </div>

      {/* Status Summary */}
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-[20px] border border-amber-100 bg-amber-50 p-5">
          <p className="text-xs text-amber-700 font-semibold mb-1">Pending</p>
          <p className="text-3xl font-bold text-amber-800">{pending}</p>
        </div>
        <div className="rounded-[20px] border border-blue-100 bg-blue-50 p-5">
          <p className="text-xs text-blue-700 font-semibold mb-1">In Progress</p>
          <p className="text-3xl font-bold text-blue-800">{inProgress}</p>
        </div>
        <div className="rounded-[20px] border border-emerald-100 bg-emerald-50 p-5">
          <p className="text-xs text-emerald-700 font-semibold mb-1">Resolved</p>
          <p className="text-3xl font-bold text-emerald-800">{resolved}</p>
        </div>
      </div>

      {/* Exceptions Table */}
      <div className="rounded-[20px] border border-gray-100 bg-white shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-50">
          <h2 className="font-bold text-gray-900">Exception Log</h2>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50/60">
                {['Token', 'Farmer', 'Exception', 'Description', 'Status', 'Time', 'Action'].map(h => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {exceptions.map((exc) => (
                <tr key={exc.id} className="hover:bg-gray-50/40 transition-colors">
                  <td className="px-5 py-3.5 font-bold text-[#176B3A]">{exc.tokenNumber || '—'}</td>
                  <td className="px-5 py-3.5 font-medium text-gray-900">{exc.farmerName || '—'}</td>
                  <td className="px-5 py-3.5 text-gray-700">{exc.exceptionType}</td>
                  <td className="px-5 py-3.5 text-gray-600 max-w-[180px] truncate">{exc.description}</td>
                  <td className="px-5 py-3.5">
                    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${statusColor(exc.status)}`}>
                      {exc.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-gray-500 whitespace-nowrap">{exc.reportedTime}</td>
                  <td className="px-5 py-3.5">
                    {exc.status !== 'Resolved' ? (
                      <button
                        onClick={() => setResolveTarget(exc)}
                        className="rounded-xl bg-[#176B3A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#145E33] transition-colors"
                      >
                        Resolve
                      </button>
                    ) : (
                      <span className="text-xs text-gray-400">Resolved</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden divide-y divide-gray-50">
          {exceptions.map((exc) => (
            <div key={exc.id} className="p-4 space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-bold text-[#176B3A]">{exc.tokenNumber || '—'}</span>
                <span className={`inline-flex rounded-full border px-2 py-0.5 text-xs font-semibold ${statusColor(exc.status)}`}>{exc.status}</span>
              </div>
              <p className="font-semibold text-gray-900">{exc.farmerName || '—'}</p>
              <p className="text-sm text-gray-600">{exc.exceptionType}: {exc.description}</p>
              <p className="text-xs text-gray-400">{exc.reportedTime}</p>
              {exc.status !== 'Resolved' && (
                <button onClick={() => setResolveTarget(exc)} className="rounded-xl bg-[#176B3A] px-3 py-1.5 text-xs font-semibold text-white">Resolve</button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Raise Exception Modal */}
      {showRaiseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Raise New Exception</h3>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-gray-500 block mb-1">Token</label>
                  <input value={newExc.tokenNumber} onChange={e => setNewExc({...newExc, tokenNumber: e.target.value})} className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus:border-[#176B3A] focus:outline-none" placeholder="K-024" />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500 block mb-1">Farmer</label>
                  <input value={newExc.farmerName} onChange={e => setNewExc({...newExc, farmerName: e.target.value})} className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus:border-[#176B3A] focus:outline-none" placeholder="Farmer name" />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 block mb-1">Exception Type</label>
                <select value={newExc.exceptionType} onChange={e => setNewExc({...newExc, exceptionType: e.target.value})} className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus:border-[#176B3A] focus:outline-none">
                  <option value="">Select type...</option>
                  {EXCEPTION_TYPES.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 block mb-1">Description</label>
                <textarea value={newExc.description} onChange={e => setNewExc({...newExc, description: e.target.value})} rows={3} className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus:border-[#176B3A] focus:outline-none resize-none" placeholder="Describe the issue..." />
              </div>
            </div>
            <div className="mt-5 flex gap-3">
              <button onClick={() => setShowRaiseModal(false)} className="flex-1 rounded-2xl border border-gray-200 py-2.5 text-sm font-semibold text-gray-700">Cancel</button>
              <button onClick={() => newExc.exceptionType && handleRaise()} className={`flex-1 rounded-2xl py-2.5 text-sm font-semibold text-white ${newExc.exceptionType ? 'bg-[#176B3A] hover:bg-[#145E33]' : 'bg-gray-300 cursor-not-allowed'}`}>Raise Exception</button>
            </div>
          </div>
        </div>
      )}

      {/* Resolve Exception Modal */}
      {resolveTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Resolve Exception</h3>
            <p className="text-sm text-gray-500 mb-4">Exception: <strong>{resolveTarget.exceptionType}</strong></p>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-gray-500 block mb-1">Resolution</label>
                <input value={resolution} onChange={e => setResolution(e.target.value)} className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus:border-[#176B3A] focus:outline-none" placeholder="e.g. Document verified manually" />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 block mb-1">Reason / Notes</label>
                <textarea value={resolutionRemarks} onChange={e => setResolutionRemarks(e.target.value)} rows={3} className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus:border-[#176B3A] focus:outline-none resize-none" placeholder="Additional notes..." />
              </div>
            </div>
            <div className="mt-5 flex gap-3">
              <button onClick={() => setResolveTarget(null)} className="flex-1 rounded-2xl border border-gray-200 py-2.5 text-sm font-semibold text-gray-700">Cancel</button>
              <button onClick={() => resolution && handleResolve(resolveTarget.id)} className={`flex-1 rounded-2xl py-2.5 text-sm font-semibold text-white ${resolution ? 'bg-[#176B3A] hover:bg-[#145E33]' : 'bg-gray-300 cursor-not-allowed'}`}>Mark Resolved</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
