"use client";

import { useState, useRef } from "react";
import AppShell from "@/components/layout/AppShell";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  SUPPORTED_VEGETABLES,
  generateAssessmentResult,
} from "@/data/mockAiQualityData";
import type { SupportedVegetable, AssessmentStage, QualityAssessmentResult } from "@/types/aiQuality";
import {
  Camera, ImagePlus, X, CheckCircle2, AlertTriangle, Sparkles,
  RotateCcw, Info, ChevronRight, Leaf,
} from "lucide-react";

export default function CropQualityPage() {
  const { t, language } = useLanguage();
  const [stage, setStage] = useState<AssessmentStage>("select");
  const [selectedVeg, setSelectedVeg] = useState<SupportedVegetable | null>(null);
  const [imageCount, setImageCount] = useState(0);
  const [result, setResult] = useState<QualityAssessmentResult | null>(null);
  const [isAnalysing, setIsAnalysing] = useState(false);

  function handleSelectVeg(veg: SupportedVegetable) {
    setSelectedVeg(veg);
    setStage("upload");
    setImageCount(0);
    setResult(null);
  }

  function handleAddImage() {
    setImageCount((c) => Math.min(c + 1, 5));
  }

  function handleRemoveImage() {
    setImageCount((c) => Math.max(c - 1, 0));
  }

  async function handleAnalyse() {
    if (!selectedVeg) return;
    setIsAnalysing(true);
    setStage("analysing");
    // Simulate analysis delay
    await new Promise((r) => setTimeout(r, 2000));
    setResult(generateAssessmentResult(selectedVeg, imageCount));
    setStage("result");
    setIsAnalysing(false);
  }

  function handleNewAssessment() {
    setStage("select");
    setSelectedVeg(null);
    setImageCount(0);
    setResult(null);
  }

  return (
    <AppShell>
      {/* Demo notice */}
      <div className="mb-5 flex items-start gap-2 rounded-xl bg-ks-gold-soft px-4 py-3 text-xs text-ks-green-deep">
        <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{t.cropQualityPage.demoNotice}</span>
      </div>

      {/* STAGE: Select Produce */}
      {stage === "select" && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-base font-bold text-ks-text sm:text-lg">{t.cropQualityPage.selectProduce}</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {SUPPORTED_VEGETABLES.map((veg) => (
                <button
                  key={veg.id}
                  type="button"
                  onClick={() => handleSelectVeg(veg)}
                  className="flex flex-col items-center gap-2 rounded-2xl border border-black/5 bg-ks-bg p-4 text-center transition hover:border-ks-green-deep/40 hover:bg-ks-green-deep/5 hover:shadow-sm active:scale-95"
                >
                  <span className="text-3xl">{veg.emoji}</span>
                  <span className="text-xs font-bold text-ks-text leading-tight">
                    {language === "hi" ? veg.nameHi : veg.nameEn}
                  </span>
                  <span className="rounded-full bg-ks-green-leaf/15 px-2 py-0.5 text-[10px] font-bold text-ks-green-deep">
                    {veg.typicalGrade}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Info card */}
          <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-ks-gold-soft">
                <Leaf className="h-5 w-5 text-ks-gold" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-ks-text">
                  {language === "hi" ? "यह कैसे काम करता है" : "How it works"}
                </h3>
                <ul className="mt-2 space-y-1.5">
                  {[
                    language === "hi" ? "अपनी उपज चुनें" : "Select your produce",
                    language === "hi" ? "अच्छी रोशनी में 1-3 तस्वीरें लें" : "Take 1–3 clear photos in good light",
                    language === "hi" ? "AI विश्लेषण चलाएं" : "Run the AI analysis",
                    language === "hi" ? "अनुमानित ग्रेड और मूल्य देखें" : "See estimated grade & price range",
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-ks-text/70">
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-ks-green-deep text-[9px] font-bold text-white mt-0.5">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STAGE: Upload */}
      {stage === "upload" && selectedVeg && (
        <div className="space-y-5">
          {/* Selected produce header */}
          <div className="flex items-center gap-3 rounded-2xl border border-black/5 bg-white p-4 shadow-sm">
            <span className="text-3xl">{selectedVeg.emoji}</span>
            <div className="flex-1">
              <p className="text-xs font-semibold text-ks-text/50">
                {language === "hi" ? "चयनित उपज" : "Selected Produce"}
              </p>
              <p className="text-base font-extrabold text-ks-text">
                {language === "hi" ? selectedVeg.nameHi : selectedVeg.nameEn}
              </p>
            </div>
            <button
              type="button"
              onClick={handleNewAssessment}
              className="text-xs font-bold text-ks-green-deep hover:underline"
            >
              {language === "hi" ? "बदलें" : "Change"}
            </button>
          </div>

          {/* Upload area */}
          <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-base font-bold text-ks-text">{t.cropQualityPage.uploadHeading}</h2>
            <p className="mt-1 text-xs text-ks-text/60">{t.cropQualityPage.uploadHint}</p>

            {/* Mock image slots */}
            <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5">
              {Array.from({ length: imageCount }).map((_, i) => (
                <div
                  key={i}
                  className="relative aspect-square overflow-hidden rounded-xl border-2 border-ks-green-deep/30 bg-ks-bg"
                >
                  <div className="flex h-full w-full items-center justify-center">
                    <span className="text-3xl opacity-40">{selectedVeg.emoji}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    aria-label={t.cropQualityPage.removeImage}
                    className="absolute right-1 top-1 rounded-full bg-red-500 p-0.5 text-white hover:bg-red-600"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}

              {imageCount < 5 && (
                <button
                  type="button"
                  onClick={handleAddImage}
                  className="aspect-square rounded-xl border-2 border-dashed border-black/15 bg-ks-bg/50 transition hover:border-ks-green-deep/40 hover:bg-ks-green-deep/5"
                >
                  <div className="flex h-full w-full flex-col items-center justify-center gap-1">
                    <ImagePlus className="h-5 w-5 text-ks-text/40" aria-hidden="true" />
                    <span className="text-[10px] font-semibold text-ks-text/40">
                      {imageCount === 0 ? (language === "hi" ? "जोड़ें" : "Add") : t.cropQualityPage.addAnother}
                    </span>
                  </div>
                </button>
              )}
            </div>

            {/* Action buttons */}
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={handleAddImage}
                disabled={imageCount >= 5}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-black/10 bg-ks-bg py-3 text-sm font-semibold text-ks-text transition hover:bg-ks-gold-soft disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Camera className="h-4 w-4" aria-hidden="true" />
                {t.cropQualityPage.takePhoto}
              </button>
            </div>

            {imageCount > 0 && (
              <button
                type="button"
                onClick={handleAnalyse}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-ks-green-deep py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-ks-green-deep/90"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                {t.cropQualityPage.analyseButton}
              </button>
            )}
          </div>
        </div>
      )}

      {/* STAGE: Analysing */}
      {stage === "analysing" && (
        <div className="flex min-h-[300px] flex-col items-center justify-center gap-5 rounded-2xl border border-black/5 bg-white p-10 shadow-sm">
          <div className="relative flex h-20 w-20 items-center justify-center">
            <div className="absolute h-full w-full animate-spin rounded-full border-4 border-ks-green-deep/10 border-t-ks-green-deep" />
            <Sparkles className="h-8 w-8 text-ks-gold" aria-hidden="true" />
          </div>
          <div className="text-center">
            <p className="text-base font-bold text-ks-text">{t.cropQualityPage.analysing}</p>
            <p className="mt-1 text-xs text-ks-text/60">
              {language === "hi" ? "कृपया प्रतीक्षा करें..." : "Please wait..."}
            </p>
          </div>
        </div>
      )}

      {/* STAGE: Result */}
      {stage === "result" && result && selectedVeg && (
        <div className="space-y-5">
          {/* Result headline */}
          <div
            className={`rounded-2xl border p-5 shadow-sm sm:p-6 ${
              result.grade === "Grade A"
                ? "border-ks-green-deep/20 bg-ks-green-deep/5"
                : result.grade === "Grade B"
                ? "border-amber-300/50 bg-amber-50"
                : "border-red-300/50 bg-red-50"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="text-4xl">{selectedVeg.emoji}</span>
                <div>
                  <p className="text-xs font-semibold text-ks-text/60">{t.cropQualityPage.resultHeading}</p>
                  <h2 className="text-xl font-black text-ks-text sm:text-2xl">
                    {language === "hi" ? selectedVeg.nameHi : selectedVeg.nameEn}
                  </h2>
                </div>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-extrabold ${
                  result.grade === "Grade A"
                    ? "bg-ks-green-deep text-white"
                    : result.grade === "Grade B"
                    ? "bg-amber-500 text-white"
                    : "bg-red-500 text-white"
                }`}
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                {result.grade}
              </span>
            </div>

            {/* Confidence */}
            <div className="mt-4 border-t border-black/10 pt-4">
              <div className="mb-1.5 flex justify-between text-xs">
                <span className="font-semibold text-ks-text/70">{t.cropQualityPage.confidenceLabel}</span>
                <span className="font-extrabold text-ks-green-deep">
                  {result.confidence}% · {result.confidenceLevel}
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-black/10">
                <div
                  className={`h-full rounded-full ${
                    result.grade === "Grade A" ? "bg-ks-green-deep" : "bg-amber-500"
                  }`}
                  style={{ width: `${result.confidence}%` }}
                />
              </div>
            </div>
          </div>

          {/* Observations */}
          <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-bold text-ks-text">{t.cropQualityPage.explanationLabel}</h3>
            <ul className="mt-3 space-y-2">
              {result.observations.map((obs, i) => (
                <li key={i} className="flex items-start gap-2">
                  {obs.type === "positive" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ks-green-deep" aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
                  )}
                  <span className="text-sm text-ks-text/80">
                    {language === "hi" ? obs.textHi : obs.textEn}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Price reference */}
          <div className="rounded-2xl border border-ks-gold/30 bg-ks-gold-soft/60 p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-ks-green-deep/70">{t.cropQualityPage.priceRangeLabel}</p>
                <p className="mt-0.5 text-2xl font-black text-ks-green-deep">
                  ₹{result.priceRange.min.toLocaleString("en-IN")} –{" "}
                  ₹{result.priceRange.max.toLocaleString("en-IN")}
                </p>
                <p className="text-xs text-ks-text/60">{result.priceRange.unit}</p>
              </div>
            </div>
            <p className="mt-2 text-[11px] text-ks-text/60">
              {t.cropQualityPage.assessedOn} {result.assessedAt}
            </p>
          </div>

          {/* Disclaimer */}
          <div className="flex items-start gap-2 rounded-xl bg-ks-bg px-4 py-3 text-[11px] text-ks-text/60">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.cropQualityPage.disclaimer}</span>
          </div>

          {/* New assessment CTA */}
          <button
            type="button"
            onClick={handleNewAssessment}
            className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-ks-green-deep/20 py-3.5 text-sm font-bold text-ks-green-deep transition hover:bg-ks-green-deep hover:text-white"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            {t.cropQualityPage.newAssessment}
          </button>
        </div>
      )}
    </AppShell>
  );
}
