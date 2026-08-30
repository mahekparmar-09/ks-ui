"use client";

import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function ProcurementTimeline() {
  const { t } = useLanguage();
  const steps = t.timeline.steps;
  const completedCount = 3; // first 3 steps are "done"

  return (
    <section className="py-12 md:py-20 bg-gradient-to-b from-white to-ks-bg/40">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-2xl font-extrabold text-ks-green-deep sm:text-3xl">
            {t.timeline.heading}
          </h2>
          <p className="mt-3 text-sm text-ks-text/60">{t.timeline.subheading}</p>
        </div>

        {/* Timeline row */}
        <div className="overflow-x-auto pb-6">
          <div className="relative flex min-w-[720px] items-start justify-between px-6">

            {/* Full-width connector track */}
            <div
              className="absolute top-5 left-0 right-0 mx-auto h-[3px] bg-black/10 z-0"
              style={{ left: "calc(50% / " + steps.length + ")", right: "calc(50% / " + steps.length + ")" }}
            />

            {/* Completed portion of the line */}
            <div
              className="absolute top-5 h-[3px] bg-ks-green-deep z-0 transition-all duration-700"
              style={{
                left: "calc(50% / " + steps.length + ")",
                width:
                  completedCount >= steps.length
                    ? "calc(100% - (100% / " + steps.length + "))"
                    : `calc((${completedCount - 1} / ${steps.length - 1}) * (100% - (100% / ${steps.length})))`,
              }}
            />

            {steps.map((step, idx) => {
              const done = idx < completedCount;
              const active = idx === completedCount; // next upcoming step
              return (
                <div key={step} className="relative z-10 flex flex-1 flex-col items-center gap-3">
                  {/* Circle */}
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold shadow-sm transition-all duration-300 ${
                      done
                        ? "border-ks-green-deep bg-ks-green-deep text-white"
                        : active
                        ? "border-ks-green-deep bg-white text-ks-green-deep animate-pulse"
                        : "border-black/15 bg-white text-ks-text/40"
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : (
                      <span>{idx + 1}</span>
                    )}
                  </div>

                  {/* Label */}
                  <span
                    className={`text-center text-xs font-semibold leading-snug max-w-[90px] ${
                      done
                        ? "text-ks-green-deep"
                        : active
                        ? "text-ks-text"
                        : "text-ks-text/40"
                    }`}
                  >
                    {step}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
