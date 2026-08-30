import { MapPin, Navigation, CheckCircle2 } from "lucide-react";
import Card from "@/components/common/Card";
import Button from "@/components/common/Button";
import StatusBadge from "@/components/common/StatusBadge";
import type { Translations } from "@/i18n/types";
import type { QueueData } from "@/types/queue";

export default function CentreInfoCard({ t, data }: { t: Translations; data: QueueData }) {
  return (
    <Card className="p-5 sm:p-6" as="section">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="flex items-center gap-1.5 text-base font-extrabold text-ks-text">
            <MapPin className="h-4.5 w-4.5 text-ks-green-deep" aria-hidden="true" />
            {data.centreName}
          </h3>
          <p className="mt-0.5 text-xs text-ks-text/55">{data.centreLocation}</p>
        </div>
        <StatusBadge label={t.queuePage.centre.open} tone="success" icon={CheckCircle2} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div>
          <p className="text-[11px] font-medium text-ks-text/50">{t.queuePage.centre.produce}</p>
          <p className="text-sm font-semibold text-ks-text">{data.produce}</p>
        </div>
        <div>
          <p className="text-[11px] font-medium text-ks-text/50">{t.queuePage.centre.quantity}</p>
          <p className="text-sm font-semibold text-ks-text">
            {data.quantity} {data.unit}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-medium text-ks-text/50">{t.queuePage.centre.appointment}</p>
          <p className="text-sm font-semibold text-ks-text">
            {t.queuePage.centre.today} • {data.appointmentStart} – {data.appointmentEnd}
          </p>
        </div>
      </div>

      <div className="mt-4">
        <Button variant="secondary" className="px-5 py-2.5 text-xs">
          <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
          {t.queuePage.centre.getDirections}
        </Button>
      </div>
    </Card>
  );
}
