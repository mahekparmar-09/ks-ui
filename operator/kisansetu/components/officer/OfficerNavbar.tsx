'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { mockOfficerProfile } from '../../data/mockOfficer';

export const OfficerNavbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();

  const [currentTime, setCurrentTime] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotificationsDropdown, setShowNotificationsDropdown] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [callTokenNotice, setCallTokenNotice] = useState<string | null>(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleDateString('en-IN', {
          weekday: 'short',
          day: 'numeric',
          month: 'short',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    {
      name: 'Dashboard',
      href: '/officer',
      icon: '🏠',
      badge: null,
      matchExact: true,
    },
    {
      name: 'Queue',
      href: '/officer/queue',
      icon: '🎫',
      badge: '34 Waiting',
      badgeColor: 'bg-[#F2B84B] text-[#17231D]',
      matchExact: false,
    },
    {
      name: 'Procurement',
      href: '/officer/procurement',
      icon: '📦',
      badge: 'Live',
      badgeColor: 'bg-[#6FAE3D] text-white',
      matchExact: false,
    },
    {
      name: 'Weighment',
      href: '/officer/weighment',
      icon: '⚖️',
      badge: null,
      matchExact: false,
    },
    {
      name: 'Exceptions',
      href: '/officer/exceptions',
      icon: '⚠️',
      badge: '4 Active',
      badgeColor: 'bg-amber-500 text-white',
      matchExact: false,
    },
    {
      name: 'Notifications',
      href: '/officer/notifications',
      icon: '🔔',
      badge: '3',
      badgeColor: 'bg-rose-500 text-white',
      matchExact: false,
    },
    {
      name: 'Profile',
      href: '/officer/profile',
      icon: '👤',
      badge: null,
      matchExact: false,
    },
  ];

  const isLinkActive = (item: typeof navItems[0]) => {
    if (item.matchExact) {
      return pathname === '/officer' || pathname === '/officer/dashboard';
    }
    return pathname.startsWith(item.href);
  };

  const handleQuickCallNext = () => {
    setCallTokenNotice('📢 PA Dispatch: Calling Token #TK-1049 (Ramesh Chander) to Counter 2!');
    setTimeout(() => {
      setCallTokenNotice(null);
      router.push('/officer/queue');
    }, 2000);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/officer/queue?search=${encodeURIComponent(searchQuery.trim())}`);
      setMobileMenuOpen(false);
    }
  };

  const handleLogout = () => {
    setShowLogoutModal(false);
    window.location.href = '/officer';
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#176B3A] text-white shadow-lg">
        {/* Tier 1: Top Brand, Mandi Telemetry, Search, and User Controls */}
        <div className="border-b border-emerald-700/60 px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4 max-w-7xl mx-auto">
            {/* Left: Logo & Mandi Status Chip */}
            <div className="flex items-center gap-3 sm:gap-4">
              <Link href="/officer" className="flex items-center gap-2.5 group">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2B84B] text-2xl shadow-md transition-transform group-hover:scale-105">
                  🌾
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-lg font-black tracking-tight text-white">KisanSetu</span>
                    <span className="rounded bg-[#F2B84B] px-1.5 py-0.2 text-[9px] font-black uppercase tracking-wider text-[#17231D]">
                      Officer
                    </span>
                  </div>
                  <p className="text-[10px] font-medium text-emerald-200/90 hidden sm:block">
                    Procurement Officer Portal
                  </p>
                </div>
              </Link>

              {/* Mandi Location Badge */}
              <div className="hidden md:flex items-center gap-2 rounded-xl bg-[#12582F] border border-emerald-700/50 px-3 py-1.5 shadow-xs">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
                </span>
                <span className="text-xs font-bold text-emerald-100">
                  APMC Mandi Karnal #04
                </span>
                <span className="text-[10px] text-emerald-300 font-mono">
                  (Counter 2 • WB-01)
                </span>
              </div>
            </div>

            {/* Middle: Quick Search Input */}
            <div className="hidden lg:flex flex-1 max-w-md mx-2">
              <form onSubmit={handleSearchSubmit} className="relative w-full">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search token (e.g. TK-1048), farmer, mobile, village..."
                  className="w-full rounded-xl border border-emerald-700 bg-[#12582F] py-2 pl-9 pr-4 text-xs text-white placeholder:text-emerald-300/60 focus:border-[#F2B84B] focus:bg-[#0E4926] focus:outline-none focus:ring-1 focus:ring-[#F2B84B] transition-all"
                />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-300 text-xs">
                  🔍
                </span>
              </form>
            </div>

            {/* Right: Quick Actions, Clock, Notifications & Profile */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              {/* Call Next Button */}
              <button
                type="button"
                onClick={handleQuickCallNext}
                className="hidden sm:flex items-center gap-1.5 rounded-xl bg-[#F2B84B] px-3.5 py-1.5 text-xs font-extrabold text-[#17231D] shadow-sm hover:bg-amber-400 active:scale-95 transition-all"
                title="Announce next token in line"
              >
                <span className="text-sm">📢</span>
                <span>Call Next (#TK-1049)</span>
              </button>

              {/* Notifications Popover */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowNotificationsDropdown(!showNotificationsDropdown)}
                  className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[#12582F] border border-emerald-700 text-emerald-100 hover:bg-emerald-700 hover:text-white transition-colors"
                  aria-label="Open notifications"
                >
                  <span className="text-base">🔔</span>
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-black text-white shadow-xs">
                    3
                  </span>
                </button>

                {/* Dropdown Menu */}
                {showNotificationsDropdown && (
                  <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl border border-gray-200 bg-white p-4 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-150 text-[#17231D]">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-gray-900">Mandi Alerts</span>
                        <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-700">
                          3 Unread
                        </span>
                      </div>
                      <Link
                        href="/officer/notifications"
                        onClick={() => setShowNotificationsDropdown(false)}
                        className="text-xs font-semibold text-[#176B3A] hover:underline"
                      >
                        View All
                      </Link>
                    </div>

                    <div className="mt-3 space-y-2 max-h-72 overflow-y-auto text-xs">
                      <div className="rounded-xl border border-rose-100 bg-rose-50/70 p-2.5">
                        <div className="flex items-start gap-2">
                          <span className="text-base">🚨</span>
                          <div>
                            <p className="font-bold text-rose-900">Weighbridge WB-04 Calibrating</p>
                            <p className="text-[11px] text-gray-600 mt-0.5">Heavy vehicles routed to WB-01.</p>
                          </div>
                        </div>
                      </div>

                      <div className="rounded-xl border border-amber-100 bg-amber-50/70 p-2.5">
                        <div className="flex items-start gap-2">
                          <span className="text-base">⚠️</span>
                          <div>
                            <p className="font-bold text-amber-900">High Yard Arrivals (34 Farmers)</p>
                            <p className="text-[11px] text-gray-600 mt-0.5">Average wait time ~18 mins.</p>
                          </div>
                        </div>
                      </div>

                      <div className="rounded-xl border border-emerald-100 bg-emerald-50/70 p-2.5">
                        <div className="flex items-start gap-2">
                          <span className="text-base">🌾</span>
                          <div>
                            <p className="font-bold text-emerald-900">MSP Bonus Notified (₹125/Qtl)</p>
                            <p className="text-[11px] text-gray-600 mt-0.5">Wheat Grade A now ₹2,400/Qtl.</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 border-t border-gray-100 pt-2 text-center">
                      <Link
                        href="/officer/notifications"
                        onClick={() => setShowNotificationsDropdown(false)}
                        className="block w-full rounded-lg bg-gray-50 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-100"
                      >
                        Go to Notifications Center →
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Officer Profile Badge */}
              <Link
                href="/officer/profile"
                className="flex items-center gap-2 rounded-xl bg-[#12582F] border border-emerald-700/60 p-1.5 pr-2.5 hover:bg-emerald-700/80 transition-colors"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFF3D6] text-xs font-black text-[#176B3A]">
                  RS
                </div>
                <div className="hidden xl:block text-left">
                  <p className="text-xs font-bold text-white leading-tight">R. K. Sharma</p>
                  <p className="text-[10px] text-emerald-200">Sr. Inspector</p>
                </div>
              </Link>

              {/* Logout Button */}
              <button
                type="button"
                onClick={() => setShowLogoutModal(true)}
                className="hidden sm:flex items-center justify-center rounded-xl bg-rose-700/40 border border-rose-600/60 p-2 text-xs font-medium text-rose-200 hover:bg-rose-600 hover:text-white transition-colors"
                title="Logout Session"
              >
                🚪
              </button>

              {/* Mobile Hamburger Menu Toggle */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#12582F] border border-emerald-700 text-white lg:hidden"
                aria-label="Toggle Navigation Menu"
              >
                <span className="text-lg">{mobileMenuOpen ? '✕' : '☰'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tier 2: Horizontal Navigation Bar on Top (Desktop & Tablet) */}
        <div className="hidden lg:block border-t border-emerald-800/80 bg-[#145E33]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center justify-between gap-1 overflow-x-auto py-1">
              <div className="flex items-center gap-1.5">
                {navItems.map((item) => {
                  const active = isLinkActive(item);
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`group flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
                        active
                          ? 'bg-[#F2B84B] text-[#17231D] shadow-xs'
                          : 'text-emerald-100 hover:bg-emerald-700/60 hover:text-white'
                      }`}
                    >
                      <span className="text-sm transition-transform group-hover:scale-110">
                        {item.icon}
                      </span>
                      <span>{item.name}</span>
                      {item.badge && (
                        <span
                          className={`rounded-full px-1.5 py-0.2 text-[9px] font-black ${
                            active ? 'bg-[#176B3A] text-white' : item.badgeColor
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>

              {/* Live Clock on the Right */}
              <div className="hidden xl:flex items-center gap-2 text-xs text-emerald-200/90 font-mono bg-[#104D29] px-3 py-1.5 rounded-lg border border-emerald-700/50">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>{currentTime || 'Syncing live time...'}</span>
              </div>
            </nav>
          </div>
        </div>

        {/* Mobile Navigation Drawer / Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-emerald-700/60 bg-[#12582F] p-4 space-y-3 animate-in slide-in-from-top duration-200">
            {/* Mobile Search */}
            <form onSubmit={handleSearchSubmit} className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search token, farmer, mobile..."
                className="w-full rounded-xl border border-emerald-600 bg-[#0E4926] py-2 pl-9 pr-4 text-xs text-white placeholder:text-emerald-300/60 focus:outline-none"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-300 text-xs">🔍</span>
            </form>

            {/* Mobile Nav Links */}
            <nav className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
              {navItems.map((item) => {
                const active = isLinkActive(item);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-bold transition-all ${
                      active
                        ? 'bg-[#F2B84B] text-[#17231D] shadow-xs'
                        : 'text-emerald-100 hover:bg-emerald-700/60'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-base">{item.icon}</span>
                      <span>{item.name}</span>
                    </div>
                    {item.badge && (
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${item.badgeColor}`}>
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Mobile Mandi Status & Quick Logout */}
            <div className="border-t border-emerald-700/60 pt-3 flex items-center justify-between text-xs text-emerald-200">
              <span className="font-medium">APMC Karnal #04 (Counter 2)</span>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setShowLogoutModal(true);
                }}
                className="text-xs font-bold text-rose-300 hover:text-rose-100"
              >
                Logout Session 🚪
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Floating Call Token Notice */}
      {callTokenNotice && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl bg-gray-900 px-5 py-3.5 text-white shadow-2xl animate-in slide-in-from-bottom-5">
          <span className="text-xl animate-bounce">📢</span>
          <div>
            <p className="text-xs font-semibold text-emerald-400">Public Address Dispatch</p>
            <p className="text-sm font-medium">{callTokenNotice}</p>
          </div>
        </div>
      )}

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl text-[#17231D]">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 text-2xl text-rose-600">
              🚪
            </div>
            <h3 className="mt-4 text-lg font-bold text-gray-900">Logout from Officer Portal?</h3>
            <p className="mt-2 text-xs text-gray-600 leading-relaxed">
              Are you sure you want to end your shift session at Counter #02? Any unsaved weighment calculations will be closed.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 rounded-xl border border-gray-300 bg-white py-2.5 text-xs font-bold text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="flex-1 rounded-xl bg-rose-600 py-2.5 text-xs font-bold text-white shadow-md hover:bg-rose-700"
              >
                Confirm Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
