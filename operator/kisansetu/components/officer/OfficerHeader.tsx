'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface HeaderProps {
  onToggleSidebar?: () => void;
}

export const OfficerHeader: React.FC<HeaderProps> = ({ onToggleSidebar }) => {
  const pathname = usePathname();

  const topNavItems = [
    { name: 'Dashboard', href: '/officer', matchExact: true },
    { name: 'Queue',     href: '/officer/queue', matchExact: false },
    { name: 'Procurement', href: '/officer/procurement', matchExact: false },
    { name: 'Weighment', href: '/officer/weighment', matchExact: false },
    { name: 'Exceptions', href: '/officer/exceptions', matchExact: false },
    { name: 'Notifications', href: '/officer/notifications', matchExact: false },
    { name: 'Profile',   href: '/officer/profile', matchExact: false },
  ];

  const isActive = (item: typeof topNavItems[0]) => {
    if (item.matchExact) return pathname === '/officer' || pathname === '/officer/dashboard';
    return pathname.startsWith(item.href);
  };

  return (
    <header className="sticky top-0 z-30 flex h-[72px] w-full items-center justify-between border-b border-gray-100 bg-white px-6 lg:px-8">
      {/* Left: Mobile toggle + Horizontal nav tabs */}
      <div className="flex items-center gap-4 overflow-x-auto">
        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={onToggleSidebar}
          className="flex-shrink-0 flex h-9 w-9 items-center justify-center rounded-xl text-gray-600 hover:bg-gray-100 lg:hidden"
          aria-label="Toggle menu"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
        </button>

        {/* Horizontal tab nav (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1">
          {topNavItems.map((item) => {
            const active = isActive(item);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`
                  rounded-full px-4 py-2 text-sm font-medium transition-all duration-150
                  ${active
                    ? 'bg-[#176B3A] text-white font-semibold shadow-sm'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }
                `}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Right: Language, Notifications, Profile */}
      <div className="flex flex-shrink-0 items-center gap-3 ml-4">
        {/* Language selector - matches Farmer UI exactly */}
        <button className="flex items-center gap-1.5 rounded-full border border-gray-200 px-3.5 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10"/>
            <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
          </svg>
          <span className="hidden sm:inline">English</span>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M2 4l4 4 4-4"/>
          </svg>
        </button>

        {/* Notifications bell with badge */}
        <Link
          href="/officer/notifications"
          className="relative flex h-10 w-10 items-center justify-center rounded-full text-gray-600 hover:bg-gray-100 transition-colors"
          aria-label="Notifications"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
          <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#176B3A] text-[9px] font-bold text-white">
            3
          </span>
        </Link>

        {/* Profile avatar - matches Farmer UI */}
        <Link
          href="/officer/profile"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors font-semibold text-sm"
          aria-label="Profile"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/>
          </svg>
        </Link>
      </div>
    </header>
  );
};
