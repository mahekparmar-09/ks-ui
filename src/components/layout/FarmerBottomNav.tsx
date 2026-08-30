"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, CalendarCheck, Ticket, User } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function FarmerBottomNav() {
  const { t } = useLanguage();
  const pathname = usePathname();

  const items = [
    { href: "/dashboard", label: t.nav.home, icon: Home },
    { href: "/book-slot", label: t.nav.book, icon: CalendarCheck },
    { href: "/queue", label: t.nav.queue, icon: Ticket },
    { href: "/profile", label: t.nav.profile, icon: User },
  ];

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-black/5 bg-white/95 backdrop-blur lg:hidden"
      aria-label="Bottom navigation"
    >
      <ul className="mx-auto flex max-w-[480px] items-stretch justify-between px-2 pb-[max(0.4rem,env(safe-area-inset-bottom))] pt-1.5">
        {items.map((item) => {
          const active = pathname === item.href || pathname?.startsWith(item.href + "/");
          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex flex-col items-center gap-0.5 rounded-xl px-2 py-2 text-[11px] font-semibold transition ${
                  active ? "text-ks-green-deep" : "text-ks-text/50"
                }`}
              >
                <item.icon className="h-6 w-6" aria-hidden="true" />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
