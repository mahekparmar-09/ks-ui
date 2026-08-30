"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  UserCheck,
  MapPin,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Navigation,
  CalendarCheck,
  Ticket,
  Sprout,
  IndianRupee,
  Shield,
  FileText,
  User,
  HelpCircle,
} from "lucide-react";
import AuthCardLayout from "@/components/auth/AuthCardLayout";
import MobileNumberInput from "@/components/auth/MobileNumberInput";
import OTPInput from "@/components/auth/OTPInput";
import RegistrationProgress, { type RegistrationStep } from "@/components/auth/RegistrationProgress";
import LanguageSelectionCards from "@/components/auth/LanguageSelectionCards";
import Button from "@/components/common/Button";
import { useLanguage } from "@/i18n/LanguageContext";
import type { Language } from "@/i18n/types";

interface RegistrationData {
  mobile: string;
  isMobileVerified: boolean;
  name: string;
  guardianName: string;
  village: string;
  tehsil: string;
  district: string;
  state: string;
  language: Language;
  consentTerms: boolean;
  consentProcurement: boolean;
}

const INITIAL_DATA: RegistrationData = {
  mobile: "",
  isMobileVerified: false,
  name: "",
  guardianName: "",
  village: "",
  tehsil: "",
  district: "",
  state: "Maharashtra",
  language: "hi",
  consentTerms: true,
  consentProcurement: true,
};

export default function RegisterPage() {
  const router = useRouter();
  const { t, language, setLanguage } = useLanguage();

  const [step, setStep] = useState<RegistrationStep>("basic");
  const [data, setData] = useState<RegistrationData>({
    ...INITIAL_DATA,
    language: language || "hi",
  });

  // Mobile & OTP state for step 0 / phone verification
  const [mobileInput, setMobileInput] = useState("");
  const [otpInput, setOtpInput] = useState("");
  const [isVerifyingPhone, setIsVerifyingPhone] = useState(false);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [phoneError, setPhoneError] = useState<string | undefined>(undefined);
  const [otpError, setOtpError] = useState<string | undefined>(undefined);

  // Form field errors
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLocating, setIsLocating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Send OTP handler
  const handleSendPhoneOtp = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!mobileInput || mobileInput.length !== 10) {
      setPhoneError(t.auth.login.invalidMobile);
      return;
    }
    setPhoneError(undefined);
    setIsVerifyingPhone(true);
    setTimeout(() => {
      setIsVerifyingPhone(false);
      setIsOtpSent(true);
      setOtpInput("");
      setOtpError(undefined);
    }, 500);
  };

  // Verify OTP handler
  const handleVerifyPhoneOtp = () => {
    if (otpInput.length !== 6) {
      setOtpError(t.auth.login.invalidOtp);
      return;
    }
    setData((prev) => ({
      ...prev,
      mobile: mobileInput,
      isMobileVerified: true,
    }));
    setIsOtpSent(false);
    setStep("basic");
  };

  // Validate Step 1 (Basic)
  const validateBasic = (): boolean => {
    const errs: Record<string, string> = {};
    if (!data.name.trim()) {
      errs.name = language === "hi" ? "कृपया अपना नाम दर्ज करें" : "Please enter your full name";
    }
    if (!data.guardianName.trim()) {
      errs.guardianName =
        language === "hi" ? "कृपया पिता या अभिभावक का नाम दर्ज करें" : "Please enter guardian's name";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Validate Step 2 (Location)
  const validateLocation = (): boolean => {
    const errs: Record<string, string> = {};
    if (!data.village.trim()) {
      errs.village = language === "hi" ? "कृपया गांव/कस्बे का नाम दर्ज करें" : "Please enter village/town";
    }
    if (!data.tehsil.trim()) {
      errs.tehsil = language === "hi" ? "कृपया तहसील दर्ज करें" : "Please enter tehsil/taluka";
    }
    if (!data.district.trim()) {
      errs.district = language === "hi" ? "कृपया जिला दर्ज करें" : "Please enter district";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // "Use My Location" handler
  const handleUseMyLocation = () => {
    setIsLocating(true);
    setTimeout(() => {
      setData((prev) => ({
        ...prev,
        village: "Dindori",
        tehsil: "Dindori",
        district: "Nashik",
        state: "Maharashtra",
      }));
      setErrors({});
      setIsLocating(false);
    }, 600);
  };

  // Navigation handlers
  const handleNext = () => {
    if (step === "basic") {
      if (validateBasic()) setStep("location");
    } else if (step === "location") {
      if (validateLocation()) setStep("language");
    } else if (step === "language") {
      setStep("consent");
    } else if (step === "consent") {
      handleSubmitProfile();
    }
  };

  const handleBack = () => {
    if (step === "location") setStep("basic");
    else if (step === "language") setStep("location");
    else if (step === "consent") setStep("language");
  };

  const handleSubmitProfile = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      // Persist created profile
      if (typeof window !== "undefined") {
        const profilePayload = {
          name: data.name,
          guardianName: data.guardianName,
          mobile: data.mobile,
          village: data.village,
          tehsil: data.tehsil,
          district: data.district,
          state: data.state,
          preferredLanguage: data.language,
          notifications: {
            bookingUpdates: true,
            queueUpdates: true,
            procurementUpdates: true,
            paymentUpdates: true,
          },
          accessibility: {
            largerText: false,
            highContrast: false,
            reducedMotion: false,
          },
        };
        // Save profile data
        window.localStorage.setItem(
          "kisansetu-profile-data",
          JSON.stringify(profilePayload)
        );
        // Also mark user as authenticated (same key login uses)
        window.localStorage.setItem(
          "kisansetu-farmer-auth",
          JSON.stringify({ mobile: data.mobile, verified: true })
        );
      }
      setStep("success");
    }, 800);
  };

  // If mobile is not yet provided / verified, show quick phone verification first
  if (!data.isMobileVerified) {
    return (
      <AuthCardLayout
        badge={language === "hi" ? "नया किसान पंजीकरण" : "New Farmer Registration"}
        title={isOtpSent ? t.auth.login.otpHeading : t.auth.register.heading}
        subtitle={
          isOtpSent
            ? `${t.auth.login.otpSubheading} +91 ${mobileInput}`
            : t.auth.register.subheading
        }
      >
        {!isOtpSent ? (
          <form onSubmit={handleSendPhoneOtp} className="space-y-6">
            <MobileNumberInput
              value={mobileInput}
              onChange={(val) => {
                setMobileInput(val);
                if (phoneError) setPhoneError(undefined);
              }}
              error={phoneError}
              autoFocus
            />

            <Button
              type="submit"
              variant="primary"
              fullWidth
              disabled={isVerifyingPhone || mobileInput.length < 10}
              className="!py-4 text-base font-bold shadow-md"
            >
              {isVerifyingPhone ? (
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

            <div className="border-t border-black/5 pt-6 text-center">
              <p className="text-xs text-ks-text/60">{t.auth.register.haveAccount}</p>
              <Link
                href="/login"
                className="mt-2 inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-bold text-ks-green-deep hover:underline"
              >
                <User className="h-4 w-4" />
                {t.auth.register.loginLink}
              </Link>
            </div>
          </form>
        ) : (
          <div className="space-y-6">
            <OTPInput
              mobileNumber={mobileInput}
              value={otpInput}
              onChange={(val) => {
                setOtpInput(val);
                if (otpError) setOtpError(undefined);
              }}
              onVerify={handleVerifyPhoneOtp}
              onChangeNumber={() => setIsOtpSent(false)}
              onResendOtp={() => {}}
              error={otpError}
            />

            <Button
              type="button"
              onClick={handleVerifyPhoneOtp}
              variant="primary"
              fullWidth
              disabled={otpInput.length !== 6}
              className="!py-4 text-base font-bold shadow-md"
            >
              <span className="flex items-center justify-center gap-2">
                <CheckCircle2 className="h-5 w-5" />
                {t.auth.register.continue}
              </span>
            </Button>
          </div>
        )}
      </AuthCardLayout>
    );
  }

  // Multi-step Registration form
  return (
    <AuthCardLayout
      badge={language === "hi" ? "किसान प्रोफ़ाइल सेटअप" : "Farmer Profile Setup"}
      title={
        step === "success"
          ? t.auth.register.successHeading
          : step === "language"
          ? t.auth.register.preferredLanguage
          : step === "consent"
          ? t.auth.register.consentHeading
          : t.auth.register.heading
      }
      subtitle={
        step === "success"
          ? t.auth.register.successSubheading
          : step === "language"
          ? t.auth.register.languageSubtitle
          : step === "consent"
          ? t.auth.register.consentSubtitle
          : t.auth.register.subheading
      }
    >
      <RegistrationProgress currentStep={step} />

      {/* STEP 1: Basic Details */}
      {step === "basic" && (
        <div className="space-y-5">
          {/* Verified Mobile Display */}
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-semibold text-emerald-800 uppercase tracking-wider">
                {t.auth.register.mobile}
              </span>
              <p className="text-sm font-extrabold text-ks-green-deep">
                +91 {data.mobile.slice(0, 5)} {data.mobile.slice(5)}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white shadow-2xs">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {t.auth.register.verified}
            </span>
          </div>

          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-ks-text/70">
              {t.auth.register.name} <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={data.name}
              onChange={(e) => setData({ ...data, name: e.target.value })}
              placeholder={t.auth.register.namePlaceholder}
              className={`w-full rounded-2xl border bg-white px-4 py-3.5 text-sm sm:text-base font-semibold text-ks-text focus:outline-none ${
                errors.name
                  ? "border-red-500 ring-2 ring-red-100"
                  : "border-black/15 focus:border-ks-green-deep focus:ring-2 focus:ring-ks-green-deep/10"
              }`}
            />
            {errors.name && <p className="text-xs font-semibold text-red-600">{errors.name}</p>}
          </div>

          {/* Father / Guardian Name */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-ks-text/70">
              {t.auth.register.guardianName} <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={data.guardianName}
              onChange={(e) => setData({ ...data, guardianName: e.target.value })}
              placeholder={t.auth.register.guardianPlaceholder}
              className={`w-full rounded-2xl border bg-white px-4 py-3.5 text-sm sm:text-base font-semibold text-ks-text focus:outline-none ${
                errors.guardianName
                  ? "border-red-500 ring-2 ring-red-100"
                  : "border-black/15 focus:border-ks-green-deep focus:ring-2 focus:ring-ks-green-deep/10"
              }`}
            />
            {errors.guardianName && (
              <p className="text-xs font-semibold text-red-600">{errors.guardianName}</p>
            )}
          </div>

          <div className="pt-4">
            <Button
              type="button"
              onClick={handleNext}
              variant="primary"
              fullWidth
              className="!py-4 text-base font-bold shadow-md"
            >
              <span className="flex items-center justify-center gap-2">
                {t.auth.register.continue}
                <ArrowRight className="h-4 w-4" />
              </span>
            </Button>
          </div>
        </div>
      )}

      {/* STEP 2: Location */}
      {step === "location" && (
        <div className="space-y-5">
          {/* Use My Location Shortcut */}
          <button
            type="button"
            onClick={handleUseMyLocation}
            disabled={isLocating}
            className="flex items-center justify-center gap-2 rounded-2xl border border-ks-green-deep/20 bg-ks-gold-soft/70 px-4 py-3 text-xs sm:text-sm font-bold text-ks-green-deep hover:bg-ks-gold-soft transition w-full shadow-2xs"
          >
            <Navigation className={`h-4 w-4 ${isLocating ? "animate-spin" : ""}`} />
            {isLocating ? t.auth.register.locating : t.auth.register.useMyLocation}
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Village */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-ks-text/70">
                {t.auth.register.village} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={data.village}
                onChange={(e) => setData({ ...data, village: e.target.value })}
                placeholder={t.auth.register.villagePlaceholder}
                className={`w-full rounded-2xl border bg-white px-4 py-3 text-sm font-semibold text-ks-text focus:outline-none ${
                  errors.village ? "border-red-500" : "border-black/15 focus:border-ks-green-deep"
                }`}
              />
              {errors.village && <p className="text-xs font-semibold text-red-600">{errors.village}</p>}
            </div>

            {/* Tehsil */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-ks-text/70">
                {t.auth.register.tehsil} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={data.tehsil}
                onChange={(e) => setData({ ...data, tehsil: e.target.value })}
                placeholder={t.auth.register.tehsilPlaceholder}
                className={`w-full rounded-2xl border bg-white px-4 py-3 text-sm font-semibold text-ks-text focus:outline-none ${
                  errors.tehsil ? "border-red-500" : "border-black/15 focus:border-ks-green-deep"
                }`}
              />
              {errors.tehsil && <p className="text-xs font-semibold text-red-600">{errors.tehsil}</p>}
            </div>

            {/* District */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-ks-text/70">
                {t.auth.register.district} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={data.district}
                onChange={(e) => setData({ ...data, district: e.target.value })}
                placeholder={t.auth.register.districtPlaceholder}
                className={`w-full rounded-2xl border bg-white px-4 py-3 text-sm font-semibold text-ks-text focus:outline-none ${
                  errors.district ? "border-red-500" : "border-black/15 focus:border-ks-green-deep"
                }`}
              />
              {errors.district && (
                <p className="text-xs font-semibold text-red-600">{errors.district}</p>
              )}
            </div>

            {/* State */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-ks-text/70">
                {t.auth.register.state} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={data.state}
                onChange={(e) => setData({ ...data, state: e.target.value })}
                placeholder={t.auth.register.statePlaceholder}
                className="w-full rounded-2xl border border-black/15 bg-white px-4 py-3 text-sm font-semibold text-ks-text focus:border-ks-green-deep focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 pt-4">
            <Button type="button" onClick={handleBack} variant="secondary" className="!py-3.5 px-6">
              <ArrowLeft className="h-4 w-4" />
              {t.auth.register.back}
            </Button>
            <Button
              type="button"
              onClick={handleNext}
              variant="primary"
              fullWidth
              className="!py-3.5 text-base font-bold shadow-md"
            >
              <span className="flex items-center justify-center gap-2">
                {t.auth.register.continue}
                <ArrowRight className="h-4 w-4" />
              </span>
            </Button>
          </div>
        </div>
      )}

      {/* STEP 3: Language */}
      {step === "language" && (
        <div className="space-y-6">
          <LanguageSelectionCards
            selectedLanguage={data.language}
            onSelect={(lang) => {
              setData({ ...data, language: lang });
              setLanguage(lang);
            }}
          />

          <div className="flex items-center gap-3 pt-4">
            <Button type="button" onClick={handleBack} variant="secondary" className="!py-3.5 px-6">
              <ArrowLeft className="h-4 w-4" />
              {t.auth.register.back}
            </Button>
            <Button
              type="button"
              onClick={handleNext}
              variant="primary"
              fullWidth
              className="!py-3.5 text-base font-bold shadow-md"
            >
              <span className="flex items-center justify-center gap-2">
                {t.auth.register.continue}
                <ArrowRight className="h-4 w-4" />
              </span>
            </Button>
          </div>
        </div>
      )}

      {/* STEP 4: Consent */}
      {step === "consent" && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-black/5 bg-ks-bg/50 p-5 space-y-4">
            <label className="flex items-start gap-3 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={data.consentTerms}
                onChange={(e) => setData({ ...data, consentTerms: e.target.checked })}
                className="mt-1 h-4 w-4 rounded border-black/20 text-ks-green-deep accent-ks-green-deep focus:ring-ks-green-deep"
              />
              <span className="text-xs sm:text-sm text-ks-text leading-relaxed">
                {t.auth.register.consentTerms}{" "}
                <Link href="/help" className="text-ks-green-deep font-bold hover:underline">
                  {t.auth.register.termsLink}
                </Link>
                .
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={data.consentProcurement}
                onChange={(e) => setData({ ...data, consentProcurement: e.target.checked })}
                className="mt-1 h-4 w-4 rounded border-black/20 text-ks-green-deep accent-ks-green-deep focus:ring-ks-green-deep"
              />
              <span className="text-xs sm:text-sm text-ks-text leading-relaxed">
                {t.auth.register.consentProcurement}{" "}
                <Link href="/help" className="text-ks-green-deep font-bold hover:underline">
                  {t.auth.register.privacyLink}
                </Link>
                .
              </span>
            </label>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <Button type="button" onClick={handleBack} variant="secondary" className="!py-3.5 px-6">
              <ArrowLeft className="h-4 w-4" />
              {t.auth.register.back}
            </Button>
            <Button
              type="button"
              onClick={handleNext}
              disabled={isSubmitting || !data.consentTerms || !data.consentProcurement}
              variant="primary"
              fullWidth
              className="!py-4 text-base font-bold shadow-md"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  {t.auth.register.submitting}
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <CheckCircle2 className="h-5 w-5" />
                  {t.auth.register.submit}
                </span>
              )}
            </Button>
          </div>
        </div>
      )}

      {/* STEP 5: Success Screen */}
      {step === "success" && (
        <div className="text-center space-y-6">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 shadow-xs">
            <CheckCircle2 className="h-10 w-10" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
            <div className="rounded-2xl border border-black/5 bg-ks-bg p-4 space-y-1">
              <div className="flex items-center gap-2 text-ks-green-deep font-bold text-xs">
                <CalendarCheck className="h-4 w-4" />
                <span>{t.auth.register.benefits[0].title}</span>
              </div>
              <p className="text-[11px] text-ks-text/65">{t.auth.register.benefits[0].desc}</p>
            </div>

            <div className="rounded-2xl border border-black/5 bg-ks-bg p-4 space-y-1">
              <div className="flex items-center gap-2 text-ks-green-deep font-bold text-xs">
                <Ticket className="h-4 w-4 text-ks-gold" />
                <span>{t.auth.register.benefits[1].title}</span>
              </div>
              <p className="text-[11px] text-ks-text/65">{t.auth.register.benefits[1].desc}</p>
            </div>

            <div className="rounded-2xl border border-black/5 bg-ks-bg p-4 space-y-1">
              <div className="flex items-center gap-2 text-ks-green-deep font-bold text-xs">
                <Sprout className="h-4 w-4 text-emerald-600" />
                <span>{t.auth.register.benefits[2].title}</span>
              </div>
              <p className="text-[11px] text-ks-text/65">{t.auth.register.benefits[2].desc}</p>
            </div>

            <div className="rounded-2xl border border-black/5 bg-ks-bg p-4 space-y-1">
              <div className="flex items-center gap-2 text-ks-green-deep font-bold text-xs">
                <IndianRupee className="h-4 w-4 text-purple-600" />
                <span>{t.auth.register.benefits[3].title}</span>
              </div>
              <p className="text-[11px] text-ks-text/65">{t.auth.register.benefits[3].desc}</p>
            </div>
          </div>

          <div className="pt-2">
            <Button
              href="/dashboard"
              variant="primary"
              fullWidth
              className="!py-4 text-base font-bold shadow-md"
            >
              <span className="flex items-center justify-center gap-2">
                {t.auth.register.goToDashboard}
                <ArrowRight className="h-4 w-4" />
              </span>
            </Button>
          </div>
        </div>
      )}
    </AuthCardLayout>
  );
}
