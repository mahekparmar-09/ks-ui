"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, IndianRupee, Globe, Phone } from "lucide-react";
import Button from "@/components/common/Button";
import { useLanguage } from "@/i18n/LanguageContext";

export default function Hero() {
  const { t, language } = useLanguage();
  const isHi = language === "hi";

  return (
    <section className="relative overflow-hidden py-12 md:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Text content */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-ks-green-deep/15 bg-white px-4 py-1.5 text-xs font-semibold text-ks-green-deep shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-ks-gold" aria-hidden="true" />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-ks-green-deep sm:text-4xl lg:text-5xl leading-tight">
              {t.hero.title}
            </h1>

            <p className="text-base text-ks-text/75 sm:text-lg max-w-xl mx-auto lg:mx-0">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Button href="/register" variant="primary" className="w-full sm:w-auto text-base">
                {isHi ? "अभी रजिस्टर करें" : "Register Now"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/login" variant="secondary" className="w-full sm:w-auto text-base">
                {isHi ? "लॉगिन करें" : "Login"}
              </Button>
            </div>
          </div>

          {/* Platform Highlights Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md rounded-3xl border border-black/5 bg-white p-6 shadow-xl space-y-5">
              <div className="flex items-center justify-between border-b border-black/5 pb-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black uppercase tracking-wider text-ks-green-deep">
                    {isHi ? "मंच के लाभ" : "Platform Benefits"}
                  </span>
                </div>
                <span className="rounded-full bg-ks-gold-soft px-2.5 py-0.5 text-xs font-bold text-ks-green-deep">
                  {isHi ? "किसान प्रथम" : "Farmer First"}
                </span>
              </div>

              {/* Highlights List */}
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-ks-text">
                      {isHi ? "एआई फसल मूल्यांकन" : "AI Crop Assessment"}
                    </h4>
                    <p className="text-[11px] text-ks-text/60">
                      {isHi
                        ? "घर बैठे फसल की तस्वीरें अपलोड करें और तुरंत ग्रेड अनुमान प्राप्त करें।"
                        : "Upload crop photos from home and get instant grade estimation."}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-700">
                    <IndianRupee className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-ks-text">
                      {isHi ? "पारदर्शी डीबीटी ट्रैकिंग" : "Transparent DBT Tracking"}
                    </h4>
                    <p className="text-[11px] text-ks-text/60">
                      {isHi
                        ? "सीधे अपने बैंक खाते में अपनी एमएसपी भुगतान हस्तांतरण स्थिति को ट्रैक करें।"
                        : "Track your MSP payment transfer status directly into your bank account."}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                    <Globe className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-ks-text">
                      {isHi ? "बहुभाषी और आवाज" : "Multi-Language Support"}
                    </h4>
                    <p className="text-[11px] text-ks-text/60">
                      {isHi
                        ? "हिंदी, अंग्रेजी या अन्य क्षेत्रीय भाषाओं में एप्लिकेशन का आसानी से उपयोग करें।"
                        : "Use the application in Hindi, English, or regional languages easily."}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-ks-text">
                      {isHi ? "समर्पित हेल्पलाइन सहायता" : "Helpline Support"}
                    </h4>
                    <p className="text-[11px] text-ks-text/60">
                      {isHi
                        ? "आवश्यकता पड़ने पर फोन कॉल और व्हाट्सएप के माध्यम से सहायता प्राप्त करें।"
                        : "Get phone call assistance and WhatsApp support whenever needed."}
                    </p>
                  </div>
                </div>
              </div>

              <Link
                href="/login"
                className="flex items-center justify-center gap-1.5 text-xs font-bold text-ks-green-deep hover:underline pt-2 border-t border-black/5"
              >
                {isHi ? "किसानसेतु पोर्टल तक पहुंचें" : "Access KisanSetu Portal"}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
