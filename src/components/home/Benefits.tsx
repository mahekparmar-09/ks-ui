"use client";

import { Clock, ShieldCheck, Bell, Globe } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

const BENEFIT_ICONS = [Clock, ShieldCheck, Bell, Globe];

export default function Benefits() {
  const { t } = useLanguage();

  return (
    <section className="py-12 md:py-16 bg-white/40 border-t border-black/5">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl font-extrabold text-ks-green-deep sm:text-3xl">
            {t.benefits.heading}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.benefits.items.map((item, idx) => {
            const Icon = BENEFIT_ICONS[idx % BENEFIT_ICONS.length];
            return (
              <div
                key={item.title}
                className="rounded-3xl border border-black/5 bg-white p-6 shadow-xs space-y-3"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-ks-gold-soft text-ks-green-deep">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-ks-text">{item.title}</h3>
                <p className="text-xs leading-relaxed text-ks-text/65">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
