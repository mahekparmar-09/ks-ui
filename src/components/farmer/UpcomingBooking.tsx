import Card from "@/components/common/Card";
import Button from "@/components/common/Button";
import type { Translations, Language } from "@/i18n/types";
import type { Booking } from "@/types/farmer";

interface Props {
  t: Translations;
  language: Language;
  booking: Booking | null;
}

export default function UpcomingBooking({ t, language, booking }: Props) {
  if (!booking) {
    return (
      <Card className="p-5 sm:p-6" as="section">
        <h3 className="text-base font-bold text-ks-text">{t.upcoming.heading}</h3>
        <div className="mt-4 rounded-xl bg-ks-bg p-4 text-center">
          <p className="text-sm font-bold text-ks-text">{t.upcoming.none.title}</p>
          <p className="mt-1 text-xs text-ks-text/60">{t.upcoming.none.desc}</p>
          <div className="mt-3">
            <Button href="/book-slot" variant="secondary">
              {t.upcoming.none.cta}
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  const produceName = language === "hi" ? booking.produce.nameHi : booking.produce.nameEn;

  return (
    <Card className="p-5 sm:p-6" as="section">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-ks-text">{t.upcoming.heading}</h3>
        <span className="rounded-full bg-ks-gold-soft px-2.5 py-1 text-[11px] font-bold text-ks-green-deep">
          {t.upcoming.tomorrow}
        </span>
      </div>

      <p className="mt-3 text-sm font-bold text-ks-text">{booking.centreName}</p>

      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div>
          <p className="text-[11px] font-medium text-ks-text/50">{t.upcoming.produce}</p>
          <p className="text-sm font-semibold text-ks-text">
            {booking.produce.emoji} {produceName}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-medium text-ks-text/50">{t.upcoming.quantity}</p>
          <p className="text-sm font-semibold text-ks-text">
            {booking.quantity} {booking.unit}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-medium text-ks-text/50">{t.upcoming.time}</p>
          <p className="text-sm font-semibold text-ks-text">
            {booking.timeStart} – {booking.timeEnd}
          </p>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-black/5 pt-3">
        <p className="text-sm text-ks-text/70">
          {t.upcoming.token}: <span className="font-bold text-ks-green-deep">{booking.token}</span>
        </p>
        <Button href="/book-slot" variant="ghost">
          {t.upcoming.viewBooking}
        </Button>
      </div>
    </Card>
  );
}
