import { AlertTriangle, PauseCircle } from "lucide-react";
import Card from "@/components/common/Card";
import Button from "@/components/common/Button";
import type { Translations } from "@/i18n/types";

export function CentreDelayCard({
  t,
  previousMin,
  previousMax,
  updatedMin,
  updatedMax,
}: {
  t: Translations;
  previousMin: number;
  previousMax: number;
  updatedMin: number;
  updatedMax: number;
}) {
  return (
    <Card className="border-2 border-amber-300 bg-amber-50 p-5 sm:p-6" as="section">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-200 text-amber-800">
          <AlertTriangle className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="flex-1">
          <h3 className="text-base font-extrabold text-amber-900">{t.queuePage.centreDelay.heading}</h3>
          <p className="mt-1 text-sm text-amber-800">{t.queuePage.centreDelay.message}</p>
          <div className="mt-2 flex flex-wrap gap-4 text-sm">
            <span className="text-amber-700 line-through">
              {t.queuePage.centreDelay.previous}: {previousMin}–{previousMax} min
            </span>
            <span className="font-bold text-amber-900">
              {t.queuePage.centreDelay.updated}: {updatedMin}–{updatedMax} min
            </span>
          </div>
          <p className="mt-1.5 text-xs text-amber-700">{t.queuePage.centreDelay.note}</p>
        </div>
      </div>
    </Card>
  );
}

export function CentrePausedCard({ t }: { t: Translations }) {
  return (
    <Card className="border-2 border-black/10 bg-white p-5 sm:p-6" as="section">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black/5 text-ks-text/60">
          <PauseCircle className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="flex-1">
          <h3 className="text-base font-extrabold text-ks-text">{t.queuePage.centrePaused.heading}</h3>
          <p className="mt-1 text-sm text-ks-text/65">{t.queuePage.centrePaused.message}</p>
          <p className="mt-2 text-xs text-ks-text/50">
            {t.queuePage.centrePaused.reason}: {t.common.sampleData}
          </p>
          <p className="mt-0.5 text-xs text-ks-text/50">{t.queuePage.centrePaused.expected}</p>
          <div className="mt-3">
            <Button variant="secondary" className="px-5 py-2.5 text-xs">
              {t.queuePage.centrePaused.button}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
