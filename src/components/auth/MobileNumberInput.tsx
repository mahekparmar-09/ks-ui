"use client";

import { Smartphone } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

interface MobileNumberInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
  autoFocus?: boolean;
}

export default function MobileNumberInput({
  value,
  onChange,
  error,
  disabled = false,
  autoFocus = false,
}: MobileNumberInputProps) {
  const { t } = useLanguage();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Only allow numeric digits up to 10 characters
    const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, 10);
    onChange(digitsOnly);
  };

  return (
    <div className="space-y-2">
      <label htmlFor="mobile-input" className="block text-xs font-bold uppercase tracking-wider text-ks-text/70">
        {t.auth.login.mobileLabel} <span className="text-red-500">*</span>
      </label>

      <div
        className={`flex items-center rounded-2xl border bg-white px-4 py-3 transition ${
          error
            ? "border-red-500 ring-2 ring-red-100"
            : "border-black/15 focus-within:border-ks-green-deep focus-within:ring-2 focus-within:ring-ks-green-deep/10"
        } ${disabled ? "bg-black/[0.03] opacity-60" : ""}`}
      >
        {/* Country Code Prefix */}
        <div className="flex items-center gap-1.5 border-r border-black/10 pr-3 text-sm font-extrabold text-ks-green-deep select-none">
          <Smartphone className="h-4 w-4 text-ks-gold" aria-hidden="true" />
          <span>+91</span>
        </div>

        {/* Input */}
        <input
          id="mobile-input"
          type="tel"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={10}
          value={value}
          onChange={handleInputChange}
          placeholder={t.auth.login.mobilePlaceholder}
          disabled={disabled}
          autoFocus={autoFocus}
          className="w-full bg-transparent pl-3 text-base sm:text-lg font-bold tracking-wider text-ks-text placeholder:text-ks-text/30 focus:outline-none"
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? "mobile-error" : undefined}
        />

        {value.length === 10 && !error && (
          <span className="text-xs font-bold text-emerald-600 shrink-0">✓ 10/10</span>
        )}
      </div>

      {error && (
        <p id="mobile-error" className="text-xs font-semibold text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
