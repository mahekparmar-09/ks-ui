"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Info } from "lucide-react";
import AppShell from "@/components/layout/AppShell";
import { useLanguage } from "@/i18n/LanguageContext";
import BookingProgress from "@/components/booking/BookingProgress";
import CentreSelector from "@/components/booking/CentreSelector";
import ProduceSelector from "@/components/booking/ProduceSelector";
import DatePicker from "@/components/booking/DatePicker";
import TimeSlotSelector from "@/components/booking/TimeSlotSelector";
import BookingSummary from "@/components/booking/BookingSummary";
import BookingConfirmation from "@/components/booking/BookingConfirmation";
import { generateDemoToken } from "@/data/bookingData";
import type { BookingState, BookingStep, Centre, ProduceItem, QuantityUnit, TimeSlot } from "@/types/booking";

const STEP_ORDER: BookingStep[] = ["centre", "produce", "date", "time", "review", "confirmation"];

const INITIAL_STATE: BookingState = {
  centre: null,
  produce: null,
  quantity: "",
  unit: "kg",
  date: null,
  timeSlot: null,
  token: null,
};

export default function BookSlotPage() {
  const { t } = useLanguage();
  const [step, setStep] = useState<BookingStep>("centre");
  const [booking, setBooking] = useState<BookingState>(INITIAL_STATE);
  const [quantityError, setQuantityError] = useState<string | undefined>(undefined);

  const stepIndex = STEP_ORDER.indexOf(step);

  const canContinue = useMemo(() => {
    switch (step) {
      case "centre":
        return booking.centre !== null;
      case "produce": {
        const hasProduce = booking.produce !== null;
        const hasQuantity = booking.quantity.trim() !== "" && !quantityError;
        const isOther = booking.produce?.id === "other-crop" || booking.produce?.id === "other-vegetable";
        const hasCustomName = isOther ? (booking.customProduceName?.trim().length ?? 0) > 0 : true;
        return hasProduce && hasQuantity && hasCustomName;
      }
      case "date":
        return booking.date !== null;
      case "time":
        return booking.timeSlot !== null;
      default:
        return true;
    }
  }, [step, booking, quantityError]);

  function validateQuantity(value: string) {
    if (value.trim() === "") {
      setQuantityError(t.booking.stepProduce.errorRequired);
      return;
    }
    const num = Number(value);
    if (Number.isNaN(num) || num <= 0) {
      setQuantityError(t.booking.stepProduce.errorPositive);
      return;
    }
    if (num > 100000) {
      setQuantityError(t.booking.stepProduce.errorMax);
      return;
    }
    setQuantityError(undefined);
  }

  function goNext() {
    if (step === "review") {
      const token = generateDemoToken();
      setBooking((b) => ({ ...b, token }));
      setStep("confirmation");
      return;
    }
    const idx = STEP_ORDER.indexOf(step);
    if (idx < STEP_ORDER.length - 1) {
      setStep(STEP_ORDER[idx + 1]);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function goBack() {
    const idx = STEP_ORDER.indexOf(step);
    if (idx > 0) {
      setStep(STEP_ORDER[idx - 1]);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function selectCentre(centre: Centre) {
    setBooking((b) => ({ ...b, centre, produce: null }));
  }

  function selectProduce(produce: ProduceItem) {
    setBooking((b) => ({ ...b, produce, customProduceName: "" }));
  }

  function setCustomProduceName(name: string) {
    setBooking((b) => ({ ...b, customProduceName: name }));
  }

  function setQuantity(quantity: string) {
    setBooking((b) => ({ ...b, quantity }));
    validateQuantity(quantity);
  }

  function setUnit(unit: QuantityUnit) {
    setBooking((b) => ({ ...b, unit }));
  }

  function selectDate(date: string) {
    setBooking((b) => ({ ...b, date }));
  }

  function selectTimeSlot(timeSlot: TimeSlot) {
    setBooking((b) => ({ ...b, timeSlot }));
  }

  if (step === "confirmation") {
    return (
      <AppShell>
        <div className="py-4 sm:py-6">
          <BookingConfirmation booking={booking} />
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="space-y-6 pb-20 lg:pb-6">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ks-green-deep hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t.common.back}
        </Link>

        <div className="flex items-start gap-2 rounded-xl bg-ks-gold-soft px-4 py-3 text-sm text-ks-green-deep">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.booking.infoBanner}</span>
        </div>

        <div>
          <BookingProgress current={step} />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="rounded-3xl border border-black/5 bg-white p-5 shadow-sm sm:p-7">
              {step === "centre" && <CentreSelector selected={booking.centre} onSelect={selectCentre} />}
              {step === "produce" && (
                <ProduceSelector
                  centre={booking.centre}
                  selectedProduce={booking.produce}
                  customProduceName={booking.customProduceName}
                  quantity={booking.quantity}
                  unit={booking.unit}
                  quantityError={quantityError}
                  onSelectProduce={selectProduce}
                  onCustomProduceNameChange={setCustomProduceName}
                  onQuantityChange={setQuantity}
                  onUnitChange={setUnit}
                />
              )}
              {step === "date" && <DatePicker selectedDate={booking.date} onSelect={selectDate} />}
              {step === "time" && <TimeSlotSelector selected={booking.timeSlot} onSelect={selectTimeSlot} />}
              {step === "review" && (
                <div>
                  <h2 className="text-xl font-bold text-ks-text sm:text-2xl">{t.booking.review.heading}</h2>
                  <p className="mt-1 text-sm text-ks-text/60">{t.booking.review.note}</p>
                  <div className="mt-5 lg:hidden">
                    <BookingSummary booking={booking} compact />
                  </div>
                </div>
              )}
            </div>

            {/* Desktop step navigation */}
            <div className="mt-6 hidden items-center justify-between lg:flex">
              <button
                type="button"
                onClick={goBack}
                disabled={stepIndex === 0}
                className="rounded-full border-2 border-black/10 px-6 py-3 text-sm font-semibold text-ks-text transition hover:border-ks-green-deep/40 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {step === "review" ? t.booking.review.edit : t.booking.nav.back}
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={!canContinue}
                className="rounded-full bg-ks-green-deep px-8 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-ks-green-deep/90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {step === "review" ? t.booking.review.confirm : t.booking.nav.next}
              </button>
            </div>
          </div>

          {/* Sticky desktop summary */}
          {step !== "review" && (
            <div className="hidden lg:block">
              <div className="sticky top-24">
                <BookingSummary booking={booking} />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sticky mobile bottom CTA */}
      <div className="fixed inset-x-0 bottom-16 z-30 border-t border-black/5 bg-white/95 p-3 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-[1280px] items-center gap-3">
          <button
            type="button"
            onClick={goBack}
            disabled={stepIndex === 0}
            className="rounded-full border-2 border-black/10 px-5 py-3 text-sm font-semibold text-ks-text disabled:cursor-not-allowed disabled:opacity-40"
          >
            {step === "review" ? t.booking.review.edit : t.booking.nav.back}
          </button>
          <button
            type="button"
            onClick={goNext}
            disabled={!canContinue}
            className="flex-1 rounded-full bg-ks-green-deep px-6 py-3 text-sm font-semibold text-white shadow-sm disabled:cursor-not-allowed disabled:opacity-40"
          >
            {step === "review" ? t.booking.review.confirm : t.booking.nav.next}
          </button>
        </div>
      </div>
    </AppShell>
  );
}
