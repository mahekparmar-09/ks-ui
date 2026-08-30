"use client";

import { useEffect, useRef, useState } from "react";
import { RefreshCw, Edit2 } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

interface OTPInputProps {
  mobileNumber: string;
  value: string;
  onChange: (otp: string) => void;
  onVerify: () => void;
  onChangeNumber: () => void;
  onResendOtp: () => void;
  error?: string;
  isVerifying?: boolean;
}

export default function OTPInput({
  mobileNumber,
  value,
  onChange,
  onVerify,
  onChangeNumber,
  onResendOtp,
  error,
  isVerifying = false,
}: OTPInputProps) {
  const { t, language } = useLanguage();
  const [timer, setTimer] = useState(30);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // 30s Countdown timer
  useEffect(() => {
    if (timer <= 0) return;
    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const handleResend = () => {
    if (timer > 0) return;
    setTimer(30);
    onChange("");
    onResendOtp();
    inputRefs.current[0]?.focus();
  };

  const handleBoxChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value.replace(/\D/g, "");
    if (!rawVal) {
      // Clear current digit
      const currentDigits = value.split("");
      currentDigits[index] = "";
      onChange(currentDigits.join(""));
      return;
    }

    const lastDigit = rawVal.slice(-1);
    const digits = (value + "      ").slice(0, 6).split("");
    digits[index] = lastDigit;
    const newOtp = digits.join("").trim();
    onChange(newOtp);

    // Auto advance focus to next box
    if (index < 5 && lastDigit) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      if (!value[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    } else if (e.key === "Enter" && value.length === 6) {
      e.preventDefault();
      onVerify();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (pastedData) {
      onChange(pastedData);
      const nextIndex = Math.min(pastedData.length, 5);
      inputRefs.current[nextIndex]?.focus();
    }
  };

  // Formatted mobile string for display
  const formattedMobile =
    mobileNumber.length === 10
      ? `+91 ${mobileNumber.slice(0, 5)} ${mobileNumber.slice(5)}`
      : `+91 ${mobileNumber}`;

  return (
    <div className="space-y-6">
      {/* Subheader with phone number and change button */}
      <div className="rounded-2xl bg-ks-gold-soft/70 border border-ks-gold/30 p-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-semibold text-ks-text/60">{t.auth.login.otpSubheading}</span>
            <p className="text-sm font-extrabold text-ks-green-deep">{formattedMobile}</p>
          </div>
          <button
            type="button"
            onClick={onChangeNumber}
            className="inline-flex items-center gap-1 text-xs font-bold text-ks-green-deep hover:underline"
          >
            <Edit2 className="h-3 w-3" />
            {t.auth.login.changeNumber}
          </button>
        </div>
      </div>

      {/* 6-box input */}
      <div className="space-y-3">
        <label className="block text-xs font-bold uppercase tracking-wider text-ks-text/70 text-center sm:text-left">
          {t.auth.login.otpLabel} <span className="text-red-500">*</span>
        </label>

        <div className="flex items-center justify-between gap-2 sm:gap-3" onPaste={handlePaste}>
          {[0, 1, 2, 3, 4, 5].map((index) => {
            const digit = value[index] || "";
            const isFilled = Boolean(digit);

            return (
              <input
                key={index}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="tel"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={1}
                value={digit}
                onChange={(e) => handleBoxChange(index, e)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                autoFocus={index === 0}
                className={`h-12 w-10 sm:h-14 sm:w-12 rounded-2xl border text-center text-xl sm:text-2xl font-black transition ${
                  error
                    ? "border-red-500 bg-red-50/50 text-red-700"
                    : isFilled
                    ? "border-ks-green-deep bg-ks-green-deep/5 text-ks-green-deep ring-1 ring-ks-green-deep"
                    : "border-black/15 bg-white text-ks-text focus:border-ks-green-deep focus:ring-2 focus:ring-ks-green-deep/10"
                }`}
                aria-label={`OTP Digit ${index + 1}`}
              />
            );
          })}
        </div>

        {error && (
          <p className="text-xs font-semibold text-red-600 text-center sm:text-left">
            {error}
          </p>
        )}

        <p className="text-[11px] text-ks-text/50 italic text-center sm:text-left">
          {t.auth.login.demoOtpHint}
        </p>
      </div>

      {/* Resend OTP Timer & Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-black/5 pt-4">
        {timer > 0 ? (
          <span className="text-xs font-medium text-ks-text/60">
            {t.auth.login.resendIn.replace("{time}", timer.toString())}
          </span>
        ) : (
          <button
            type="button"
            onClick={handleResend}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-ks-green-deep hover:underline"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            {t.auth.login.resendOtp}
          </button>
        )}

        <button
          type="button"
          onClick={onChangeNumber}
          className="text-xs font-medium text-ks-text/60 hover:text-ks-text underline"
        >
          {language === "hi" ? "दूसरा नंबर उपयोग करें" : "Use different mobile number"}
        </button>
      </div>
    </div>
  );
}
