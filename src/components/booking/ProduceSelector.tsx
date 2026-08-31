"use client";

import { useState } from "react";
import { Check, Info } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { MOCK_PRODUCE } from "@/data/bookingData";
import type { Centre, ProduceItem, QuantityUnit } from "@/types/booking";

interface ProduceSelectorProps {
  centre: Centre | null;
  selectedProduce: ProduceItem | null;
  customProduceName?: string;
  quantity: string;
  unit: QuantityUnit;
  quantityError?: string;
  onSelectProduce: (produce: ProduceItem) => void;
  onCustomProduceNameChange: (name: string) => void;
  onQuantityChange: (quantity: string) => void;
  onUnitChange: (unit: QuantityUnit) => void;
}

export default function ProduceSelector({
  selectedProduce,
  customProduceName = "",
  quantity,
  unit,
  quantityError,
  onSelectProduce,
  onCustomProduceNameChange,
  onQuantityChange,
  onUnitChange,
}: ProduceSelectorProps) {
  const { t, language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<"crop" | "vegetable">("crop");

  const filteredProduce = MOCK_PRODUCE.filter((p) => p.category === activeCategory);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-ks-text sm:text-2xl">
          {t.booking.stepProduce.heading}
        </h2>
      </div>

      {/* Category Toggle */}
      <div className="flex gap-2 border-b border-black/5 pb-3">
        <button
          type="button"
          onClick={() => setActiveCategory("crop")}
          className={`rounded-full px-5 py-2 text-xs font-bold transition ${
            activeCategory === "crop"
              ? "bg-ks-green-deep text-white"
              : "bg-ks-bg text-ks-text/70 hover:bg-black/5"
          }`}
        >
          {t.booking.stepProduce.crops}
        </button>
        <button
          type="button"
          onClick={() => setActiveCategory("vegetable")}
          className={`rounded-full px-5 py-2 text-xs font-bold transition ${
            activeCategory === "vegetable"
              ? "bg-ks-green-deep text-white"
              : "bg-ks-bg text-ks-text/70 hover:bg-black/5"
          }`}
        >
          {t.booking.stepProduce.vegetables}
        </button>
      </div>

      {/* Produce Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {filteredProduce.map((item) => {
          const isSelected = selectedProduce?.id === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectProduce(item)}
              className={`relative flex flex-col items-center justify-center rounded-2xl border p-4 text-center transition ${
                isSelected
                  ? "border-ks-green-deep bg-ks-green-deep/5 ring-2 ring-ks-green-deep"
                  : "border-black/5 bg-white hover:border-ks-green-deep/30 hover:bg-ks-bg/50"
              }`}
            >
              {isSelected && (
                <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-ks-green-deep text-white">
                  <Check className="h-3 w-3" />
                </span>
              )}
              <span className="text-3xl" aria-hidden="true">
                {item.emoji}
              </span>
              <span className="mt-2 text-sm font-bold text-ks-text">
                {language === "hi" ? item.nameHi : item.nameEn}
              </span>
            </button>
          );
        })}
      </div>

      {/* Custom Produce Name Input */}
      {(selectedProduce?.id === "other-crop" || selectedProduce?.id === "other-vegetable") && (
        <div className="rounded-2xl border border-black/5 bg-ks-bg/40 p-5 space-y-4">
          <h3 className="font-bold text-ks-text text-sm sm:text-base">
            {language === "hi" ? "उपज का नाम दर्ज करें" : "Enter Produce Name"}
          </h3>
          <input
            type="text"
            value={customProduceName}
            onChange={(e) => onCustomProduceNameChange(e.target.value)}
            placeholder={language === "hi" ? "उदा. सोयाबीन" : "e.g. Soybean"}
            className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-base text-ks-text focus:border-ks-green-deep focus:outline-none"
          />
        </div>
      )}

      {/* Quantity Input Section */}
      <div className="rounded-2xl border border-black/5 bg-ks-bg/40 p-5 space-y-4">
        <h3 className="font-bold text-ks-text text-sm sm:text-base">
          {t.booking.stepProduce.quantityHeading}
        </h3>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => onQuantityChange(e.target.value)}
              placeholder="e.g. 500"
              className={`w-full rounded-2xl border bg-white px-4 py-3 text-base text-ks-text focus:outline-none ${
                quantityError
                  ? "border-red-500 ring-2 ring-red-100"
                  : "border-black/10 focus:border-ks-green-deep"
              }`}
            />
          </div>

          <div className="flex rounded-2xl border border-black/10 bg-white p-1">
            <button
              type="button"
              onClick={() => onUnitChange("kg")}
              className={`rounded-xl px-5 py-2 text-xs font-bold transition ${
                unit === "kg"
                  ? "bg-ks-green-deep text-white"
                  : "text-ks-text/60 hover:bg-black/5"
              }`}
            >
              {t.booking.stepProduce.unitKg}
            </button>
            <button
              type="button"
              onClick={() => onUnitChange("quintal")}
              className={`rounded-xl px-5 py-2 text-xs font-bold transition ${
                unit === "quintal"
                  ? "bg-ks-green-deep text-white"
                  : "text-ks-text/60 hover:bg-black/5"
              }`}
            >
              {t.booking.stepProduce.unitQuintal}
            </button>
          </div>
        </div>

        {quantityError && (
          <p className="text-xs font-semibold text-red-600">{quantityError}</p>
        )}

        <p className="text-xs text-ks-text/55 flex items-center gap-1.5">
          <Info className="h-3.5 w-3.5 text-ks-gold shrink-0" />
          {t.booking.stepProduce.quantityHelper}
        </p>
      </div>
    </div>
  );
}
