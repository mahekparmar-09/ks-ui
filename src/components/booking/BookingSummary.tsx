"use client";

import { MapPin, Calendar, Clock, Package } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import type { BookingState } from "@/types/booking";

interface BookingSummaryProps {
  booking: BookingState;
  compact?: boolean;
}

export default function BookingSummary({ booking, compact = false }: BookingSummaryProps) {
  const { t, language } = useLanguage();

  return (
    <div
      className={`rounded-3xl border border-black/5 bg-white p-5 shadow-sm space-y-4 ${
        compact ? "border-dashed" : ""
      }`}
    >
      <h3 className="font-bold text-ks-text text-base border-b border-black/5 pb-3">
        {t.booking.review.heading}
      </h3>

      <div className="space-y-3 text-xs">
        {/* Centre */}
        <div className="flex items-start gap-2.5">
          <MapPin className="h-4 w-4 text-ks-green-deep shrink-0 mt-0.5" />
          <div className="flex-1">
            <span className="text-ks-text/50 font-medium">{t.booking.review.centre}</span>
            <p className="font-bold text-ks-text mt-0.5">
              {booking.centre ? booking.centre.name : "—"}
            </p>
            {booking.centre?.address && (
              <p className="text-[11px] text-ks-text/60">{booking.centre.address}</p>
            )}
          </div>
        </div>

        {/* Produce & Quantity */}
        <div className="flex items-start gap-2.5">
          <Package className="h-4 w-4 text-ks-gold shrink-0 mt-0.5" />
          <div className="flex-1">
            <span className="text-ks-text/50 font-medium">{t.booking.review.produce}</span>
            <p className="font-bold text-ks-text mt-0.5">
              {booking.produce
                ? `${booking.produce.emoji} ${
                    (booking.produce.id === "other-crop" || booking.produce.id === "other-vegetable") && booking.customProduceName
                      ? booking.customProduceName
                      : language === "hi" ? booking.produce.nameHi : booking.produce.nameEn
                  }`
                : "—"}
            </p>
            {booking.quantity && (
              <p className="text-[11px] text-ks-text/70">
                {booking.quantity}{" "}
                {booking.unit === "kg"
                  ? t.booking.stepProduce.unitKg
                  : t.booking.stepProduce.unitQuintal}
              </p>
            )}
          </div>
        </div>

        {/* Date */}
        <div className="flex items-start gap-2.5">
          <Calendar className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
          <div className="flex-1">
            <span className="text-ks-text/50 font-medium">{t.booking.review.date}</span>
            <p className="font-bold text-ks-text mt-0.5">{booking.date || "—"}</p>
          </div>
        </div>

        {/* Time */}
        <div className="flex items-start gap-2.5">
          <Clock className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
          <div className="flex-1">
            <span className="text-ks-text/50 font-medium">{t.booking.review.time}</span>
            <p className="font-bold text-ks-text mt-0.5">
              {booking.timeSlot ? booking.timeSlot.label : "—"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
