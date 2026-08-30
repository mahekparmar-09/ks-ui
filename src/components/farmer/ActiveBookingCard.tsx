import { MapPin, Users, Clock3, Activity } from "lucide-react";
import Card from "@/components/common/Card";
import Button from "@/components/common/Button";
import type { Translations } from "@/i18n/types";
import type { Booking } from "@/types/farmer";
import type { Language } from "@/i18n/types";

interface Props {
  t: Translations;
  language: Language;
  booking: Booking | null;
  currentToken: string;
  farmersAhead: number;
  etaMin: number;
  etaMax: number;
}

export default function ActiveBookingCard({
  t,
  language,
  booking,
  currentToken,
  farmersAhead,
  etaMin,
  etaMax,
}: Props) {
  if (!booking) {
    return (
      <Card className="p-6 text-center sm:p-8">
        <h3 className="text-lg font-bold text-ks-text">{t.activeBooking.noActive.title}</h3>
        <p className="mt-1.5 text-sm text-ks-text/60">{t.activeBooking.noActive.desc}</p>
        <div className="mt-5">
          <Button href="/book-slot">{t.activeBooking.noActive.cta}</Button>
        </div>
      </Card>
    );
  }

  const produceName = language === "hi" ? booking.produce.nameHi : booking.produce.nameEn;

  return (
    <Card className="overflow-hidden p-5 sm:p-7" as="section">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-ks-green-deep/70">
            {t.activeBooking.heading}
          </p>
          <h3 className="mt-1 flex items-center gap-1.5 text-lg font-extrabold text-ks-text">
            <MapPin className="h-4.5 w-4.5 text-ks-green-deep" aria-hidden="true" />
            {booking.centreName}
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-ks-green-leaf/15 px-3 py-1.5 text-xs font-semibold text-ks-green-deep">
          <Activity className="h-3.5 w-3.5" aria-hidden="true" />
          {t.queueStatusLabels.normal}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <InfoBlock label={t.activeBooking.produce} value={`${booking.produce.emoji} ${produceName}`} />
        <InfoBlock label={t.activeBooking.quantity} value={`${booking.quantity} ${booking.unit}`} />
        <InfoBlock label={t.activeBooking.appointment} value={`${booking.timeStart} – ${booking.timeEnd}`} />
      </div>

      <div className="mt-5 rounded-2xl border-2 border-dashed border-ks-gold bg-ks-gold-soft p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-ks-green-deep/70">
              {t.activeBooking.yourToken}
            </p>
            <p className="mt-1 text-4xl font-extrabold tracking-wide text-ks-green-deep sm:text-5xl">
              {booking.token}
            </p>
          </div>
          <div className="flex gap-5">
            <MiniStat icon={Activity} label={t.queueSummary.currentlyServing} value={currentToken} />
            <MiniStat icon={Users} label={t.activeBooking.farmersAhead} value={String(farmersAhead)} />
            <MiniStat icon={Clock3} label={t.activeBooking.estimatedWait} value={`${etaMin}–${etaMax} min`} />
          </div>
        </div>
      </div>

      <p className="mt-3 text-xs text-ks-text/50">{t.activeBooking.estimateNote}</p>

      <div className="mt-5">
        <Button href="/queue" fullWidth className="sm:w-auto">
          {t.activeBooking.viewLiveQueue}
        </Button>
      </div>
    </Card>
  );
}

function InfoBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-ks-bg p-3">
      <p className="text-[11px] font-medium text-ks-text/50">{label}</p>
      <p className="mt-0.5 text-sm font-bold text-ks-text">{value}</p>
    </div>
  );
}

function MiniStat({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Activity;
  label: string;
  value: string;
}) {
  return (
    <div className="text-center">
      <Icon className="mx-auto h-4 w-4 text-ks-green-deep/60" aria-hidden="true" />
      <p className="mt-1 text-sm font-extrabold text-ks-text">{value}</p>
      <p className="text-[10px] font-medium text-ks-text/50">{label}</p>
    </div>
  );
}
