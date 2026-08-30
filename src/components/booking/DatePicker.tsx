"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { MOCK_DATES } from "@/data/bookingData";

interface DatePickerProps {
  selectedDate: string | null;
  onSelect: (date: string) => void;
}

export default function DatePicker({ selectedDate, onSelect }: DatePickerProps) {
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-ks-text sm:text-2xl">
          {t.booking.stepDate.heading}
        </h2>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-7 gap-2">
        {MOCK_DATES.map((d) => {
          const isSelected = selectedDate === d.date;
          const isClosed = d.status === "closed";
          const isFull = d.status === "full";
          const isDisabled = isClosed || isFull;

          return (
            <button
              key={d.date}
              type="button"
              disabled={isDisabled}
              onClick={() => onSelect(d.date)}
              className={`flex flex-col items-center justify-center rounded-xl border p-2 sm:p-3 text-center transition ${
                isSelected
                  ? "border-ks-green-deep bg-ks-green-deep text-white shadow-md ring-2 ring-ks-green-deep"
                  : isDisabled
                  ? "border-black/5 bg-black/[0.03] text-ks-text/30 cursor-not-allowed"
                  : "border-black/5 bg-white hover:border-ks-green-deep/30 hover:bg-ks-bg/50"
              }`}
            >
              <span
                className={`text-[10px] font-semibold uppercase ${
                  isSelected ? "text-white/80" : "text-ks-text/50"
                }`}
              >
                {d.dayName}
              </span>
              <span
                className={`mt-0.5 text-sm font-extrabold ${
                  isSelected ? "text-white" : "text-ks-text"
                }`}
              >
                {d.display}
              </span>

              <span
                className={`mt-1.5 inline-block rounded-full px-1.5 py-0.5 text-[9px] font-bold ${
                  isSelected
                    ? "bg-white/20 text-white"
                    : isClosed
                    ? "bg-black/5 text-ks-text/40"
                    : isFull
                    ? "bg-red-50 text-red-600"
                    : d.status === "few"
                    ? "bg-amber-50 text-amber-700"
                    : "bg-emerald-50 text-emerald-700"
                }`}
              >
                {isClosed
                  ? t.booking.stepDate.closed
                  : isFull
                  ? t.booking.stepDate.full
                  : `${d.slotsLeft} ${t.booking.stepDate.slotsLeft}`}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
