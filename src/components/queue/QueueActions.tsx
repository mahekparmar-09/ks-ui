import { CalendarPlus, PackageSearch, Wallet, LifeBuoy } from "lucide-react";
import Link from "next/link";
import Card from "@/components/common/Card";
import type { Translations } from "@/i18n/types";

export default function QueueActions({ t }: { t: Translations }) {
  const items = [
    { href: "/book-slot", icon: CalendarPlus, label: t.queuePage.quickActions.bookAnother },
    { href: "/procurement", icon: PackageSearch, label: t.queuePage.quickActions.viewProcurement },
    { href: "/payment", icon: Wallet, label: t.queuePage.quickActions.viewPayment },
    { href: "/help", icon: LifeBuoy, label: t.queuePage.quickActions.getHelp },
  ];

  return (
    <Card className="p-5 sm:p-6" as="section">
      <h3 className="text-sm font-bold text-ks-text/70">{t.queuePage.quickActions.heading}</h3>
      <div className="mt-3 grid grid-cols-2 gap-3">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex flex-col items-center gap-1.5 rounded-xl bg-ks-bg p-3.5 text-center transition hover:bg-ks-gold-soft"
          >
            <item.icon className="h-5 w-5 text-ks-green-deep" aria-hidden="true" />
            <span className="text-xs font-semibold text-ks-text">{item.label}</span>
          </Link>
        ))}
      </div>
    </Card>
  );
}
