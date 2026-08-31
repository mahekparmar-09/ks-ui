'use client';

import React, { useState } from 'react';
import { mockOfficerNotifications } from '../../../data/mockOfficerNotifications';
import { OfficerNotification } from '../../../types/officerTypes';

const TYPE_ICON: Record<OfficerNotification['type'], string> = {
  backlog: '⏳',
  counter: '🏪',
  equipment: '⚙️',
  capacity: '📊',
  supervisor: '👤',
  system: '🔔',
};

const TYPE_BG: Record<OfficerNotification['type'], string> = {
  backlog: 'bg-amber-50 border-amber-100',
  counter: 'bg-rose-50 border-rose-100',
  equipment: 'bg-orange-50 border-orange-100',
  capacity: 'bg-blue-50 border-blue-100',
  supervisor: 'bg-purple-50 border-purple-100',
  system: 'bg-gray-50 border-gray-100',
};

export default function NotificationsPage() {
  const [items, setItems] = useState<OfficerNotification[]>(mockOfficerNotifications);

  const markRead = (id: string) => setItems(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  const markAllRead = () => setItems(prev => prev.map(n => ({ ...n, isRead: true })));
  const unreadCount = items.filter(n => !n.isRead).length;

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-[#176B3A]">Notifications</h1>
          <p className="mt-1 text-sm text-gray-500">Stay updated on centre operations and system alerts.</p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            className="rounded-2xl border border-[#176B3A] px-5 py-2.5 text-sm font-semibold text-[#176B3A] hover:bg-emerald-50 transition-colors"
          >
            Mark all as read ({unreadCount})
          </button>
        )}
      </div>

      {/* Notification List */}
      <div className="rounded-[20px] border border-gray-100 bg-white shadow-xs overflow-hidden">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-gray-400">
            <span className="text-5xl mb-3">🔔</span>
            <p className="text-sm font-medium">No notifications</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {items.map((notif) => (
              <div
                key={notif.id}
                className={`flex items-start gap-4 px-6 py-5 transition-colors hover:bg-gray-50/40 ${!notif.isRead ? 'bg-emerald-50/30' : ''}`}
              >
                {/* Icon */}
                <div className={`flex-shrink-0 flex h-11 w-11 items-center justify-center rounded-2xl border text-xl ${TYPE_BG[notif.type]}`}>
                  {TYPE_ICON[notif.type]}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className={`text-sm ${!notif.isRead ? 'font-bold text-gray-900' : 'font-semibold text-gray-700'}`}>
                        {notif.title}
                      </p>
                      <p className="mt-0.5 text-sm text-gray-500 leading-relaxed">{notif.description}</p>
                    </div>
                    <div className="flex flex-shrink-0 flex-col items-end gap-2">
                      <span className="text-xs text-gray-400 whitespace-nowrap">{notif.timeAgo}</span>
                      {!notif.isRead && (
                        <span className="h-2 w-2 rounded-full bg-[#176B3A]" title="Unread"></span>
                      )}
                    </div>
                  </div>
                  {!notif.isRead && (
                    <button
                      onClick={() => markRead(notif.id)}
                      className="mt-2 text-xs font-semibold text-[#176B3A] hover:underline"
                    >
                      Mark as read
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
