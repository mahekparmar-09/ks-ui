"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Home, CalendarCheck, Ticket, Sprout, Package, User, HelpCircle, PackageSearch, Wallet, LogOut } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import Logo from "@/components/common/Logo";

export default function Sidebar() {
  const { t } = useLanguage();
  const pathname = usePathname();

  const router = useRouter();

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("kisansetu-farmer-auth");
      window.localStorage.removeItem("kisansetu-profile-data");
    }
    router.push("/login");
  };
  const items = [
    { href: "/dashboard", label: t.nav.dashboard, icon: Home },
    { href: "/book-slot", label: t.nav.bookSlot, icon: CalendarCheck },
    { href: "/queue", label: t.nav.liveQueue, icon: Ticket },
    { href: "/crop-quality", label: t.nav.myProduce, icon: Sprout },
    { href: "/history", label: t.nav.history, icon: Package },
    { href: "/procurement", label: t.historyPage.tabs.procurement, icon: PackageSearch },
    { href: "/payment", label: t.historyPage.tabs.payments, icon: Wallet },
    { href: "/profile", label: t.nav.profile, icon: User },
    { href: "/help", label: t.nav.help, icon: HelpCircle },
  ];


  return (
    <aside className="sticky top-0 hidden h-screen max-h-screen w-64 shrink-0 flex-col border-r border-black/5 bg-white px-4 py-6 lg:flex overflow-y-auto">
      <Logo className="px-2 shrink-0" href="/dashboard" />
      <nav className="mt-8 flex flex-1 flex-col gap-1 overflow-y-auto" aria-label="Main navigation">
        {items.map((item) => {
          const active = pathname === item.href || pathname?.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${active
                  ? "bg-ks-green-deep text-white"
                  : "text-ks-text/70 hover:bg-ks-gold-soft hover:text-ks-green-deep"
                }`}
            >
              <item.icon className="h-5 w-5" aria-hidden="true" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Logout button */}
      <button
        onClick={handleLogout}
        className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${"bg-ks-gold-soft text-ks-green-deep hover:bg-ks-green-deep hover:text-white"}`}
      >
        <LogOut className="h-5 w-5" aria-hidden="true" />
        {t.nav.logout}
      </button>
    </aside>
  );
}
