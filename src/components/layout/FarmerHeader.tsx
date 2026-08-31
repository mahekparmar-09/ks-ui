"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  UserCircle,
  Menu,
  X,
  Home,
  CalendarCheck,
  Ticket,
  Sprout,
  Package,
  User,
  HelpCircle,
  LogOut,
} from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import Logo from "@/components/common/Logo";
import LanguageSelector from "@/components/common/LanguageSelector";

interface FarmerHeaderProps {
  unreadCount?: number;
}

export default function FarmerHeader({ unreadCount = 0 }: FarmerHeaderProps) {
  const { t, language } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { href: "/dashboard", label: t.nav.dashboard, icon: Home },
    { href: "/book-slot", label: t.nav.bookSlot, icon: CalendarCheck },
    { href: "/queue", label: t.nav.liveQueue, icon: Ticket },
    { href: "/crop-quality", label: t.nav.myProduce, icon: Sprout },
    { href: "/history", label: t.nav.history, icon: Package },
    { href: "/profile", label: t.nav.profile, icon: User },
    { href: "/help", label: t.nav.help, icon: HelpCircle },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-black/5 bg-ks-bg/95 backdrop-blur">
      {/* ── MOBILE HEADER (lg:hidden) ── */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:hidden">
        <Logo href="/dashboard" />
        <div className="flex items-center gap-2">
          <LanguageSelector compact />
          <Link
            href="/notifications"
            aria-label="Notifications"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-white text-ks-green-deep shadow-2xs transition hover:bg-ks-gold-soft"
          >
            <Bell className="h-5 w-5" aria-hidden="true" />
            {unreadCount > 0 && (
              <span
                className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-ks-gold text-[10px] font-bold text-ks-green-deep"
                aria-hidden="true"
              >
                {unreadCount}
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-white text-ks-text shadow-2xs transition active:scale-95"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* ── MOBILE MENU DROPDOWN (lg:hidden) ── */}
      {mobileMenuOpen && (
        <div className="border-b border-black/5 bg-white px-4 py-4 shadow-lg lg:hidden animate-fadeIn">
          <nav className="flex flex-col gap-1" aria-label="Mobile menu navigation">
            {menuItems.map((item) => {
              const active = pathname === item.href || pathname?.startsWith(item.href + "/");
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold transition ${
                    active
                      ? "bg-ks-green-deep text-white shadow-xs"
                      : "text-ks-text/80 hover:bg-ks-gold-soft hover:text-ks-green-deep"
                  }`}
                >
                  <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}

            <div className="mt-3 border-t border-black/5 pt-3">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold text-red-600 hover:bg-red-50"
              >
                <LogOut className="h-4 w-4" />
                <span>{language === "hi" ? "लॉग आउट" : "Log Out"}</span>
              </Link>
            </div>
          </nav>
        </div>
      )}

      {/* ── DESKTOP HEADER (lg:flex) ── */}
      <div className="hidden items-center justify-between gap-4 px-6 py-3.5 lg:flex">
        {/* Left: Logo */}
        <Logo href="/dashboard" />

        {/* Right utility actions */}
        <div className="flex items-center gap-3">
          <LanguageSelector />
          <Link
            href="/notifications"
            aria-label="Notifications"
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-ks-green-deep/15 bg-white text-ks-green-deep transition hover:bg-ks-gold-soft shadow-2xs"
          >
            <Bell className="h-5 w-5" aria-hidden="true" />
            {unreadCount > 0 && (
              <span
                className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-ks-gold text-[10px] font-bold text-ks-green-deep"
                aria-hidden="true"
              >
                {unreadCount}
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={() => router.push("/profile")}
            aria-label={t.nav.profile}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ks-green-deep/15 bg-white text-ks-green-deep transition hover:bg-ks-gold-soft shadow-2xs"
          >
            <UserCircle className="h-5 w-5 pointer-events-none" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
