import { Check } from "lucide-react";
import Card from "@/components/common/Card";
import Button from "@/components/common/Button";
import type { Translations } from "@/i18n/types";
import type { ProcurementStep } from "@/types/farmer";

interface Props {
  t: Translations;
  steps: ProcurementStep[];
}

export default function ProcurementProgress({ t, steps }: Props) {
  return (
    <Card className="p-5 sm:p-6" as="section">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-ks-text">{t.procurementStatus.heading}</h3>
      </div>

      <ol className="mt-4 space-y-0">
        {steps.map((step, i) => {
          const label = t.procurementStatus.steps[i];
          const isLast = i === steps.length - 1;
          return (
            <li key={step.id} className="flex gap-3">
              <div className="flex flex-col items-center">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    step.state === "completed"
                      ? "bg-ks-green-leaf text-white"
                      : step.state === "current"
                      ? "bg-ks-gold text-ks-green-deep"
                      : "border-2 border-black/10 bg-white text-ks-text/30"
                  }`}
                >
                  {step.state === "completed" ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    i + 1
                  )}
                </span>
                {!isLast && (
                  <span
                    className={`w-0.5 flex-1 ${
                      step.state === "completed" ? "bg-ks-green-leaf" : "bg-black/10"
                    }`}
                    style={{ minHeight: "1.5rem" }}
                    aria-hidden="true"
                  />
                )}
              </div>
              <p
                className={`pb-4 text-sm font-semibold ${
                  step.state === "upcoming" ? "text-ks-text/40" : "text-ks-text"
                }`}
              >
                {label}
              </p>
            </li>
          );
        })}
      </ol>

      <Button href="/procurement" variant="secondary" fullWidth className="sm:w-auto">
        {t.procurementStatus.viewDetails}
      </Button>
    </Card>
  );
}
