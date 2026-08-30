"use client";

import { useLanguage } from "@/i18n/LanguageContext";

export default function HowItWorks() {
  const { t } = useLanguage();

  return (
    <section id="how-it-works" className="py-12 md:py-16">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl font-extrabold text-ks-green-deep sm:text-3xl">
            {t.howItWorks.heading}
          </h2>
          <p className="mt-2 text-sm text-ks-text/70">{t.howItWorks.subheading}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.howItWorks.steps.map((step, idx) => (
            <div
              key={step.title}
              className="relative rounded-3xl border border-black/5 bg-white p-6 shadow-xs"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-ks-green-deep text-white font-extrabold text-sm">
                  {idx + 1}
                </span>
                <div className="h-0.5 flex-1 bg-ks-gold-soft rounded-full" />
              </div>
              <h3 className="mt-5 text-base font-bold text-ks-text">{step.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-ks-text/65">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
