import Card from "@/components/common/Card";
import type { Translations } from "@/i18n/types";

interface Props {
  t: Translations;
  farmersAhead: number;
  totalInQueue: number;
}

export default function QueuePosition({ t, farmersAhead, totalInQueue }: Props) {
  const position = totalInQueue - farmersAhead;
  const progressPct = totalInQueue > 0 ? Math.min(100, Math.round((position / totalInQueue) * 100)) : 0;

  return (
    <Card className="p-5 sm:p-6" as="section">
      <h3 className="text-sm font-bold text-ks-text/70">{t.queuePage.position.heading}</h3>
      <p className="mt-1 text-3xl font-extrabold text-ks-text">
        {position}
        <span className="text-base font-semibold text-ks-text/50">
          {" "}
          {t.queuePage.position.outOf} {totalInQueue}
        </span>
      </p>

      <div
        className="mt-3 h-3 w-full overflow-hidden rounded-full bg-black/5"
        role="progressbar"
        aria-valuenow={progressPct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={t.queuePage.position.heading}
      >
        <div
          className="h-full rounded-full bg-ks-green-leaf transition-all duration-500"
          style={{ width: `${progressPct}%` }}
        />
      </div>
    </Card>
  );
}
