"use client";

import Link from "next/link";
import { Sparkles, IndianRupee, HelpCircle, ArrowUpRight, CalendarCheck, Ticket } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function QuickActions() {
  const { t } = useLanguage();

  const actions = [
    {
      href: "/login",
      icon: CalendarCheck,
      title: t.quickActions.bookSlot.title,
      desc: t.quickActions.bookSlot.desc,
      color: "bg-orange-50 text-orange-700 border-orange-200",
    },
    {
      href: "/login",
      icon: Sparkles,
      title: t.landingQuickActions.cropQuality.title,
      desc: t.landingQuickActions.cropQuality.desc,
      color: "bg-blue-50 text-blue-700 border-blue-200",
    },
    {
      href: "/login",
      icon: IndianRupee,
      title: t.landingQuickActions.trackPayment.title,
      desc: t.landingQuickActions.trackPayment.desc,
      color: "bg-purple-50 text-purple-700 border-purple-200",
    },
    {
      href: "/login",
      icon: Ticket,
      title: t.quickActions.trackQueue.title,
      desc: t.quickActions.trackQueue.desc,
      color: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
  ];

  return (
    <section className="py-8">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <h2 className="text-xl font-bold text-ks-green-deep sm:text-2xl">
          {t.landingQuickActions.heading}
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {actions.map((act) => (
            <Link
              key={act.title}
              href={act.href}
              className="group relative flex flex-col justify-between rounded-3xl border border-black/5 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border ${act.color}`}>
                  <act.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-bold text-ks-text group-hover:text-ks-green-deep">
                  {act.title}
                </h3>
                <p className="mt-1 text-xs text-ks-text/65 leading-relaxed">{act.desc}</p>
              </div>

              <div className="mt-4 flex items-center justify-end">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ks-bg text-ks-text/60 group-hover:bg-ks-green-deep group-hover:text-white transition">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
