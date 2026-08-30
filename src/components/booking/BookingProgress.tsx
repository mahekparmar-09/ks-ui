"use client";

import { Check } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import type { BookingStep } from "@/types/booking";

interface BookingProgressProps {
  current: BookingStep;
}

const STEPS: { key: BookingStep; labelKey: "centre" | "produce" | "date" | "time" | "confirm" }[] = [
  { key: "centre", labelKey: "centre" },
  { key: "produce", labelKey: "produce" },
  { key: "date", labelKey: "date" },
  { key: "time", labelKey: "time" },
  { key: "review", labelKey: "confirm" },
];

export default function BookingProgress({ current }: BookingProgressProps) {
  const { t } = useLanguage();
  const currentIndex = STEPS.findIndex((s) => s.key === current);
  const effectiveIndex = currentIndex === -1 ? STEPS.length : currentIndex;

  return (
    <nav aria-label="Booking steps" className="w-full">
      <ol className="flex items-center justify-between">
        {STEPS.map((step, idx) => {
          const isCompleted = idx < effectiveIndex;
          const isCurrent = idx === effectiveIndex;

          return (
            <li key={step.key} className="flex-1 relative flex items-center justify-center">
              {/* Connector line */}
              {idx > 0 && (
                <div
                  className={`absolute left-0 right-1/2 top-4 -translate-y-1/2 h-1 -z-10 ${
                    idx <= effectiveIndex ? "bg-ks-green-deep" : "bg-black/10"
                  }`}
                />
              )}
              {idx < STEPS.length - 1 && (
                <div
                  className={`absolute left-1/2 right-0 top-4 -translate-y-1/2 h-1 -z-10 ${
                    idx < effectiveIndex ? "bg-ks-green-deep" : "bg-black/10"
                  }`}
                />
              )}

              <div className="flex flex-col items-center">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition ${
                    isCompleted
                      ? "bg-ks-green-deep text-white"
                      : isCurrent
                      ? "border-2 border-ks-green-deep bg-white text-ks-green-deep ring-4 ring-ks-green-deep/10"
                      : "bg-white border border-black/15 text-ks-text/40"
                  }`}
                >
                  {isCompleted ? <Check className="h-4 w-4" /> : idx + 1}
                </span>
                <span
                  className={`mt-1.5 text-[11px] font-semibold hidden sm:inline-block ${
                    isCurrent ? "text-ks-green-deep font-bold" : "text-ks-text/60"
                  }`}
                >
                  {t.booking.steps[step.labelKey]}
                </span>
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
