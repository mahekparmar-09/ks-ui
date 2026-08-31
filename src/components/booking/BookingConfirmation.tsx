"use client";

import Link from "next/link";
import { CheckCircle2, Ticket, ArrowRight, Download, Info } from "lucide-react";
import Button from "@/components/common/Button";
import { useLanguage } from "@/i18n/LanguageContext";
import type { BookingState } from "@/types/booking";

interface BookingConfirmationProps {
  booking: BookingState;
}

/** A more realistic-looking SVG QR code pattern */
function QRCode() {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
      {/* Top-left finder */}
      <rect x="5" y="5" width="28" height="28" rx="3" fill="#1a4d2e" />
      <rect x="9" y="9" width="20" height="20" rx="1.5" fill="white" />
      <rect x="13" y="13" width="12" height="12" rx="1" fill="#1a4d2e" />
      {/* Top-right finder */}
      <rect x="67" y="5" width="28" height="28" rx="3" fill="#1a4d2e" />
      <rect x="71" y="9" width="20" height="20" rx="1.5" fill="white" />
      <rect x="75" y="13" width="12" height="12" rx="1" fill="#1a4d2e" />
      {/* Bottom-left finder */}
      <rect x="5" y="67" width="28" height="28" rx="3" fill="#1a4d2e" />
      <rect x="9" y="71" width="20" height="20" rx="1.5" fill="white" />
      <rect x="13" y="75" width="12" height="12" rx="1" fill="#1a4d2e" />
      {/* Data modules — random-looking grid of small squares */}
      <rect x="38" y="5" width="5" height="5" fill="#1a4d2e" />
      <rect x="46" y="5" width="5" height="5" fill="#1a4d2e" />
      <rect x="54" y="5" width="5" height="5" fill="#1a4d2e" />
      <rect x="62" y="5" width="3" height="5" fill="#1a4d2e" />
      <rect x="38" y="12" width="5" height="5" fill="#1a4d2e" />
      <rect x="50" y="12" width="8" height="5" fill="#1a4d2e" />
      <rect x="60" y="12" width="5" height="5" fill="#1a4d2e" />
      <rect x="38" y="20" width="8" height="5" fill="#1a4d2e" />
      <rect x="50" y="20" width="5" height="5" fill="#1a4d2e" />
      <rect x="58" y="20" width="8" height="5" fill="#1a4d2e" />
      <rect x="38" y="28" width="5" height="5" fill="#1a4d2e" />
      <rect x="46" y="28" width="5" height="5" fill="#1a4d2e" />
      <rect x="56" y="28" width="5" height="5" fill="#1a4d2e" />
      <rect x="63" y="28" width="4" height="5" fill="#1a4d2e" />
      <rect x="5" y="38" width="5" height="5" fill="#1a4d2e" />
      <rect x="13" y="38" width="8" height="5" fill="#1a4d2e" />
      <rect x="25" y="38" width="5" height="5" fill="#1a4d2e" />
      <rect x="38" y="38" width="5" height="5" fill="#1a4d2e" />
      <rect x="46" y="38" width="8" height="5" fill="#1a4d2e" />
      <rect x="58" y="38" width="5" height="5" fill="#1a4d2e" />
      <rect x="66" y="38" width="5" height="5" fill="#1a4d2e" />
      <rect x="75" y="38" width="5" height="5" fill="#1a4d2e" />
      <rect x="84" y="38" width="5" height="5" fill="#1a4d2e" />
      <rect x="92" y="38" width="3" height="5" fill="#1a4d2e" />
      <rect x="5" y="46" width="8" height="5" fill="#1a4d2e" />
      <rect x="16" y="46" width="5" height="5" fill="#1a4d2e" />
      <rect x="25" y="46" width="8" height="5" fill="#1a4d2e" />
      <rect x="38" y="46" width="5" height="5" fill="#1a4d2e" />
      <rect x="46" y="46" width="5" height="5" fill="#1a4d2e" />
      <rect x="55" y="46" width="8" height="5" fill="#1a4d2e" />
      <rect x="67" y="46" width="8" height="5" fill="#1a4d2e" />
      <rect x="79" y="46" width="5" height="5" fill="#1a4d2e" />
      <rect x="87" y="46" width="8" height="5" fill="#1a4d2e" />
      <rect x="5" y="54" width="5" height="5" fill="#1a4d2e" />
      <rect x="13" y="54" width="8" height="5" fill="#1a4d2e" />
      <rect x="25" y="54" width="5" height="5" fill="#1a4d2e" />
      <rect x="33" y="54" width="4" height="5" fill="#1a4d2e" />
      <rect x="42" y="54" width="5" height="5" fill="#1a4d2e" />
      <rect x="50" y="54" width="5" height="5" fill="#1a4d2e" />
      <rect x="58" y="54" width="8" height="5" fill="#1a4d2e" />
      <rect x="70" y="54" width="5" height="5" fill="#1a4d2e" />
      <rect x="79" y="54" width="8" height="5" fill="#1a4d2e" />
      <rect x="90" y="54" width="5" height="5" fill="#1a4d2e" />
      <rect x="5" y="62" width="8" height="5" fill="#1a4d2e" />
      <rect x="16" y="62" width="5" height="5" fill="#1a4d2e" />
      <rect x="25" y="62" width="8" height="5" fill="#1a4d2e" />
      <rect x="38" y="62" width="5" height="5" fill="#1a4d2e" />
      <rect x="46" y="62" width="5" height="5" fill="#1a4d2e" />
      <rect x="55" y="62" width="5" height="5" fill="#1a4d2e" />
      <rect x="63" y="62" width="4" height="5" fill="#1a4d2e" />
      <rect x="38" y="70" width="5" height="5" fill="#1a4d2e" />
      <rect x="46" y="70" width="8" height="5" fill="#1a4d2e" />
      <rect x="58" y="70" width="5" height="5" fill="#1a4d2e" />
      <rect x="67" y="70" width="5" height="5" fill="#1a4d2e" />
      <rect x="75" y="70" width="8" height="5" fill="#1a4d2e" />
      <rect x="87" y="70" width="5" height="5" fill="#1a4d2e" />
      <rect x="38" y="78" width="8" height="5" fill="#1a4d2e" />
      <rect x="50" y="78" width="5" height="5" fill="#1a4d2e" />
      <rect x="58" y="78" width="8" height="5" fill="#1a4d2e" />
      <rect x="70" y="78" width="5" height="5" fill="#1a4d2e" />
      <rect x="79" y="78" width="8" height="5" fill="#1a4d2e" />
      <rect x="38" y="86" width="5" height="5" fill="#1a4d2e" />
      <rect x="46" y="86" width="5" height="5" fill="#1a4d2e" />
      <rect x="54" y="86" width="5" height="5" fill="#1a4d2e" />
      <rect x="62" y="86" width="5" height="5" fill="#1a4d2e" />
      <rect x="70" y="86" width="5" height="5" fill="#1a4d2e" />
      <rect x="79" y="86" width="5" height="5" fill="#1a4d2e" />
      <rect x="87" y="86" width="8" height="5" fill="#1a4d2e" />
      <rect x="38" y="92" width="8" height="3" fill="#1a4d2e" />
      <rect x="50" y="92" width="5" height="3" fill="#1a4d2e" />
      <rect x="58" y="92" width="8" height="3" fill="#1a4d2e" />
      <rect x="70" y="92" width="5" height="3" fill="#1a4d2e" />
      <rect x="79" y="92" width="8" height="3" fill="#1a4d2e" />
      <rect x="90" y="92" width="5" height="3" fill="#1a4d2e" />
    </svg>
  );
}

export default function BookingConfirmation({ booking }: BookingConfirmationProps) {
  const { t, language } = useLanguage();

  return (
    <div className="mx-auto max-w-md space-y-5">
      {/* Success header */}
      <div className="text-center space-y-2">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h1 className="text-2xl font-extrabold text-ks-green-deep sm:text-3xl">
          {t.booking.confirmation.heading}
        </h1>
      </div>

      {/* Main confirmation card */}
      <div className="overflow-hidden rounded-3xl border border-black/8 bg-white shadow-lg">
        {/* Token banner */}
        <div className="bg-gradient-to-r from-ks-green-deep to-ks-green-deep/80 px-6 py-4 text-center">
          <p className="text-[11px] font-bold uppercase tracking-widest text-white/70">
            {t.booking.confirmation.yourToken}
          </p>
          <div className="mt-2 inline-flex items-center gap-2.5 rounded-2xl bg-white/15 px-6 py-2.5 backdrop-blur-sm">
            <Ticket className="h-6 w-6 text-ks-gold" />
            <span className="text-3xl font-black text-white tracking-wide">
              {booking.token || "A148"}
            </span>
          </div>
        </div>

        {/* QR code area */}
        <div className="flex flex-col items-center gap-3 py-6 px-6 border-b border-black/5">
          <div className="relative h-44 w-44 rounded-2xl border border-black/10 bg-white p-3 shadow-sm">
            <QRCode />
            {/* Center logo watermark */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white shadow-sm border border-black/8">
                <span className="text-xs font-black text-ks-green-deep leading-none">KS</span>
              </div>
            </div>
          </div>
          <p className="text-xs font-medium text-ks-text/50">{t.booking.confirmation.showQr}</p>
        </div>

        {/* Details grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-4 p-5 text-xs">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-ks-text/45">
              {t.booking.review.centre}
            </p>
            <p className="mt-0.5 font-bold text-ks-text text-sm leading-snug">
              {booking.centre?.name || "Nashik Centre"}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-ks-text/45">
              {t.booking.review.produce}
            </p>
            <p className="mt-0.5 font-bold text-ks-text text-sm leading-snug">
              {booking.produce
                ? `${booking.produce.emoji} ${
                    (booking.produce.id === "other-crop" || booking.produce.id === "other-vegetable") && booking.customProduceName
                      ? booking.customProduceName
                      : language === "hi" ? booking.produce.nameHi : booking.produce.nameEn
                  } (${booking.quantity} ${booking.unit})`
                : "Wheat (500 kg)"}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-ks-text/45">
              {t.booking.review.date}
            </p>
            <p className="mt-0.5 font-bold text-ks-text text-sm">{booking.date || "Tomorrow"}</p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-ks-text/45">
              {t.booking.review.time}
            </p>
            <p className="mt-0.5 font-bold text-ks-text text-sm">
              {booking.timeSlot?.label || "10:00 AM - 11:00 AM"}
            </p>
          </div>
        </div>
      </div>

      {/* Arrival Guidelines */}
      <div className="rounded-2xl border border-amber-100 bg-amber-50/60 p-4 space-y-2 text-xs text-ks-text/70">
        {[
          { icon: <Info className="h-3.5 w-3.5 text-ks-green-deep shrink-0 mt-0.5" />, text: t.booking.confirmation.note1 },
          { icon: <Info className="h-3.5 w-3.5 text-amber-500 shrink-0 mt-0.5" />, text: t.booking.confirmation.note2 },
          { icon: <Info className="h-3.5 w-3.5 text-ks-text/30 shrink-0 mt-0.5" />, text: t.booking.confirmation.note3 },
        ].map(({ icon, text }, i) => (
          <p key={i} className="flex items-start gap-2">
            {icon}
            <span>{text}</span>
          </p>
        ))}
      </div>

      {/* CTAs */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <Button href="/queue" variant="primary" fullWidth className="text-sm">
            {t.booking.confirmation.viewQueue}
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button href="/dashboard" variant="secondary" fullWidth className="text-sm">
            {t.nav.dashboard}
          </Button>
        </div>

        <button
          type="button"
          onClick={() => {
            const tokenSlip = `================================================================
               KISANSETU DIGITAL BOOKING SLIP
================================================================
Token Number : ${booking.token || "A148"}
Centre       : ${booking.centre?.name || "Nashik Procurement Centre"}
Produce      : ${booking.produce ? (
  (booking.produce.id === "other-crop" || booking.produce.id === "other-vegetable") && booking.customProduceName
    ? booking.customProduceName
    : (language === "hi" ? booking.produce.nameHi : booking.produce.nameEn)
) : "Produce"} (${booking.quantity} ${booking.unit})
Date         : ${booking.date || "Scheduled Date"}
Time Slot    : ${booking.timeSlot?.label || "10:00 AM - 11:00 AM"}
================================================================
Please arrive 15 minutes before your time slot and show this slip/QR.
`;
            import("jspdf").then(({ jsPDF }) => {
              const doc = new jsPDF();
              const splitText = doc.splitTextToSize(tokenSlip, 180);
              doc.text(splitText, 10, 10);
              doc.save(`KisanSetu-Token-${booking.token || "A148"}.pdf`);
            });
          }}
          className="flex items-center justify-center gap-2 rounded-xl border border-black/10 bg-white py-3 text-sm font-bold text-ks-green-deep hover:bg-ks-bg transition"
        >
          <Download className="h-4 w-4" />
          <span>{t.booking.confirmation.download}</span>
        </button>
      </div>
    </div>
  );
}
