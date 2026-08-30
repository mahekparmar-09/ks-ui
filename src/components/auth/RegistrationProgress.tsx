"use client";

import { Check } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export type RegistrationStep = "basic" | "location" | "language" | "consent" | "success";

interface RegistrationProgressProps {
  currentStep: RegistrationStep;
}

const STEPS: { key: RegistrationStep; labelKey: "stepBasic" | "stepLocation" | "stepLanguage" | "stepConsent" }[] = [
  { key: "basic", labelKey: "stepBasic" },
  { key: "location", labelKey: "stepLocation" },
  { key: "language", labelKey: "stepLanguage" },
  { key: "consent", labelKey: "stepConsent" },
];

export default function RegistrationProgress({ currentStep }: RegistrationProgressProps) {
  const { t } = useLanguage();

  if (currentStep === "success") return null;

  const currentIndex = STEPS.findIndex((s) => s.key === currentStep);
  const effectiveIndex = currentIndex === -1 ? 0 : currentIndex;

  return (
    <div className="mb-8 w-full" aria-label="Registration steps">
      <ol className="flex items-center justify-between">
        {STEPS.map((step, idx) => {
          const isCompleted = idx < effectiveIndex;
          const isCurrent = idx === effectiveIndex;

          return (
            <li key={step.key} className="flex-1 relative flex items-center justify-center">
              {/* Connector line behind */}
              {idx > 0 && (
                <div
                  className={`absolute left-0 right-1/2 top-4 -translate-y-1/2 h-1 -z-10 transition-colors ${
                    idx <= effectiveIndex ? "bg-ks-green-deep" : "bg-black/10"
                  }`}
                />
              )}
              {idx < STEPS.length - 1 && (
                <div
                  className={`absolute left-1/2 right-0 top-4 -translate-y-1/2 h-1 -z-10 transition-colors ${
                    idx < effectiveIndex ? "bg-ks-green-deep" : "bg-black/10"
                  }`}
                />
              )}

              <div className="flex flex-col items-center">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all ${
                    isCompleted
                      ? "bg-ks-green-deep text-white"
                      : isCurrent
                      ? "border-2 border-ks-green-deep bg-white text-ks-green-deep ring-4 ring-ks-green-deep/10 scale-105"
                      : "bg-white border border-black/15 text-ks-text/40"
                  }`}
                >
                  {isCompleted ? <Check className="h-4 w-4" /> : idx + 1}
                </span>

                <span
                  className={`mt-1.5 text-[11px] font-semibold text-center hidden sm:inline-block ${
                    isCurrent ? "text-ks-green-deep font-bold" : isCompleted ? "text-ks-text" : "text-ks-text/50"
                  }`}
                >
                  {t.auth.register[step.labelKey]}
                </span>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
