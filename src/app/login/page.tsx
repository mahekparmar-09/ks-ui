"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Lock, UserPlus, CheckCircle2 } from "lucide-react";
import AuthCardLayout from "@/components/auth/AuthCardLayout";
import MobileNumberInput from "@/components/auth/MobileNumberInput";
import OTPInput from "@/components/auth/OTPInput";
import Button from "@/components/common/Button";
import { useLanguage } from "@/i18n/LanguageContext";

type LoginStage = "mobile" | "otp";

export default function LoginPage() {
  const router = useRouter();
  const { t, language } = useLanguage();

  const [stage, setStage] = useState<LoginStage>("mobile");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [mobileError, setMobileError] = useState<string | undefined>(undefined);
  const [otpError, setOtpError] = useState<string | undefined>(undefined);
  const [isSending, setIsSending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  // Validate Indian 10-digit mobile number
  const validateMobile = (num: string): boolean => {
    if (!num || num.trim() === "") {
      setMobileError(t.auth.login.invalidMobile);
      return false;
    }
    const cleanNum = num.replace(/\D/g, "");
    if (cleanNum.length !== 10) {
      setMobileError(t.auth.login.invalidMobile);
      return false;
    }
    setMobileError(undefined);
    return true;
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateMobile(mobile)) return;

    setIsSending(true);
    setMobileError(undefined);

    // Simulate OTP request
    setTimeout(() => {
      setIsSending(false);
      setStage("otp");
      setOtp("");
      setOtpError(undefined);
    }, 600);
  };

  const handleVerifyOtp = () => {
    if (otp.length !== 6) {
      setOtpError(t.auth.login.invalidOtp);
      return;
    }

    setIsVerifying(true);
    setOtpError(undefined);

    // Simulate verification and login
    setTimeout(() => {
      setIsVerifying(false);
      // Save demo auth state to localStorage
      if (typeof window !== "undefined") {
        window.localStorage.setItem("kisansetu-farmer-auth", JSON.stringify({ mobile, verified: true }));
      }
      router.push("/dashboard");
    }, 700);
  };

  const handleResendOtp = () => {
    setOtpError(undefined);
    // simulated resend
  };

  const handleChangeNumber = () => {
    setStage("mobile");
    setOtp("");
    setOtpError(undefined);
  };

  return (
    <AuthCardLayout
      badge={language === "hi" ? "किसान लॉगिन" : "Farmer Login"}
      title={stage === "mobile" ? t.auth.login.heading : t.auth.login.otpHeading}
      subtitle={stage === "mobile" ? t.auth.login.subheading : undefined}
    >
      {stage === "mobile" ? (
        <form onSubmit={handleSendOtp} className="space-y-6">
          <MobileNumberInput
            value={mobile}
            onChange={(val) => {
              setMobile(val);
              if (mobileError) validateMobile(val);
            }}
            error={mobileError}
            autoFocus
          />

          <Button
            type="submit"
            variant="primary"
            fullWidth
            disabled={isSending || mobile.length < 10}
            className="!py-4 text-base font-bold shadow-md"
          >
            {isSending ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                {t.auth.login.verifying}
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                {t.auth.login.sendOtp}
                <ArrowRight className="h-4 w-4" />
              </span>
            )}
          </Button>

          {/* Quick Registration Pathway */}
          <div className="border-t border-black/5 pt-6 text-center space-y-3">
            <p className="text-xs text-ks-text/60">{t.auth.login.noAccount}</p>
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-ks-green-deep/20 px-6 py-3 text-xs sm:text-sm font-bold text-ks-green-deep hover:bg-ks-gold-soft transition w-full"
            >
              <UserPlus className="h-4 w-4" />
              {t.auth.login.registerLink}
            </Link>
          </div>

          {/* Trust Banner */}
          <div className="rounded-2xl bg-ks-bg/70 p-4 border border-black/5 text-[11px] text-ks-text/60 flex items-start gap-2.5">
            <Lock className="h-4 w-4 text-ks-green-deep shrink-0 mt-0.5" />
            <span>
              {language === "hi"
                ? "यह एक सुरक्षित OTP लॉगिन प्रक्रिया है। आपको कोई पासवर्ड याद रखने की आवश्यकता नहीं है।"
                : "Secure, passwordless login using one-time password (OTP). Fast and protected."}
            </span>
          </div>

          {/* Officer Portal Switcher */}
          <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200/60 p-4 text-center">
            <p className="text-xs font-semibold text-emerald-950 mb-1.5">
              {language === "hi" ? "खरीद केंद्र अधिकारी / ऑपरेटर हैं?" : "Procurement Officer or Centre Operator?"}
            </p>
            <Link
              href="/officer/login"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#176B3A] hover:underline"
            >
              <span>{language === "hi" ? "अधिकारी पोर्टल पर जाएं" : "Go to Officer / Operator Login"}</span>
              <span>→</span>
            </Link>
          </div>
        </form>
      ) : (
        <div className="space-y-6">
          <OTPInput
            mobileNumber={mobile}
            value={otp}
            onChange={(val) => {
              setOtp(val);
              if (otpError) setOtpError(undefined);
            }}
            onVerify={handleVerifyOtp}
            onChangeNumber={handleChangeNumber}
            onResendOtp={handleResendOtp}
            error={otpError}
            isVerifying={isVerifying}
          />

          <Button
            type="button"
            onClick={handleVerifyOtp}
            variant="primary"
            fullWidth
            disabled={isVerifying || otp.length !== 6}
            className="!py-4 text-base font-bold shadow-md"
          >
            {isVerifying ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                {t.auth.login.verifying}
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <CheckCircle2 className="h-5 w-5" />
                {t.auth.login.continueLabel}
              </span>
            )}
          </Button>

          <div className="text-center pt-2">
            <button
              type="button"
              onClick={handleChangeNumber}
              className="text-xs font-semibold text-ks-text/60 hover:text-ks-green-deep"
            >
              ← {t.auth.login.backToLogin}
            </button>
          </div>
        </div>
      )}
    </AuthCardLayout>
  );
}
