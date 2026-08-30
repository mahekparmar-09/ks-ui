'use client';

import React, { useState } from 'react';
import { QueueItem } from '../../../types/officerTypes';
import { QueueRow } from './QueueRow';
import { CheckInModal, SkipReasonModal, FarmerDetailsModal } from './TokenActions';

interface QueueTableProps {
  queueItems: QueueItem[];
  onUpdateQueue: (updatedItems: QueueItem[]) => void;
  initialSearch?: string;
}

export const QueueTable: React.FC<QueueTableProps> = ({
  queueItems,
  onUpdateQueue,
  initialSearch = '',
}) => {
  const [activeTab, setActiveTab] = useState<string>('ALL');
  const [selectedCrop, setSelectedCrop] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);

  // Modal states
  const [checkInTarget, setCheckInTarget] = useState<QueueItem | null>(null);
  const [skipTarget, setSkipTarget] = useState<QueueItem | null>(null);
  const [detailsTarget, setDetailsTarget] = useState<QueueItem | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  // Tabs
  const tabs = [
    { key: 'ALL', label: 'All Tokens', count: queueItems.length },
    { key: 'CHECKED_IN', label: 'Checked-In Yard', count: queueItems.filter((i) => i.status === 'CHECKED_IN').length },
    { key: 'IN_WEIGHMENT', label: 'In Weighment', count: queueItems.filter((i) => i.status === 'IN_WEIGHMENT').length },
    { key: 'QUALITY_CHECK', label: 'Quality Check', count: queueItems.filter((i) => i.status === 'QUALITY_CHECK').length },
    { key: 'COMPLETED', label: 'Completed', count: queueItems.filter((i) => i.status === 'COMPLETED').length },
    { key: 'SKIPPED', label: 'Skipped / Absent', count: queueItems.filter((i) => i.status === 'SKIPPED').length },
    { key: 'BOOKED', label: 'Booked (En Route)', count: queueItems.filter((i) => i.status === 'BOOKED').length },
  ];

  // Filtering
  const filteredItems = queueItems.filter((item) => {
    // Tab filter
    if (activeTab !== 'ALL' && item.status !== activeTab) {
      return false;
    }
    // Crop filter
    if (selectedCrop !== 'ALL' && !item.produceName.toLowerCase().includes(selectedCrop.toLowerCase())) {
      return false;
    }
    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchToken = item.tokenNumber.toLowerCase().includes(q);
      const matchName = item.farmer.name.toLowerCase().includes(q);
      const matchPhone = item.farmer.phone.includes(q);
      const matchVillage = item.farmer.village.toLowerCase().includes(q);
      const matchVehicle = item.vehicleNumber.toLowerCase().includes(q);
      return matchToken || matchName || matchPhone || matchVillage || matchVehicle;
    }
    return true;
  });

  const handleCallToken = (item: QueueItem) => {
    setActionNotice(`📢 Called Token #${item.tokenNumber} (${item.farmer.name}) to Counter 2!`);
    setTimeout(() => setActionNotice(null), 3500);
  };

  const handleConfirmCheckIn = (itemId: string, gateNo: string) => {
    const updated = queueItems.map((item) => {
      if (item.id === itemId) {
        return {
          ...item,
          status: 'CHECKED_IN' as const,
          gateEntryNumber: gateNo,
          arrivalTime: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }),
        };
      }
      return item;
    });
    onUpdateQueue(updated);
    setCheckInTarget(null);
    setActionNotice(`✅ Token #${checkInTarget?.tokenNumber} checked in successfully at ${gateNo}!`);
    setTimeout(() => setActionNotice(null), 3500);
  };

  const handleConfirmSkip = (itemId: string, reason: string) => {
    const updated = queueItems.map((item) => {
      if (item.id === itemId) {
        return {
          ...item,
          status: 'SKIPPED' as const,
          skipReason: reason,
        };
      }
      return item;
    });
    onUpdateQueue(updated);
    setSkipTarget(null);
    setActionNotice(`⚠️ Token #${skipTarget?.tokenNumber} marked as skipped.`);
    setTimeout(() => setActionNotice(null), 3500);
  };

  const handleRequeue = (item: QueueItem) => {
    const updated = queueItems.map((q) => {
      if (q.id === item.id) {
        return {
          ...q,
          status: 'CHECKED_IN' as const,
          waitingAhead: 2,
          notes: 'Requeued upon physical reporting at Counter.',
        };
      }
      return q;
    });
    onUpdateQueue(updated);
    setActionNotice(`🔄 Token #${item.tokenNumber} requeued to active yard queue.`);
    setTimeout(() => setActionNotice(null), 3500);
  };

  return (
    <div className="space-y-4">
      {/* Toast Notice */}
      {actionNotice && (
        <div className="rounded-xl bg-gray-900 text-white p-3.5 text-xs font-semibold flex items-center justify-between shadow-lg animate-in fade-in">
          <span>{actionNotice}</span>
          <button onClick={() => setActionNotice(null)} className="text-gray-400 hover:text-white">✕</button>
        </div>
      )}

      {/* Main Container */}
      <div className="rounded-2xl border border-gray-200/90 bg-white p-5 shadow-xs">
        {/* Top Filter and Search Bar */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between border-b border-gray-100 pb-4">
          <div>
            <h3 className="text-base font-black text-gray-900">Today's Token Management Queue</h3>
            <p className="text-xs text-gray-500">Live APMC Mandi Yard #4 Arrivals & Multi-stage processing</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Search Input */}
            <div className="relative min-w-[240px] flex-1 sm:flex-initial">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search token, farmer, village, vehicle..."
                className="w-full rounded-xl border border-gray-300 bg-gray-50 py-2 pl-9 pr-3 text-xs text-gray-900 focus:border-[#176B3A] focus:bg-white focus:outline-none"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">🔍</span>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Crop Selector */}
            <select
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              className="rounded-xl border border-gray-300 bg-gray-50 py-2 px-3 text-xs font-semibold text-gray-700 focus:border-[#176B3A] focus:outline-none"
            >
              <option value="ALL">All Crops (Wheat, Paddy, Mustard, Gram)</option>
              <option value="Wheat">Wheat Only</option>
              <option value="Basmati">Basmati Paddy Only</option>
              <option value="Mustard">Mustard Only</option>
              <option value="Gram">Gram / Chana Only</option>
            </select>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mt-4 flex overflow-x-auto pb-1 gap-2 no-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
                activeTab === tab.key
                  ? 'bg-[#176B3A] text-white shadow-xs'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200/70 hover:text-gray-900'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`rounded-full px-1.5 py-0.2 text-[10px] font-extrabold ${
                  activeTab === tab.key ? 'bg-[#F2B84B] text-[#17231D]' : 'bg-gray-200 text-gray-700'
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Queue Table for Desktop & Tablet */}
        <div className="mt-4 overflow-x-auto">
          {filteredItems.length === 0 ? (
            <div className="py-12 text-center text-gray-400">
              <span className="text-3xl">🌾</span>
              <p className="mt-2 text-sm font-semibold text-gray-600">No tokens matching current filters</p>
              <p className="text-xs text-gray-400 mt-0.5">Try resetting search query or switching tabs</p>
            </div>
          ) : (
            <table className="w-full text-left text-xs">
              <thead className="border-b border-gray-200 bg-gray-50/80 text-[11px] font-bold uppercase tracking-wider text-gray-500">
                <tr>
                  <th className="py-3 px-3">Token #</th>
                  <th className="py-3 px-3">Farmer Details</th>
                  <th className="py-3 px-3">Produce & Qty</th>
                  <th className="py-3 px-3">Slot & Gate Entry</th>
                  <th className="py-3 px-3">Vehicle & Counter</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredItems.map((item) => (
                  <QueueRow
                    key={item.id}
                    item={item}
                    onCall={handleCallToken}
                    onCheckIn={(it) => setCheckInTarget(it)}
                    onSkip={(it) => setSkipTarget(it)}
                    onRequeue={handleRequeue}
                    onViewDetails={(it) => setDetailsTarget(it)}
                  />
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Modals */}
      {checkInTarget && (
        <CheckInModal
          item={checkInTarget}
          onClose={() => setCheckInTarget(null)}
          onConfirm={handleConfirmCheckIn}
        />
      )}

      {skipTarget && (
        <SkipReasonModal
          item={skipTarget}
          onClose={() => setSkipTarget(null)}
          onConfirm={handleConfirmSkip}
        />
      )}

      {detailsTarget && (
        <FarmerDetailsModal
          item={detailsTarget}
          onClose={() => setDetailsTarget(null)}
        />
      )}
    </div>
  );
};
