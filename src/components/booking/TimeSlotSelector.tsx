"use client";

import { Clock, Check } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { MOCK_TIME_SLOTS } from "@/data/bookingData";
import type { TimeSlot } from "@/types/booking";

interface TimeSlotSelectorProps {
  selected: TimeSlot | null;
  onSelect: (slot: TimeSlot) => void;
}

export default function TimeSlotSelector({ selected, onSelect }: TimeSlotSelectorProps) {
  const { t } = useLanguage();

  const morningSlots = MOCK_TIME_SLOTS.filter((s) => s.period === "morning");
  const afternoonSlots = MOCK_TIME_SLOTS.filter((s) => s.period === "afternoon");

  function renderSlots(slots: TimeSlot[]) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {slots.map((slot) => {
          const isSelected = selected?.id === slot.id;
          const isFull = slot.status === "full";

          return (
            <button
              key={slot.id}
              type="button"
              disabled={isFull}
              onClick={() => onSelect(slot)}
              className={`flex items-center justify-between rounded-2xl border p-4 text-left transition ${
                isSelected
                  ? "border-ks-green-deep bg-ks-green-deep/5 ring-2 ring-ks-green-deep"
                  : isFull
                  ? "border-black/5 bg-black/[0.02] text-ks-text/30 cursor-not-allowed"
                  : "border-black/5 bg-white hover:border-ks-green-deep/30 hover:shadow-xs"
              }`}
            >
              <div className="flex items-center gap-3">
                <Clock
                  className={`h-4 w-4 ${
                    isSelected ? "text-ks-green-deep" : "text-ks-text/50"
                  }`}
                />
                <span className="text-sm font-bold text-ks-text">{slot.label}</span>
              </div>

              <div className="flex items-center gap-2">
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    isFull
                      ? "bg-red-50 text-red-600"
                      : slot.status === "few"
                      ? "bg-amber-50 text-amber-700"
                      : "bg-emerald-50 text-emerald-700"
                  }`}
                >
                  {isFull ? t.booking.stepTime.full : `${slot.slotsLeft} ${t.booking.stepTime.slotsLeft}`}
                </span>
                {isSelected && <Check className="h-4 w-4 text-ks-green-deep" />}
              </div>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-ks-text sm:text-2xl">
          {t.booking.stepTime.heading}
        </h2>
      </div>

      {/* Morning Slots */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-ks-text/60">
          {t.booking.stepTime.morning}
        </h3>
        {renderSlots(morningSlots)}
      </div>

      {/* Afternoon Slots */}
      <div className="space-y-3 pt-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-ks-text/60">
          {t.booking.stepTime.afternoon}
        </h3>
        {renderSlots(afternoonSlots)}
      </div>
    </div>
  );
}
