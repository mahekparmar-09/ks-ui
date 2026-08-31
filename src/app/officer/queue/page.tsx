'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { mockQueueData } from '../../../data/mockOfficerQueue';
import { QueueItem, TokenStatus } from '../../../types/officerTypes';
import { useLanguage } from '@/i18n/LanguageContext';

const statusColor = (status: TokenStatus) => {
  switch (status) {
    case 'SERVING': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'CHECKED_IN': return 'bg-blue-50 text-blue-700 border-blue-200';
    case 'COMPLETED': return 'bg-gray-100 text-gray-600 border-gray-200';
    case 'SKIPPED': return 'bg-rose-50 text-rose-700 border-rose-200';
    default: return 'bg-amber-50 text-amber-700 border-amber-200';
  }
};

interface ModalState {
  type: 'checkin' | 'skip' | 'requeue' | 'details' | null;
  item: QueueItem | null;
}

export default function QueuePage() {
  const { language } = useLanguage();
  const isHi = language === 'hi';
  const isMr = language === 'mr';

  const STATUS_TABS = [
    { key: 'All', label: isMr ? 'सर्व' : isHi ? 'सभी' : 'All' },
    { key: 'Waiting', label: isMr ? 'प्रतीक्षेत' : isHi ? 'प्रतीक्षारत' : 'Waiting' },
    { key: 'Checked In', label: isMr ? 'हजर' : isHi ? 'चेक-इन' : 'Checked In' },
    { key: 'Serving', label: isMr ? 'सुरू' : isHi ? 'सेवारत' : 'Serving' },
    { key: 'Completed', label: isMr ? 'पूर्ण' : isHi ? 'पूर्ण' : 'Completed' },
    { key: 'Skipped', label: isMr ? 'सोडलेले' : isHi ? 'छोड़ा गया' : 'Skipped' },
  ];

  const [queueItems, setQueueItems] = useState<QueueItem[]>(mockQueueData);
  const [activeTab, setActiveTab] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState<ModalState>({ type: null, item: null });
  const [skipReason, setSkipReason] = useState('');
  const [requeueReason, setRequeueReason] = useState('');

  const serving = queueItems.find(q => q.status === 'SERVING');

  const filtered = queueItems.filter(q => {
    const matchSearch =
      q.tokenNumber.toLowerCase().includes(search.toLowerCase()) ||
      q.farmer.name.toLowerCase().includes(search.toLowerCase()) ||
      q.produceName.toLowerCase().includes(search.toLowerCase());
    const matchTab =
      activeTab === 'All' ? true
      : activeTab === 'Waiting' ? q.status === 'BOOKED'
      : activeTab === 'Checked In' ? q.status === 'CHECKED_IN'
      : activeTab === 'Serving' ? q.status === 'SERVING'
      : activeTab === 'Completed' ? q.status === 'COMPLETED'
      : activeTab === 'Skipped' ? q.status === 'SKIPPED'
      : true;
    return matchSearch && matchTab;
  });

  const handleCheckIn = (id: string) => {
    setQueueItems(prev => prev.map(q => q.id === id ? { ...q, status: 'CHECKED_IN' as TokenStatus, statusLabel: 'Checked In', arrivalTime: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) } : q));
    setModal({ type: null, item: null });
  };

  const handleSkip = (id: string) => {
    setQueueItems(prev => prev.map(q => q.id === id ? { ...q, status: 'SKIPPED' as TokenStatus, statusLabel: 'Skipped', skipReason } : q));
    setSkipReason('');
    setModal({ type: null, item: null });
  };

  const handleRequeue = (id: string) => {
    setQueueItems(prev => prev.map(q => q.id === id ? { ...q, status: 'BOOKED' as TokenStatus, statusLabel: 'Waiting' } : q));
    setRequeueReason('');
    setModal({ type: null, item: null });
  };

  const counts = {
    booked: queueItems.filter(q => q.status === 'BOOKED').length,
    checkedIn: queueItems.filter(q => q.status === 'CHECKED_IN').length,
    waiting: queueItems.filter(q => q.status === 'BOOKED').length,
    serving: serving?.tokenNumber || '—',
    completed: queueItems.filter(q => q.status === 'COMPLETED').length,
  };

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold text-[#176B3A]">
          {isMr ? 'आजची थेट रांग' : isHi ? 'आज की कतार' : "Today's Queue"}
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          {isMr
            ? 'शेतकरी चेक-इन, टोकन्स आणि काउंटर कामकाजाचे व्यवस्थापन करा.'
            : isHi
            ? 'किसान चेक-इन, टोकन और काउंटर संचालन प्रबंधित करें।'
            : 'Manage farmer check-ins, tokens and counter operations.'}
        </p>
      </div>

      {/* Summary bar */}
      <div className="flex flex-wrap gap-4">
        {[
          { label: isMr ? 'एकूण बुकिंग' : isHi ? 'बुक' : 'Booked', value: 48 },
          { label: isMr ? 'उपस्थित' : isHi ? 'चेक-इन' : 'Checked In', value: counts.checkedIn },
          { label: isMr ? 'प्रतीक्षेत' : isHi ? 'प्रतीक्षारत' : 'Waiting', value: counts.waiting },
          { label: isMr ? 'सुरू' : isHi ? 'सेवारत' : 'Serving', value: counts.serving },
          { label: isMr ? 'पूर्ण' : isHi ? 'पूर्ण' : 'Completed', value: counts.completed },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-gray-100 bg-white px-5 py-3 shadow-xs">
            <p className="text-xs text-gray-500 font-medium">{s.label}</p>
            <p className="text-xl font-bold text-[#176B3A]">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Currently Serving Card */}
      {serving && (
        <div className="rounded-[20px] border border-gray-100 bg-white p-6 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
            {isMr ? 'सध्या सेवा सुरू असलेले टोकन' : isHi ? 'वर्तमान में सेवारत' : 'Currently Serving'}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="rounded-2xl border-2 border-dashed border-[#F2B84B] bg-[#FFF9EC] px-6 py-4 text-center min-w-[100px]">
                <p className="text-3xl font-black text-[#176B3A]">{serving.tokenNumber}</p>
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">{serving.farmer.name}</p>
                <p className="text-sm text-gray-500">{serving.produceName} • {serving.estimatedQuantityKg} kg</p>
                <p className="text-sm text-gray-500">{serving.assignedCounter}</p>
                <div className="mt-1.5 flex items-center gap-3 text-xs text-gray-400">
                  <span>Farmers Ahead: 0</span>
                  <span>•</span>
                  <span>Est. Backlog: ~38 min</span>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button className="rounded-2xl bg-[#176B3A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#145E33] transition-colors">
                Finish
              </button>
              <button
                onClick={() => setModal({ type: 'skip', item: serving })}
                className="rounded-2xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Skip
              </button>
              <button
                onClick={() => setModal({ type: 'requeue', item: serving })}
                className="rounded-2xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Requeue
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Controls: Search + Tabs */}
      <div className="rounded-[20px] border border-gray-100 bg-white shadow-xs overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 px-5 pt-5 pb-3 border-b border-gray-50">
          <div className="relative flex-1 max-w-xs">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={isMr ? "शेतकरी किंवा टोकन शोधा..." : isHi ? "किसान या टोकन खोजें..." : "Search farmer or token..."}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2 pl-9 pr-4 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#176B3A] focus:outline-none focus:bg-white"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {STATUS_TABS.map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${activeTab === tab.key ? 'bg-[#176B3A] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Table — desktop */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50/60">
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  {isMr ? 'टोकन' : isHi ? 'टोकन' : 'Token'}
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  {isMr ? 'शेतकरी' : isHi ? 'किसान' : 'Farmer'}
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  {isMr ? 'शेतमाल' : isHi ? 'उपज' : 'Produce'}
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  {isMr ? 'अंदाजे वजन' : isHi ? 'अनुमानित मात्रा' : 'Est. Qty'}
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  {isMr ? 'वेळ' : isHi ? 'समय' : 'Appt.'}
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  {isMr ? 'स्थिती' : isHi ? 'स्थिति' : 'Status'}
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  {isMr ? 'पुढे शेतकरी' : isHi ? 'आगे किसान' : 'Ahead'}
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  {isMr ? 'कृती' : isHi ? 'कार्रवाई' : 'Action'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/40 transition-colors">
                  <td className="px-5 py-3.5 font-bold text-[#176B3A]">{item.tokenNumber}</td>
                  <td className="px-5 py-3.5">
                    <p className="font-semibold text-gray-900">{item.farmer.name}</p>
                    <p className="text-xs text-gray-400">{item.farmer.village}</p>
                  </td>
                  <td className="px-5 py-3.5 text-gray-700">{item.produceName}</td>
                  <td className="px-5 py-3.5 text-gray-700">{item.estimatedQuantityKg} kg</td>
                  <td className="px-5 py-3.5 text-gray-500">{item.appointmentTime}</td>
                  <td className="px-5 py-3.5">
                    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${statusColor(item.status)}`}>
                      {item.statusLabel}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-gray-500">
                    {item.status === 'SERVING' ? '—' : item.waitingAhead}
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex gap-2">
                      {item.status === 'BOOKED' && (
                        <button
                          onClick={() => setModal({ type: 'checkin', item })}
                          className="rounded-xl bg-[#176B3A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#145E33] transition-colors"
                        >
                          Check In
                        </button>
                      )}
                      {item.status === 'CHECKED_IN' && (
                        <button className="rounded-xl bg-[#176B3A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#145E33] transition-colors">
                          Call
                        </button>
                      )}
                      {item.status === 'SERVING' && (
                        <span className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                          Processing
                        </span>
                      )}
                      {(item.status === 'COMPLETED' || item.status === 'SKIPPED') && (
                        <button
                          onClick={() => setModal({ type: 'details', item })}
                          className="rounded-xl border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                          View
                        </button>
                      )}
                      {item.status !== 'COMPLETED' && item.status !== 'SERVING' && (
                        <button
                          onClick={() => setModal({ type: 'skip', item })}
                          className="rounded-xl border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
                        >
                          Skip
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile: stacked cards */}
        <div className="md:hidden divide-y divide-gray-50">
          {filtered.map((item) => (
            <div key={item.id} className="p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#176B3A] text-base">{item.tokenNumber}</span>
                <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${statusColor(item.status)}`}>
                  {item.statusLabel}
                </span>
              </div>
              <p className="font-semibold text-gray-900">{item.farmer.name} — {item.produceName}</p>
              <p className="text-xs text-gray-500">{item.estimatedQuantityKg} kg • {item.appointmentTime} • {item.farmer.village}</p>
              {item.status === 'BOOKED' && (
                <button
                  onClick={() => setModal({ type: 'checkin', item })}
                  className="rounded-xl bg-[#176B3A] px-4 py-2 text-xs font-semibold text-white"
                >
                  Check In
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ─── Modals ─── */}

      {/* Check In Modal */}
      {modal.type === 'checkin' && modal.item && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-gray-900">Check In Farmer</h3>
            <p className="mt-2 text-sm text-gray-500">Verify the farmer&apos;s identity and token before checking in.</p>
            <div className="mt-4 rounded-2xl bg-gray-50 p-4 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Token</span><span className="font-bold text-[#176B3A]">{modal.item.tokenNumber}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Farmer</span><span className="font-semibold">{modal.item.farmer.name}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Produce</span><span className="font-semibold">{modal.item.produceName} • {modal.item.estimatedQuantityKg} kg</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Village</span><span>{modal.item.farmer.village}</span></div>
            </div>
            <div className="mt-5 flex gap-3">
              <button onClick={() => setModal({ type: null, item: null })} className="flex-1 rounded-2xl border border-gray-200 py-2.5 text-sm font-semibold text-gray-700">Cancel</button>
              <button onClick={() => handleCheckIn(modal.item!.id)} className="flex-1 rounded-2xl bg-[#176B3A] py-2.5 text-sm font-semibold text-white">Confirm Check In</button>
            </div>
          </div>
        </div>
      )}

      {/* Skip Modal */}
      {modal.type === 'skip' && modal.item && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-gray-900">Skip Farmer?</h3>
            <div className="mt-3 rounded-2xl bg-gray-50 p-4 text-sm space-y-1">
              <p><span className="text-gray-500">Token:</span> <span className="font-bold text-[#176B3A]">{modal.item.tokenNumber}</span></p>
              <p><span className="text-gray-500">Farmer:</span> <span className="font-semibold">{modal.item.farmer.name}</span></p>
            </div>
            <div className="mt-4">
              <label className="text-sm font-medium text-gray-700 block mb-2">Reason</label>
              <select
                value={skipReason}
                onChange={e => setSkipReason(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm focus:border-[#176B3A] focus:outline-none"
              >
                <option value="">Select reason...</option>
                <option>Farmer No-Show</option>
                <option>Document Issue</option>
                <option>Produce Not Ready</option>
                <option>Farmer Request</option>
              </select>
            </div>
            <div className="mt-5 flex gap-3">
              <button onClick={() => setModal({ type: null, item: null })} className="flex-1 rounded-2xl border border-gray-200 py-2.5 text-sm font-semibold text-gray-700">Cancel</button>
              <button onClick={() => skipReason && handleSkip(modal.item!.id)} className={`flex-1 rounded-2xl py-2.5 text-sm font-semibold text-white transition-colors ${skipReason ? 'bg-rose-600 hover:bg-rose-700' : 'bg-gray-300 cursor-not-allowed'}`}>Mark No-Show</button>
            </div>
          </div>
        </div>
      )}

      {/* Requeue Modal */}
      {modal.type === 'requeue' && modal.item && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-gray-900">Requeue Farmer</h3>
            <div className="mt-3 rounded-2xl bg-gray-50 p-4 text-sm space-y-1">
              <p><span className="text-gray-500">Token:</span> <span className="font-bold text-[#176B3A]">{modal.item.tokenNumber}</span></p>
              <p><span className="text-gray-500">Farmer:</span> <span className="font-semibold">{modal.item.farmer.name}</span></p>
            </div>
            <div className="mt-4">
              <label className="text-sm font-medium text-gray-700 block mb-2">Reason</label>
              <textarea
                value={requeueReason}
                onChange={e => setRequeueReason(e.target.value)}
                placeholder="Why is this farmer being requeued?"
                rows={3}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm focus:border-[#176B3A] focus:outline-none resize-none"
              />
            </div>
            <div className="mt-5 flex gap-3">
              <button onClick={() => setModal({ type: null, item: null })} className="flex-1 rounded-2xl border border-gray-200 py-2.5 text-sm font-semibold text-gray-700">Cancel</button>
              <button onClick={() => requeueReason && handleRequeue(modal.item!.id)} className={`flex-1 rounded-2xl py-2.5 text-sm font-semibold text-white ${requeueReason ? 'bg-[#176B3A] hover:bg-[#145E33]' : 'bg-gray-300 cursor-not-allowed'}`}>Requeue</button>
            </div>
          </div>
        </div>
      )}

      {/* Details Modal */}
      {modal.type === 'details' && modal.item && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-gray-900">Farmer Details</h3>
            <div className="mt-4 space-y-2 text-sm">
              {[
                ['Token', modal.item.tokenNumber],
                ['Farmer', modal.item.farmer.name],
                ['Mobile', modal.item.farmer.phone],
                ['Village', modal.item.farmer.village],
                ['Produce', `${modal.item.produceName} • ${modal.item.estimatedQuantityKg} kg`],
                ['Appointment', modal.item.appointmentTime],
                ['Status', modal.item.statusLabel],
              ].map(([label, val]) => (
                <div key={label} className="flex justify-between py-1.5 border-b border-gray-50">
                  <span className="text-gray-500">{label}</span>
                  <span className="font-semibold text-gray-900">{val}</span>
                </div>
              ))}
            </div>
            <button onClick={() => setModal({ type: null, item: null })} className="mt-5 w-full rounded-2xl bg-[#176B3A] py-2.5 text-sm font-semibold text-white">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
