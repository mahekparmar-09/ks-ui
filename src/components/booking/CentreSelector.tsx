"use client";

import { useState } from "react";
import { MapPin, Navigation, Check, Search } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { MOCK_CENTRES } from "@/data/bookingData";
import type { Centre } from "@/types/booking";

interface CentreSelectorProps {
  selected: Centre | null;
  onSelect: (centre: Centre) => void;
}

export default function CentreSelector({ selected, onSelect }: CentreSelectorProps) {
  const { t, language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [useManualFilter, setUseManualFilter] = useState(false);

  const filteredCentres = MOCK_CENTRES.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.address?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-ks-text sm:text-2xl">
          {t.booking.stepCentre.heading}
        </h2>
        <p className="mt-1 text-sm text-ks-text/60">{t.booking.stepCentre.subheading}</p>
      </div>

      {/* Mode buttons */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setUseManualFilter(false)}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
            !useManualFilter
              ? "bg-ks-green-deep text-white"
              : "border border-black/10 bg-white text-ks-text/70 hover:bg-black/5"
          }`}
        >
          <Navigation className="h-3.5 w-3.5" />
          {t.booking.stepCentre.useLocation}
        </button>

        <button
          type="button"
          onClick={() => setUseManualFilter(true)}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
            useManualFilter
              ? "bg-ks-green-deep text-white"
              : "border border-black/10 bg-white text-ks-text/70 hover:bg-black/5"
          }`}
        >
          <MapPin className="h-3.5 w-3.5" />
          {t.booking.stepCentre.selectManually}
        </button>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ks-text/40" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by centre name or location..."
          className="w-full rounded-2xl border border-black/10 bg-ks-bg/50 py-3 pl-10 pr-4 text-sm text-ks-text focus:border-ks-green-deep focus:bg-white focus:outline-none"
        />
      </div>

      {/* Centre Cards List */}
      <div className="space-y-4">
        {filteredCentres.map((centre) => {
          const isSelected = selected?.id === centre.id;
          const isFull = centre.availableSlots === 0;

          return (
            <div
              key={centre.id}
              onClick={() => {
                if (!isFull) onSelect(centre);
              }}
              className={`rounded-2xl border p-4 sm:p-5 transition ${
                isFull ? "opacity-60 cursor-not-allowed bg-ks-bg/30" : "cursor-pointer"
              } ${
                isSelected
                  ? "border-ks-green-deep bg-ks-green-deep/5 ring-2 ring-ks-green-deep"
                  : "border-black/5 hover:border-ks-green-deep/30 hover:shadow-xs"
              } ${!isFull && !isSelected ? "bg-white" : ""}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-ks-text text-base">{centre.name}</h3>
                    {centre.openToday && (
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                        {t.booking.stepCentre.openToday}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-ks-text/60 flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-ks-green-deep shrink-0" />
                    {centre.address} • {centre.distanceKm} km {t.booking.stepCentre.away}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={isFull}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!isFull) onSelect(centre);
                  }}
                  className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold transition ${
                    isFull
                      ? "bg-black/10 text-black/40 cursor-not-allowed"
                      : isSelected
                      ? "bg-ks-green-deep text-white"
                      : "border border-ks-green-deep text-ks-green-deep hover:bg-ks-green-deep hover:text-white"
                  }`}
                >
                  {isFull ? (
                    language === "hi" ? "कोई स्लॉट नहीं" : "No Slots"
                  ) : isSelected ? (
                    <span className="inline-flex items-center gap-1">
                      <Check className="h-3.5 w-3.5" />
                      {t.booking.stepCentre.selected}
                    </span>
                  ) : (
                    t.booking.stepCentre.select
                  )}
                </button>
              </div>

              {/* Supported Produce & Slots */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-black/5 pt-3 text-xs">
                <div className="flex items-center gap-1.5 text-ks-text/65">
                  <span className="font-medium text-ks-text/50">{t.booking.stepCentre.supports}:</span>
                  <span>{centre.supportedProduce?.join(", ")}</span>
                </div>
                <div className={`${isFull ? "text-red-500" : "text-ks-green-deep"} font-semibold`}>
                  {centre.availableSlots} {t.booking.stepCentre.availableSlots}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
