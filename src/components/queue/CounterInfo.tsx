import { CheckCircle2 } from "lucide-react";
import Card from "@/components/common/Card";
import StatusBadge from "@/components/common/StatusBadge";
import type { Translations } from "@/i18n/types";

export default function CounterInfo({ t, counter }: { t: Translations; counter: string | null }) {
  return (
    <Card className="p-5 sm:p-6" as="section">
      <h3 className="text-sm font-bold text-ks-text/70">{t.queuePage.counterInfo.heading}</h3>
      {counter ? (
        <div className="mt-2 flex items-center justify-between">
          <p className="text-2xl font-extrabold text-ks-text">
            {t.queuePage.counterInfo.assigned} {counter}
          </p>
          <StatusBadge label={t.queuePage.counterInfo.ready} tone="success" icon={CheckCircle2} />
        </div>
      ) : (
        <p className="mt-2 text-sm text-ks-text/60">{t.queuePage.counterInfo.notAssigned}</p>
      )}
    </Card>
  );
}
