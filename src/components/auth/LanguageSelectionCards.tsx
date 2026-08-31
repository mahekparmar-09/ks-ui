"use client";

import { Check, Globe } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import type { Language } from "@/i18n/types";

interface LanguageSelectionCardsProps {
  selectedLanguage: Language;
  onSelect: (lang: Language) => void;
}

export default function LanguageSelectionCards({
  selectedLanguage,
  onSelect,
}: LanguageSelectionCardsProps) {
  const { t } = useLanguage();

  const options: { id: Language; primary: string; secondary: string; script: string }[] = [
    {
      id: "hi",
      primary: "हिन्दी",
      secondary: "हिंदी में उपयोग करें (Use in Hindi)",
      script: "नमस्ते, किसानसेतु में आपका स्वागत है",
    },
    {
      id: "mr",
      primary: "मराठी",
      secondary: "मराठीत वापरा (Use in Marathi)",
      script: "नमस्कार, किसानसेतूमध्ये आपले स्वागत आहे",
    },
    {
      id: "en",
      primary: "English",
      secondary: "Use in English",
      script: "Welcome to KisanSetu Smart Procurement",
    },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {options.map((opt) => {
          const isSelected = selectedLanguage === opt.id;

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelect(opt.id)}
              className={`relative flex flex-col items-start justify-between rounded-2xl border p-5 text-left transition-all ${
                isSelected
                  ? "border-ks-green-deep bg-ks-gold-soft/60 shadow-xs ring-2 ring-ks-green-deep"
                  : "border-black/10 bg-white hover:border-ks-green-deep/30 hover:bg-ks-bg"
              }`}
            >
              <div className="w-full flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xl sm:text-2xl font-black text-ks-green-deep">
                    {opt.primary}
                  </span>
                </div>

                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full transition ${
                    isSelected
                      ? "bg-ks-green-deep text-white"
                      : "border border-black/15 bg-white text-transparent"
                  }`}
                >
                  <Check className="h-3.5 w-3.5" />
                </span>
              </div>

              <p className="mt-2 text-xs font-semibold text-ks-text/75">{opt.secondary}</p>
              <p className="mt-3 text-[11px] text-ks-text/50 border-t border-black/5 pt-2 w-full">
                {opt.script}
              </p>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl bg-ks-bg p-3.5 text-xs text-ks-text/60 flex items-center gap-2">
        <Globe className="h-4 w-4 text-ks-green-deep shrink-0" />
        <span>{t.auth.register.languageHint}</span>
      </div>
    </div>
  );
}
