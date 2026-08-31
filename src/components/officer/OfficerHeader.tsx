'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import LanguageSelector from '@/components/common/LanguageSelector';
import { useLanguage } from '@/i18n/LanguageContext';

interface HeaderProps {
  onToggleSidebar?: () => void;
}

export const OfficerHeader: React.FC<HeaderProps> = ({ onToggleSidebar }) => {
  const pathname = usePathname();
  const { language } = useLanguage();
  const isHi = language === 'hi';
  const isMr = language === 'mr';

  const topNavItems = [
    { name: isMr ? 'डॅशबोर्ड' : isHi ? 'डैशबोर्ड' : 'Dashboard', href: '/officer', matchExact: true },
    { name: isMr ? 'थेट रांग' : isHi ? 'कतार' : 'Queue', href: '/officer/queue', matchExact: false },
    { name: isMr ? 'खरेदी प्रक्रिया' : isHi ? 'खरीद प्रक्रिया' : 'Procurement', href: '/officer/procurement', matchExact: false },
    { name: isMr ? 'वजन नोंदणी' : isHi ? 'तौल / वजन' : 'Weighment', href: '/officer/weighment', matchExact: false },
    { name: isMr ? 'अपवाद / त्रुटी' : isHi ? 'अपवाद' : 'Exceptions', href: '/officer/exceptions', matchExact: false },
    { name: isMr ? 'सूचना' : isHi ? 'सूचनाएं' : 'Notifications', href: '/officer/notifications', matchExact: false },
    { name: isMr ? 'माझे प्रोफाईल' : isHi ? 'प्रोफ़ाइल' : 'Profile', href: '/officer/profile', matchExact: false },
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
        <LanguageSelector compact />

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
