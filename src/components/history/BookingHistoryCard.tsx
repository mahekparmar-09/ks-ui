import { CalendarCheck, MapPin, Clock, Ticket, ChevronRight, CheckCircle2, XCircle, Clock4 } from "lucide-react";
import type { BookingHistoryItem } from "@/types/history";
import type { Language } from "@/i18n/types";

interface BookingHistoryCardProps {
  item: BookingHistoryItem;
  language: Language;
  onViewDetails: (item: BookingHistoryItem) => void;
}

export default function BookingHistoryCard({
  item,
  language,
  onViewDetails,
}: BookingHistoryCardProps) {
  const produceName = language === "hi" ? item.produceNameHi : item.produceNameEn;

  const statusConfig = {
    COMPLETED: {
      label: language === "hi" ? "पूर्ण हुआ" : "Completed",
      icon: CheckCircle2,
      cls: "bg-ks-green-leaf/15 text-ks-green-deep",
    },
    BOOKED: {
      label: language === "hi" ? "स्लॉट बुक" : "Booked",
      icon: Clock4,
      cls: "bg-blue-100 text-blue-800",
    },
    CANCELLED: {
      label: language === "hi" ? "रद्द किया गया" : "Cancelled",
      icon: XCircle,
      cls: "bg-red-100 text-red-700",
    },
    NO_SHOW: {
      label: language === "hi" ? "उपस्थित नहीं" : "No Show",
      icon: XCircle,
      cls: "bg-amber-100 text-amber-800",
    },
  }[item.status];

  const StatusIcon = statusConfig.icon;

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-black/5 bg-white p-5 shadow-sm transition hover:border-ks-green-deep/30 hover:shadow-md">
      <div>
        {/* Top Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ks-bg text-2xl border border-black/5">
              {item.produceEmoji}
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-ks-text sm:text-lg">{produceName}</h3>
                <span className="text-xs font-semibold text-ks-text/40">#{item.bookingId}</span>
              </div>
              <p className="text-xs font-semibold text-ks-text/60">{item.date}</p>
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${statusConfig.cls}`}
          >
            <StatusIcon className="h-3.5 w-3.5" aria-hidden="true" />
            {statusConfig.label}
          </span>
        </div>

        {/* Details Grid */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl bg-ks-bg/70 p-3 text-xs sm:text-sm">
          <div className="flex items-center gap-2 text-ks-text/75">
            <MapPin className="h-4 w-4 shrink-0 text-ks-green-deep" aria-hidden="true" />
            <span className="truncate">{item.centreName}</span>
          </div>

          <div className="flex items-center gap-2 text-ks-text/75">
            <Clock className="h-4 w-4 shrink-0 text-ks-green-deep" aria-hidden="true" />
            <span className="truncate">{item.timeSlot}</span>
          </div>

          <div className="flex items-center gap-2 text-ks-text/75">
            <Ticket className="h-4 w-4 shrink-0 text-ks-green-deep" aria-hidden="true" />
            <span>
              {language === "hi" ? "टोकन:" : "Token:"} <strong className="font-bold text-ks-green-deep">{item.token}</strong>
            </span>
          </div>

          <div className="flex items-center gap-2 text-ks-text/75">
            <CalendarCheck className="h-4 w-4 shrink-0 text-ks-green-deep" aria-hidden="true" />
            <span>
              {language === "hi" ? "मात्रा:" : "Qty:"} {item.quantity} {item.unit}
            </span>
          </div>
        </div>
      </div>

      {/* Action CTA */}
      <div className="mt-4 pt-3 border-t border-black/5 flex items-center justify-between">
        <span className="text-xs font-semibold text-ks-text/50">
          {language === "hi" ? "बुकिंग विवरण" : "Booking Details"}
        </span>
        <button
          type="button"
          onClick={() => onViewDetails(item)}
          className="inline-flex items-center gap-1 text-xs font-bold text-ks-green-deep hover:underline"
        >
          <span>{language === "hi" ? "विवरण देखें" : "View Details"}</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
