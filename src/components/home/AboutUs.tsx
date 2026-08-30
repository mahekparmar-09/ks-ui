"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { Sparkles, ShieldCheck, HeartHandshake } from "lucide-react";

export default function AboutUs() {
  const { t } = useLanguage();

  return (
    <section id="about-us" className="py-16 md:py-24 bg-white/60 border-y border-black/5">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-ks-green-deep bg-ks-gold-soft/50 px-3.5 py-1.5 rounded-full">
                {t.nav.aboutUs}
              </span>
              <h2 className="mt-4 text-3xl font-extrabold text-ks-green-deep sm:text-4xl">
                {t.about.heading}
              </h2>
              <p className="mt-2 text-sm font-semibold text-ks-green-deep/70">
                {t.about.subheading}
              </p>
            </div>
            
            <p className="text-sm leading-relaxed text-ks-text/80">
              {t.about.description1}
            </p>
            
            <p className="text-sm leading-relaxed text-ks-text/80">
              {t.about.description2}
            </p>
          </div>

          {/* Side Features List */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-md space-y-6">
              
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                  <HeartHandshake className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-ks-text">{t.about.feature1Title}</h3>
                  <p className="mt-1 text-xs text-ks-text/65 leading-relaxed">{t.about.feature1Desc}</p>
                </div>
              </div>

              <div className="flex gap-4 border-t border-black/5 pt-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                  <Sparkles className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-ks-text">{t.about.feature2Title}</h3>
                  <p className="mt-1 text-xs text-ks-text/65 leading-relaxed">{t.about.feature2Desc}</p>
                </div>
              </div>

              <div className="flex gap-4 border-t border-black/5 pt-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-purple-50 text-purple-700">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-ks-text">{t.about.feature3Title}</h3>
                  <p className="mt-1 text-xs text-ks-text/65 leading-relaxed">{t.about.feature3Desc}</p>
                </div>
              </div>

            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
