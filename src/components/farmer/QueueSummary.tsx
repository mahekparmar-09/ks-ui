import { Users, Clock3 } from "lucide-react";
import Card from "@/components/common/Card";
import Button from "@/components/common/Button";
import StatusBadge from "@/components/common/StatusBadge";
import type { Translations } from "@/i18n/types";
import type { QueueStatus } from "@/types/queue";
import { queueStatusTone, queueStatusIcon } from "@/lib/queueStatus";

interface Props {
  t: Translations;
  currentToken: string;
  farmerToken: string;
  farmersAhead: number;
  etaMin: number;
  etaMax: number;
  status: QueueStatus;
}

export default function QueueSummary({
  t,
  currentToken,
  farmerToken,
  farmersAhead,
  etaMin,
  etaMax,
  status,
}: Props) {
  const statusLabel = {
    NORMAL: t.queueStatusLabels.normal,
    SLIGHT_DELAY: t.queueStatusLabels.slightDelay,
    HEAVY_DELAY: t.queueStatusLabels.heavyDelay,
    PAUSED: t.queueStatusLabels.paused,
  }[status];

  return (
    <Card className="p-5 sm:p-6" as="section">
      <h3 className="text-base font-bold text-ks-text">{t.queueSummary.heading}</h3>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-ks-bg p-3.5">
          <p className="text-[11px] font-medium text-ks-text/50">{t.queueSummary.currentlyServing}</p>
          <p className="mt-0.5 text-lg font-extrabold text-ks-text">{currentToken}</p>
        </div>
        <div className="rounded-xl bg-ks-gold-soft p-3.5">
          <p className="text-[11px] font-medium text-ks-green-deep/70">{t.queueSummary.yourToken}</p>
          <p className="mt-0.5 text-lg font-extrabold text-ks-green-deep">{farmerToken}</p>
        </div>
        <div className="rounded-xl bg-ks-bg p-3.5">
          <div className="flex items-center gap-1.5 text-ks-text/50">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-[11px] font-medium">{t.queueSummary.farmersAhead}</span>
          </div>
          <p className="mt-0.5 text-lg font-extrabold text-ks-text">{farmersAhead}</p>
        </div>
        <div className="rounded-xl bg-ks-bg p-3.5">
          <div className="flex items-center gap-1.5 text-ks-text/50">
            <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-[11px] font-medium">{t.queueSummary.estimatedWait}</span>
          </div>
          <p className="mt-0.5 text-lg font-extrabold text-ks-text">
            {etaMin}–{etaMax} min
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <StatusBadge label={statusLabel} tone={queueStatusTone(status)} icon={queueStatusIcon(status)} />
      </div>
      <p className="mt-2 text-xs text-ks-text/50">{t.queueSummary.estimateNote}</p>

      <div className="mt-4">
        <Button href="/queue" variant="secondary" fullWidth className="sm:w-auto">
          {t.queueSummary.viewLiveQueue}
        </Button>
      </div>
    </Card>
  );
}
