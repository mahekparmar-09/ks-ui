"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { Wheat, Sparkles, ShieldCheck, CheckCircle2 } from "lucide-react";
import Logo from "@/components/common/Logo";
import LanguageSelector from "@/components/common/LanguageSelector";
import { useLanguage } from "@/i18n/LanguageContext";

interface AuthCardLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  badge?: string;
  bannerTitle?: string;
  bannerSubtitle?: string;
}

export default function AuthCardLayout({
  children,
  title,
  subtitle,
  badge,
  bannerTitle,
  bannerSubtitle,
}: AuthCardLayoutProps) {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-ks-bg flex flex-col justify-between">
      {/* Top Header */}
      <header className="border-b border-black/5 bg-white/80 backdrop-blur sticky top-0 z-30">
        <div className="mx-auto max-w-[1280px] px-4 py-3 sm:px-6 flex items-center justify-between">
          <Logo href="/" />
          <div className="flex items-center gap-2">
            <LanguageSelector />
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-10">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Decorative/Trust Panel on Desktop */}
          <div className="hidden lg:flex lg:col-span-5 flex-col justify-between rounded-3xl bg-ks-green-deep p-8 text-white shadow-lg min-h-[500px]">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-ks-gold">
                <Wheat className="h-3.5 w-3.5" />
                <span>{language === "hi" ? "किसानसेतु डिजिटल सेवा" : "KisanSetu Farmer Portal"}</span>
              </div>
              <h2 className="text-2xl font-black leading-tight text-white">
                {bannerTitle || (language === "hi" ? "सरल खरीद। कम प्रतीक्षा।" : "Smart Procurement for Every Farmer.")}
              </h2>
              <p className="text-xs leading-relaxed text-white/80">
                {bannerSubtitle ||
                  (language === "hi"
                    ? "स्लॉट बुक करें, डिजिटल टोकन प्राप्त करें, और अपनी उपज व भुगतान की लाइव स्थिति ट्रैक करें।"
                    : "Book slots, receive instant digital tokens, track live queues, and stay updated on produce payments.")}
              </p>
            </div>

            {/* Trust Highlights */}
            <div className="space-y-3 pt-6 border-t border-white/10 text-xs">
              <div className="flex items-center gap-2.5 text-white/90">
                <CheckCircle2 className="h-4 w-4 text-ks-gold shrink-0" />
                <span>{language === "hi" ? "सुरक्षित मोबाइल OTP सत्यापन" : "Secure mobile OTP verification"}</span>
              </div>
              <div className="flex items-center gap-2.5 text-white/90">
                <CheckCircle2 className="h-4 w-4 text-ks-gold shrink-0" />
                <span>{language === "hi" ? "पारदर्शी खरीद व तौल ट्रैकिंग" : "Transparent weighment & acceptance"}</span>
              </div>
              <div className="flex items-center gap-2.5 text-white/90">
                <CheckCircle2 className="h-4 w-4 text-ks-gold shrink-0" />
                <span>{language === "hi" ? "हिंदी और अंग्रेजी में पूर्ण सुविधा" : "Full Hindi & English language support"}</span>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between text-[11px] text-white/60 border-t border-white/10">
              <span className="flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
                {language === "hi" ? "विश्वसनीय किसान सेवा" : "Verified Farmer Service"}
              </span>
              <span>KisanSetu · 2026</span>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-black/5 bg-white p-6 sm:p-8 shadow-sm">
              {(title || badge) && (
                <div className="mb-6 space-y-1">
                  {badge && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-ks-gold-soft px-3 py-1 text-xs font-bold text-ks-green-deep mb-2">
                      <Sparkles className="h-3 w-3 text-ks-gold" />
                      {badge}
                    </span>
                  )}
                  {title && <h1 className="text-2xl sm:text-3xl font-extrabold text-ks-green-deep">{title}</h1>}
                  {subtitle && <p className="text-sm text-ks-text/65 leading-relaxed">{subtitle}</p>}
                </div>
              )}

              {children}
            </div>
          </div>
        </div>
      </main>

      {/* Simple Accessible Footer */}
      <footer className="border-t border-black/5 bg-white py-4 text-center text-xs text-ks-text/50">
        <div className="mx-auto max-w-[1280px] px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 KisanSetu. {language === "hi" ? "सर्वाधिकार सुरक्षित।" : "All rights reserved."}</span>
          <div className="flex items-center gap-4 text-ks-text/60">
            <Link href="/help" className="hover:text-ks-green-deep hover:underline">
              {language === "hi" ? "सहायता एवं समर्थन" : "Help & Support"}
            </Link>
            <Link href="/help" className="hover:text-ks-green-deep hover:underline">
              {language === "hi" ? "गोपनीयता नीति" : "Privacy Policy"}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
