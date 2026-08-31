'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { useLanguage } from '@/i18n/LanguageContext';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const OfficerSidebar: React.FC<SidebarProps> = ({ isOpen = false, onClose }) => {
  const pathname = usePathname();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const { language } = useLanguage();
  const isHi = language === 'hi';
  const isMr = language === 'mr';

  const navItems = [
    { name: isMr ? 'डॅशबोर्ड' : isHi ? 'डैशबोर्ड' : 'Dashboard', href: '/officer', icon: '⊞', matchExact: true },
    { name: isMr ? 'थेट रांग' : isHi ? 'कतार' : 'Queue', href: '/officer/queue', icon: '🎫', badge: '12', matchExact: false },
    { name: isMr ? 'खरेदी प्रक्रिया' : isHi ? 'खरीद प्रक्रिया' : 'Procurement', href: '/officer/procurement', icon: '📦', matchExact: false },
    { name: isMr ? 'वजन नोंदणी' : isHi ? 'तौल / वजन' : 'Weighment', href: '/officer/weighment', icon: '⚖️', matchExact: false },
    { name: isMr ? 'अपवाद / त्रुटी' : isHi ? 'अपवाद' : 'Exceptions', href: '/officer/exceptions', icon: '⚠️', badge: '3', matchExact: false },
    { name: isMr ? 'सूचना' : isHi ? 'सूचनाएं' : 'Notifications', href: '/officer/notifications', icon: '🔔', badge: '3', matchExact: false },
    { name: isMr ? 'माझे प्रोफाईल' : isHi ? 'प्रोफ़ाइल' : 'Profile', href: '/officer/profile', icon: '👤', matchExact: false },
    { name: isMr ? 'मदत व समर्थन' : isHi ? 'मदद' : 'Help', href: '/officer', icon: '❓', matchExact: false },
  ];

  const isActive = (item: typeof navItems[0]) => {
    if (item.href === '/officer' && (item.name === 'Help' || item.name === 'मदद' || item.name === 'मदत व समर्थन')) return false;
    if (item.matchExact) return pathname === '/officer' || pathname === '/officer/dashboard';
    return pathname.startsWith(item.href);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar - white background, 280px fixed width, sticky viewport height */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex h-screen w-[280px] shrink-0 flex-col bg-white
          border-r border-gray-100
          transition-transform duration-300 ease-in-out
          lg:sticky lg:top-0 lg:translate-x-0 lg:z-40
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Logo */}
        <div className="flex h-[72px] items-center px-6 border-b border-gray-50">
          <Link href="/officer" className="flex items-center gap-3" onClick={onClose}>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#176B3A]">
              <span className="text-xl">🌾</span>
            </div>
            <span className="text-xl font-bold text-[#176B3A] tracking-tight">KisanSetu</span>
          </Link>

          {/* Close button mobile */}
          {onClose && (
            <button
              onClick={onClose}
              className="ml-auto rounded-lg p-2 text-gray-400 hover:text-gray-600 lg:hidden"
              aria-label="Close menu"
            >
              ✕
            </button>
          )}
        </div>

        {/* Nav Links */}
        <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-0.5">
          {navItems.map((item) => {
            const active = isActive(item);
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={onClose}
                className={`
                  group flex items-center justify-between rounded-2xl px-4 py-3 text-[15px] font-medium
                  transition-all duration-150
                  ${active
                    ? 'bg-[#176B3A] text-white font-semibold'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }
                `}
              >
                <div className="flex items-center gap-3.5">
                  <span className="text-[18px] leading-none">{item.icon}</span>
                  <span>{item.name}</span>
                </div>
                {item.badge && !active && (
                  <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-semibold text-gray-500">
                    {item.badge}
                  </span>
                )}
                {item.badge && active && (
                  <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold text-white">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Divider + Logout */}
        <div className="border-t border-gray-100 px-3 py-4">
          {/* Officer Info */}
          <div className="mb-3 flex items-center gap-3 rounded-2xl bg-gray-50 px-4 py-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#176B3A]/10 text-sm font-bold text-[#176B3A]">
              RP
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900 leading-tight">Ramesh Patil</p>
              <p className="text-xs text-gray-500">OFF-NSK-0042</p>
            </div>
          </div>
          <button
            onClick={() => setShowLogoutModal(true)}
            className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-[15px] font-medium text-gray-600 hover:bg-rose-50 hover:text-rose-600 transition-colors"
          >
            <span className="text-[18px]">🚪</span>
            <span>{isMr ? 'लॉगआउट' : isHi ? 'लॉग आउट' : 'Logout'}</span>
          </button>
        </div>
      </aside>

      {/* Logout Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-gray-900">
              {isMr ? 'किसानसेतूमधून लॉगआउट करायचे?' : isHi ? 'किसानसेतु से लॉग आउट करें?' : 'Logout from KisanSetu?'}
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              {isMr
                ? 'नाशिक केंद्रावरील तुमचे सक्रिय खरेदी सत्र समाप्त होईल.'
                : isHi
                ? 'नासिक केंद्र पर आपका सक्रिय खरीद सत्र समाप्त हो जाएगा।'
                : 'Your active procurement session at Nashik Centre will end.'}
            </p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 rounded-2xl border border-gray-200 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                {isMr ? 'रद्द करा' : isHi ? 'रद्द करें' : 'Cancel'}
              </button>
              <button
                onClick={() => {
                  if (typeof window !== 'undefined') {
                    window.localStorage.removeItem('kisansetu-officer-auth');
                  }
                  setShowLogoutModal(false);
                  window.location.href = '/officer/login';
                }}
                className="flex-1 rounded-2xl bg-[#176B3A] py-2.5 text-sm font-semibold text-white hover:bg-[#145E33]"
              >
                {isMr ? 'लॉगआउट' : isHi ? 'लॉग आउट' : 'Logout'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
