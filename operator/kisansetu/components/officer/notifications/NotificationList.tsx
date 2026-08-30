'use client';

import React, { useState } from 'react';
import { OfficerNotification } from '../../../types/officerTypes';
import { NotificationItem } from './NotificationItem';

interface NotificationListProps {
  notifications: OfficerNotification[];
  onToggleRead: (id: string) => void;
  onMarkAllRead: () => void;
}

export const NotificationList: React.FC<NotificationListProps> = ({
  notifications,
  onToggleRead,
  onMarkAllRead,
}) => {
  const [activeTab, setActiveTab] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filtered = notifications.filter((n) => {
    if (activeTab === 'UNREAD' && n.isRead) return false;
    if (activeTab === 'CRITICAL' && n.severity !== 'CRITICAL') return false;
    if (activeTab === 'CAPACITY' && n.category !== 'CAPACITY') return false;
    if (activeTab === 'DIRECTIVE' && n.category !== 'DIRECTIVE') return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return n.title.toLowerCase().includes(q) || n.message.toLowerCase().includes(q);
    }
    return true;
  });

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="space-y-4">
      {/* Top Header & Fast Actions */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-gray-200/80 pb-4">
        <div className="flex items-center gap-2">
          {/* Search */}
          <div className="relative min-w-[240px]">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search notifications & circulars..."
              className="w-full rounded-xl border border-gray-300 bg-white py-2 pl-9 pr-3 text-xs text-gray-900 focus:border-[#176B3A] focus:outline-none"
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">🔍</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={onMarkAllRead}
              className="rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-bold text-[#176B3A] hover:bg-emerald-100 transition-colors"
            >
              ✓ Mark All as Read ({unreadCount})
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {[
          { key: 'ALL', label: 'All Notifications', count: notifications.length },
          { key: 'UNREAD', label: 'Unread Only', count: unreadCount },
          { key: 'CRITICAL', label: 'Critical Alerts', count: notifications.filter((n) => n.severity === 'CRITICAL').length },
          { key: 'CAPACITY', label: 'Capacity & Slots', count: notifications.filter((n) => n.category === 'CAPACITY').length },
          { key: 'DIRECTIVE', label: 'Govt Directives', count: notifications.filter((n) => n.category === 'DIRECTIVE').length },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
              activeTab === tab.key
                ? 'bg-[#176B3A] text-white shadow-xs'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                activeTab === tab.key ? 'bg-[#F2B84B] text-[#17231D]' : 'bg-gray-100 text-gray-600'
              }`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Notification items */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white py-12 text-center text-gray-400">
            <span className="text-3xl">🔔</span>
            <p className="mt-2 text-sm font-semibold text-gray-600">No notifications found</p>
            <p className="text-xs text-gray-400">All alerts in this category have been cleared.</p>
          </div>
        ) : (
          filtered.map((item) => (
            <NotificationItem
              key={item.id}
              notification={item}
              onToggleRead={onToggleRead}
            />
          ))
        )}
      </div>
    </div>
  );
};
