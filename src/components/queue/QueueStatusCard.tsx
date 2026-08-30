import Card from "@/components/common/Card";
import StatusBadge from "@/components/common/StatusBadge";
import type { Translations } from "@/i18n/types";
import type { QueueStatus } from "@/types/queue";
import { queueStatusTone, queueStatusIcon } from "@/lib/queueStatus";

export default function QueueStatusCard({ t, status }: { t: Translations; status: QueueStatus }) {
  const label = {
    NORMAL: t.queueStatusLabels.normal,
    SLIGHT_DELAY: t.queueStatusLabels.slightDelay,
    HEAVY_DELAY: t.queueStatusLabels.heavyDelay,
    PAUSED: t.queueStatusLabels.paused,
  }[status];

  const desc = {
    NORMAL: t.queueStatusLabels.normalDesc,
    SLIGHT_DELAY: t.queueStatusLabels.slightDelayDesc,
    HEAVY_DELAY: t.queueStatusLabels.heavyDelayDesc,
    PAUSED: t.queueStatusLabels.pausedDesc,
  }[status];

  return (
    <Card className="p-5 sm:p-6" as="section">
      <StatusBadge label={label} tone={queueStatusTone(status)} icon={queueStatusIcon(status)} className="text-sm" />
      <p className="mt-2 text-sm text-ks-text/65">{desc}</p>
    </Card>
  );
}
