"use client";

import { useState } from "react";
import Link from "next/link";
import AppShell from "@/components/layout/AppShell";
import { useLanguage } from "@/i18n/LanguageContext";
import type { Language } from "@/i18n/types";

import HistoryFilters from "@/components/history/HistoryFilters";
import BookingHistoryCard from "@/components/history/BookingHistoryCard";
import ProcurementHistoryCard from "@/components/history/ProcurementHistoryCard";
import PaymentHistoryCard from "@/components/history/PaymentHistoryCard";
import type { HistoryTab, HistoryFilter, BookingHistoryItem, ProcurementHistoryItem, PaymentHistoryItem, AIAssessmentHistoryItem } from "@/types/history";
import {
  MOCK_BOOKING_HISTORY,
  MOCK_PROCUREMENT_HISTORY,
  MOCK_PAYMENT_HISTORY,
  MOCK_AI_ASSESSMENT_HISTORY,
  MOCK_PROFILE,
} from "@/data/mockHistoryData";
import {
  User, Phone, MapPin, Languages, Bell, Accessibility, ChevronRight,
  CheckCircle2, Clock, AlertTriangle, Sparkles, BarChart2, LogOut,
} from "lucide-react";

export default function HistoryPage() {
  const { t, language } = useLanguage();

  const [activeFilter, setActiveFilter] = useState<HistoryFilter>("all");

  const counts = {
    all:
      MOCK_BOOKING_HISTORY.length +
      MOCK_PROCUREMENT_HISTORY.length +
      MOCK_PAYMENT_HISTORY.length +
      MOCK_AI_ASSESSMENT_HISTORY.length,
    bookings: MOCK_BOOKING_HISTORY.length,
    procurement: MOCK_PROCUREMENT_HISTORY.length,
    payments: MOCK_PAYMENT_HISTORY.length,
    assessments: MOCK_AI_ASSESSMENT_HISTORY.length,
  };

  const filterLabels = {
    all: language === "hi" ? "सब कुछ" : "All",
    bookings: language === "hi" ? "बुकिंग" : t.historyPage.tabs.bookings,
    procurement: language === "hi" ? "खरीद" : t.historyPage.tabs.procurement,
    payments: language === "hi" ? "भुगतान" : t.historyPage.tabs.payments,
    assessments: language === "hi" ? "AI मूल्यांकन" : t.historyPage.tabs.assessments,
  };

  const showBookings = activeFilter === "all" || activeFilter === "bookings";
  const showProcurement = activeFilter === "all" || activeFilter === "procurement";
  const showPayments = activeFilter === "all" || activeFilter === "payments";
  const showAssessments = activeFilter === "all" || activeFilter === "assessments";

  const hasContent =
    (showBookings && MOCK_BOOKING_HISTORY.length > 0) ||
    (showProcurement && MOCK_PROCUREMENT_HISTORY.length > 0) ||
    (showPayments && MOCK_PAYMENT_HISTORY.length > 0) ||
    (showAssessments && MOCK_AI_ASSESSMENT_HISTORY.length > 0);

  return (
    <AppShell>
      <div className="space-y-5">

          <div className="space-y-5">
            {/* Filter chips */}
            <HistoryFilters
              activeFilter={activeFilter}
              onChange={setActiveFilter}
              counts={counts}
              labels={filterLabels}
            />

            {!hasContent && (
              <div className="rounded-2xl border border-black/5 bg-white p-10 text-center">
                <p className="text-sm text-ks-text/50">{t.historyPage.empty}</p>
              </div>
            )}

            {/* Bookings */}
            {showBookings && MOCK_BOOKING_HISTORY.length > 0 && (
              <section>
                {activeFilter === "all" && (
                  <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-ks-text/50">
                    {t.historyPage.tabs.bookings}
                  </h2>
                )}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {MOCK_BOOKING_HISTORY.map((item) => (
                    <BookingHistoryCard
                      key={item.id}
                      item={item}
                      language={language}
                      onViewDetails={() => alert(language === "hi" ? "विवरण जल्द ही उपलब्ध होगा!" : "View details coming soon!")}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Procurement */}
            {showProcurement && MOCK_PROCUREMENT_HISTORY.length > 0 && (
              <section>
                {activeFilter === "all" && (
                  <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-ks-text/50">
                    {t.historyPage.tabs.procurement}
                  </h2>
                )}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {MOCK_PROCUREMENT_HISTORY.map((item) => (
                    <ProcurementHistoryCard
                      key={item.id}
                      item={item}
                      language={language}
                      onViewDetails={() => alert(language === "hi" ? "विवरण जल्द ही उपलब्ध होगा!" : "View details coming soon!")}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Payments */}
            {showPayments && MOCK_PAYMENT_HISTORY.length > 0 && (
              <section>
                {activeFilter === "all" && (
                  <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-ks-text/50">
                    {t.historyPage.tabs.payments}
                  </h2>
                )}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {MOCK_PAYMENT_HISTORY.map((item) => (
                    <PaymentHistoryCard
                      key={item.id}
                      item={item}
                      language={language}
                      onViewDetails={() => alert(language === "hi" ? "विवरण जल्द ही उपलब्ध होगा!" : "View details coming soon!")}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* AI Assessments */}
            {showAssessments && MOCK_AI_ASSESSMENT_HISTORY.length > 0 && (
              <section>
                {activeFilter === "all" && (
                  <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-ks-text/50">
                    {t.historyPage.tabs.assessments}
                  </h2>
                )}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {MOCK_AI_ASSESSMENT_HISTORY.map((item) => (
                    <AIAssessmentCard key={item.id} item={item} language={language} />
                  ))}
                </div>
              </section>
            )}
          </div>

      </div>
    </AppShell>
  );
}

/* ── AI Assessment mini-card ────────────────────────────────────────── */
function AIAssessmentCard({
  item,
  language,
}: {
  item: AIAssessmentHistoryItem;
  language: Language;
}) {
  const produceName = language === "hi" ? item.produceNameHi : item.produceNameEn;
  const isHighConf = item.confidencePercent >= 85;
  const isMedConf = item.confidencePercent >= 70 && item.confidencePercent < 85;

  return (
    <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm transition hover:border-ks-green-deep/30 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ks-bg text-2xl border border-black/5">
            {item.produceEmoji}
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-ks-text">{produceName}</h3>
              <Sparkles className="h-3.5 w-3.5 text-ks-gold" aria-hidden="true" />
            </div>
            <p className="text-xs font-semibold text-ks-text/60">{item.assessmentDate}</p>
          </div>
        </div>
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${
            item.grade === "Grade A"
              ? "bg-ks-green-leaf/15 text-ks-green-deep"
              : item.grade === "Grade B"
              ? "bg-amber-100 text-amber-800"
              : "bg-red-100 text-red-700"
          }`}
        >
          {item.grade}
        </span>
      </div>

      {/* Confidence bar */}
      <div className="mt-4 rounded-xl bg-ks-bg/80 p-3">
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="font-semibold text-ks-text/70">
            {language === "hi" ? "विश्वसनीयता" : "Confidence"}
          </span>
          <span
            className={`font-extrabold ${
              isHighConf ? "text-ks-green-deep" : isMedConf ? "text-amber-700" : "text-red-600"
            }`}
          >
            {item.confidencePercent}%
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-black/10">
          <div
            className={`h-full rounded-full transition-all ${
              isHighConf ? "bg-ks-green-deep" : isMedConf ? "bg-amber-500" : "bg-red-500"
            }`}
            style={{ width: `${item.confidencePercent}%` }}
          />
        </div>
      </div>

      {/* Observations */}
      {item.observations.length > 0 && (
        <ul className="mt-3 space-y-1">
          {item.observations.slice(0, 2).map((obs, i) => (
            <li key={i} className="flex items-start gap-1.5 text-xs text-ks-text/70">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ks-green-deep" aria-hidden="true" />
              {obs}
            </li>
          ))}
        </ul>
      )}

      {/* Price range */}
      {item.referencePriceMin && (
        <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-ks-text/70 border-t border-black/5 pt-3">
          <BarChart2 className="h-3.5 w-3.5 text-ks-gold shrink-0" aria-hidden="true" />
          <span>
            {language === "hi" ? "संदर्भ मूल्य:" : "Ref. Price:"}{" "}
            <strong className="text-ks-green-deep">
              ₹{item.referencePriceMin}–{item.referencePriceMax}
            </strong>{" "}
            {item.referenceUnit}
          </span>
        </div>
      )}
    </div>
  );
}

