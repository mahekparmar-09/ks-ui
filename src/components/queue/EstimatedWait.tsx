import { Clock3 } from "lucide-react";
import Card from "@/components/common/Card";
import type { Translations } from "@/i18n/types";

export default function EstimatedWait({ t, etaMin, etaMax }: { t: Translations; etaMin: number; etaMax: number }) {
  return (
    <Card className="p-5 sm:p-6" as="section">
      <div className="flex items-center gap-1.5 text-ks-text/60">
        <Clock3 className="h-4 w-4" aria-hidden="true" />
        <h3 className="text-sm font-bold">{t.queuePage.eta.heading}</h3>
      </div>
      <p className="mt-2 text-3xl font-extrabold text-ks-text">
        {etaMin}–{etaMax} <span className="text-base font-semibold text-ks-text/50">min</span>
      </p>
      <p className="text-xs font-semibold text-ks-gold">{t.queuePage.eta.estimatedLabel}</p>
      <p className="mt-2 text-xs text-ks-text/55">{t.queuePage.eta.note}</p>
    </Card>
  );
}
