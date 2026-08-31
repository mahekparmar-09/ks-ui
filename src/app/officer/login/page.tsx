"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ShieldCheck, UserCheck, KeyRound, Building2 } from "lucide-react";
import AuthCardLayout from "@/components/auth/AuthCardLayout";
import Button from "@/components/common/Button";
import { useLanguage } from "@/i18n/LanguageContext";

export default function OfficerLoginPage() {
  const router = useRouter();
  const { language } = useLanguage();
  const isHi = language === "hi";

  const [officerId, setOfficerId] = useState("OFF-NSK-0042");
  const [centreCode, setCentreCode] = useState("MH-NSK-01");
  const [pin, setPin] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!officerId.trim()) {
      setError(isHi ? "कृपया अधिकारी आईडी दर्ज करें।" : "Please enter your Officer ID.");
      return;
    }
    if (!pin || pin.length < 4) {
      setError(isHi ? "कृपया 4-अंकीय सुरक्षा पिन दर्ज करें।" : "Please enter your 4-digit security PIN.");
      return;
    }

    setError(null);
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      // Store session info
      if (typeof window !== "undefined") {
        window.localStorage.setItem(
          "kisansetu-officer-auth",
          JSON.stringify({
            officerId: officerId.trim(),
            name: "Ramesh Patil",
            centre: "Nashik Procurement Centre",
            authenticated: true,
            loginTime: new Date().toISOString(),
          })
        );
      }
      router.push("/officer");
    }, 600);
  };

  return (
    <AuthCardLayout
      badge={isHi ? "खरीद केंद्र अधिकारी" : "Procurement Officer"}
      title={isHi ? "अधिकारी लॉगिन" : "Officer Login"}
      subtitle={
        isHi
          ? "मंडियों और खरीद केंद्रों के संचालन और प्रबंधन के लिए अधिकृत लॉगिन।"
          : "Authorized portal login for Mandi procurement officers and operators."
      }
      bannerTitle={isHi ? "मंडी खरीद प्रबंधन केंद्र" : "Mandi Procurement Center"}
      bannerSubtitle={
        isHi
          ? "टोकन कतार, वजन रिकॉर्डिंग, गुणवत्ता सत्यापन और डीबीटी भुगतान का नियंत्रण।"
          : "Real-time queue dispatch, weighing scale synchronization, quality inspection and DBT approval."
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-xs font-semibold text-rose-700">
            {error}
          </div>
        )}

        <div>
          <label className="text-xs font-bold text-ks-text block mb-1.5 flex items-center gap-1.5">
            <UserCheck className="h-3.5 w-3.5 text-ks-green-deep" />
            <span>{isHi ? "अधिकारी आईडी / कोड" : "Officer ID / Employee Code"}</span>
          </label>
          <input
            type="text"
            value={officerId}
            onChange={(e) => setOfficerId(e.target.value)}
            placeholder="e.g. OFF-NSK-0042"
            className="w-full rounded-2xl border border-black/10 bg-ks-bg/60 px-4 py-3 text-sm font-semibold text-ks-text focus:border-ks-green-deep focus:bg-white focus:outline-none transition"
            required
          />
        </div>

        <div>
          <label className="text-xs font-bold text-ks-text block mb-1.5 flex items-center gap-1.5">
            <Building2 className="h-3.5 w-3.5 text-ks-green-deep" />
            <span>{isHi ? "खरीद केंद्र" : "Assigned Procurement Centre"}</span>
          </label>
          <select
            value={centreCode}
            onChange={(e) => setCentreCode(e.target.value)}
            className="w-full rounded-2xl border border-black/10 bg-ks-bg/60 px-4 py-3 text-sm font-semibold text-ks-text focus:border-ks-green-deep focus:bg-white focus:outline-none transition"
          >
            <option value="MH-NSK-01">Nashik Procurement Centre (MH)</option>
            <option value="MH-DND-02">Dindori Mandi Counter #2 (MH)</option>
            <option value="HAR-KRN-04">APMC Mandi Karnal Yard #4 (HR)</option>
            <option value="PB-LDH-01">Ludhiana Grain Market #1 (PB)</option>
          </select>
        </div>

        <div>
          <label className="text-xs font-bold text-ks-text block mb-1.5 flex items-center gap-1.5">
            <KeyRound className="h-3.5 w-3.5 text-ks-green-deep" />
            <span>{isHi ? "सुरक्षा पिन (4-अंक)" : "Security PIN (4 digits)"}</span>
          </label>
          <input
            type="password"
            maxLength={6}
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            placeholder="••••"
            className="w-full rounded-2xl border border-black/10 bg-ks-bg/60 px-4 py-3 text-sm font-semibold text-ks-text focus:border-ks-green-deep focus:bg-white focus:outline-none tracking-widest transition"
            required
          />
          <p className="text-[11px] text-ks-text/50 mt-1">
            {isHi ? "डेमो पिन: कोई भी 4 अंक दर्ज करें (उदा. 1234)" : "Demo PIN: Enter any 4 digits (e.g. 1234)"}
          </p>
        </div>

        <Button
          type="submit"
          variant="primary"
          fullWidth
          disabled={isSubmitting}
          className="!py-4 text-base font-bold shadow-md"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              {isHi ? "सत्यापन हो रहा है..." : "Authenticating..."}
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              {isHi ? "अधिकारी डैशबोर्ड खोलें" : "Access Officer Dashboard"}
              <ArrowRight className="h-4 w-4" />
            </span>
          )}
        </Button>

        {/* Farmer portal return pathway */}
        <div className="border-t border-black/5 pt-4 text-center space-y-2">
          <p className="text-xs text-ks-text/60">
            {isHi ? "क्या आप किसान हैं?" : "Are you a farmer looking to book a slot?"}
          </p>
          <Link
            href="/login"
            className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-ks-green-deep hover:underline"
          >
            <span>{isHi ? "← किसान पोर्टल / लॉगिन पर वापस जाएं" : "← Switch to Farmer Portal Login"}</span>
          </Link>
        </div>

        <div className="rounded-2xl bg-amber-50/70 border border-amber-200/60 p-3.5 text-[11px] text-amber-900 flex items-start gap-2">
          <ShieldCheck className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
          <span>
            {isHi
              ? "यह पोर्टल केवल राज्य व केंद्र सरकार द्वारा अधिकृत खरीद अधिकारियों के लिए है।"
              : "This interface is restricted to authorized Government Procurement Officers and Mandi Operators."}
          </span>
        </div>
      </form>
    </AuthCardLayout>
  );
}
