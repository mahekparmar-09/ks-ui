'use client';

import React from 'react';
import Link from 'next/link';
import { OfficerNotification } from '../../../types/officerTypes';

interface NotificationItemProps {
  notification: OfficerNotification;
  onToggleRead: (id: string) => void;
}

export const NotificationItem: React.FC<NotificationItemProps> = ({
  notification,
  onToggleRead,
}) => {
  const getIcon = (cat: OfficerNotification['category']) => {
    switch (cat) {
      case 'EQUIPMENT':
        return '🛠️';
      case 'CAPACITY':
        return '📈';
      case 'DIRECTIVE':
        return '📜';
      case 'QUALITY':
        return '🔬';
      case 'URGENT':
        return '🚨';
      default:
        return '🔔';
    }
  };

  const getSeverityBadge = (sev: OfficerNotification['severity']) => {
    switch (sev) {
      case 'CRITICAL':
        return <span className="rounded-md bg-rose-100 text-rose-800 px-2 py-0.5 text-[10px] font-bold">CRITICAL</span>;
      case 'WARNING':
        return <span className="rounded-md bg-amber-100 text-amber-800 px-2 py-0.5 text-[10px] font-bold">WARNING</span>;
      default:
        return <span className="rounded-md bg-blue-100 text-blue-800 px-2 py-0.5 text-[10px] font-bold">INFO</span>;
    }
  };

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 transition-all ${
        notification.isRead
          ? 'border-gray-200/80 bg-white opacity-85 hover:opacity-100'
          : 'border-emerald-300/80 bg-[#FFF3D6]/25 shadow-xs'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gray-100 text-2xl shadow-xs">
            {getIcon(notification.category)}
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              {getSeverityBadge(notification.severity)}
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                {notification.category}
              </span>
              <span className="text-gray-300">•</span>
              <span className="text-xs text-gray-500 font-medium">{notification.timeAgo}</span>
              {!notification.isRead && (
                <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse"></span>
              )}
            </div>

            <h3 className="mt-1 text-sm sm:text-base font-bold text-gray-900 leading-tight">
              {notification.title}
            </h3>

            <p className="mt-1 text-xs text-gray-600 leading-relaxed max-w-2xl">
              {notification.message}
            </p>

            {/* Action link if available */}
            {notification.actionUrl && (
              <div className="mt-3">
                <Link
                  href={notification.actionUrl}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#176B3A] px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-[#12582F] transition-colors"
                >
                  <span>{notification.actionLabel || 'Take Action'}</span>
                  <span>→</span>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Read / Unread toggle */}
        <button
          type="button"
          onClick={() => onToggleRead(notification.id)}
          className="text-xs font-semibold text-gray-400 hover:text-gray-700 whitespace-nowrap p-1"
          title={notification.isRead ? 'Mark as unread' : 'Mark as read'}
        >
          {notification.isRead ? 'Mark Unread' : '✓ Mark Read'}
        </button>
      </div>
    </div>
  );
};
