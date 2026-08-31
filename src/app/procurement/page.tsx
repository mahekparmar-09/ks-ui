"use client";

import { useState } from "react";
import Link from "next/link";
import AppShell from "@/components/layout/AppShell";
import { useLanguage } from "@/i18n/LanguageContext";
import type { Language } from "@/i18n/types";
import {
  MOCK_CURRENT_PROCUREMENT,
  MOCK_COMPLETED_PROCUREMENT,
  MOCK_REJECTED_PROCUREMENT,
} from "@/data/mockProcurementData";
import type { ProcurementDetails, JourneyStep } from "@/types/procurement";
import {
  CheckCircle2, Clock, AlertTriangle, XCircle, MapPin, Scale,
  IndianRupee, Ticket, Phone, ChevronRight, Info, ExternalLink,
} from "lucide-react";

const PROCUREMENTS = [MOCK_CURRENT_PROCUREMENT, MOCK_COMPLETED_PROCUREMENT, MOCK_REJECTED_PROCUREMENT];

export default function ProcurementPage() {
  const { t, language } = useLanguage();
  const [selected, setSelected] = useState<ProcurementDetails>(MOCK_CURRENT_PROCUREMENT);

  return (
    <AppShell>
      <div className="space-y-5">
        {/* Selector tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {PROCUREMENTS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelected(p)}
              className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition ${
                selected.id === p.id
                  ? "bg-ks-green-deep text-white shadow-sm"
                  : "border border-black/10 bg-white text-ks-text/70 hover:bg-ks-bg"
              }`}
            >
              <span>{p.produceEmoji}</span>
              <span>{language === "hi" ? p.produceNameHi : p.produceNameEn}</span>
              <StatusDot status={p.status} />
            </button>
          ))}
        </div>

        {/* Main content */}
        <ProcurementDetailView procurement={selected} language={language} t={t} />
      </div>
    </AppShell>
  );
}

/* ── Coloured status dot ───────────────────────────────────────────── */
function StatusDot({ status }: { status: string }) {
  const cls =
    status === "PAID"
      ? "bg-ks-green-deep"
      : status === "PAYMENT_PROCESSING"
      ? "bg-amber-400"
      : status === "REJECTED"
      ? "bg-red-500"
      : "bg-blue-400";
  return <span className={`h-2 w-2 rounded-full ${cls}`} />;
}

/* ── Procurement detail view ───────────────────────────────────────── */
function ProcurementDetailView({
  procurement: p,
  language,
  t,
}: {
  procurement: ProcurementDetails;
  language: Language;
  t: ReturnType<typeof useLanguage>["t"];
}) {
  const isRejected = p.status === "REJECTED";
  const isPaid = p.paymentStatus === "PAID";
  const isProcessing = p.paymentStatus === "PROCESSING";

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
      {/* Left: timeline + details */}
      <div className="space-y-5 lg:col-span-2">
        {/* Status banner */}
        {isRejected ? (
          <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4">
            <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-red-700">
                {language === "hi" ? "उपज स्वीकृत नहीं हुई" : "Produce Not Accepted"}
              </p>
              {p.rejectionReason && (
                <p className="mt-1 text-xs text-red-600/80 leading-relaxed">{p.rejectionReason}</p>
              )}
            </div>
          </div>
        ) : isPaid ? (
          <div className="flex items-center gap-3 rounded-2xl border border-ks-green-deep/20 bg-ks-green-deep/5 p-4">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-ks-green-deep" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-ks-green-deep">
                {language === "hi" ? "भुगतान पूर्ण हो गया" : "Payment Completed"}
              </p>
              {p.paymentDate && (
                <p className="text-xs text-ks-green-deep/70">{p.paymentDate}</p>
              )}
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
            <Clock className="h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-amber-800">
                {language === "hi" ? "भुगतान प्रक्रिया में है" : "Payment Processing"}
              </p>
              <p className="text-xs text-amber-700/80">
                {language === "hi" ? "24 घंटे के भीतर अनुमानित" : "Expected within 24 hours"}
              </p>
            </div>
          </div>
        )}

        {/* Timeline */}
        <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm sm:p-6">
          <h3 className="mb-5 text-sm font-bold text-ks-text">{t.procurementPage.timelineHeading}</h3>
          <ol className="relative space-y-0">
            {p.steps.map((step, idx) => (
              <TimelineStep key={step.id} step={step} language={language} isLast={idx === p.steps.length - 1} />
            ))}
          </ol>
        </div>

        {/* Produce details grid */}
        <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm sm:p-6">
          <h3 className="mb-4 text-sm font-bold text-ks-text">
            {language === "hi" ? "खरीद विवरण" : "Procurement Details"}
          </h3>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            <DetailCell
              icon={Scale}
              label={t.procurementPage.details.quantity}
              value={`${p.estimatedQuantity} ${p.unit}`}
            />
            {!isRejected && (
              <DetailCell
                icon={Scale}
                label={t.procurementPage.details.acceptedQuantity}
                value={`${p.acceptedQuantity} ${p.unit}`}
              />
            )}
            <DetailCell
              icon={Ticket}
              label={language === "hi" ? "टोकन" : "Token"}
              value={p.token}
            />
            {!isRejected && (
              <DetailCell
                icon={IndianRupee}
                label={t.procurementPage.details.appliedRate}
                value={`₹${p.appliedRate}/${p.unit}`}
              />
            )}
            {!isRejected && (
              <DetailCell
                icon={IndianRupee}
                label={t.procurementPage.details.totalAmount}
                value={`₹${p.totalAmount.toLocaleString("en-IN")}`}
                highlight
              />
            )}
            <DetailCell
              icon={MapPin}
              label={t.procurementPage.details.date}
              value={p.date}
            />
          </div>

          {/* Centre */}
          <div className="mt-4 flex items-start gap-2 rounded-xl bg-ks-bg/70 p-3 text-xs text-ks-text/70 border-t border-black/5 pt-4">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ks-green-deep" aria-hidden="true" />
            <div>
              <p className="font-bold text-ks-text">{p.centreName}</p>
              <p className="mt-0.5">{p.centreLocation}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right: payment summary + actions */}
      <div className="space-y-5">
        {/* Payment card */}
        {!isRejected && (
          <div className="rounded-2xl border border-ks-gold/30 bg-ks-gold-soft/60 p-5 shadow-sm">
            <p className="text-xs font-bold text-ks-green-deep/70">
              {t.procurementPage.details.paymentStatus}
            </p>
            <p
              className={`mt-1 text-2xl font-black ${
                isPaid ? "text-ks-green-deep" : "text-amber-700"
              }`}
            >
              ₹{p.totalAmount.toLocaleString("en-IN")}
            </p>
            <div className="mt-2 flex items-center gap-1.5">
              {isPaid ? (
                <CheckCircle2 className="h-4 w-4 text-ks-green-deep" aria-hidden="true" />
              ) : (
                <Clock className="h-4 w-4 text-amber-600" aria-hidden="true" />
              )}
              <span className={`text-xs font-bold ${isPaid ? "text-ks-green-deep" : "text-amber-700"}`}>
                {isPaid ? (language === "hi" ? "भुगतान हो गया" : "Paid") : (language === "hi" ? "प्रक्रिया में" : "Processing")}
              </span>
            </div>
            {p.transactionRef && (
              <p className="mt-2 text-[11px] text-ks-text/60">#{p.transactionRef}</p>
            )}
            {p.bankAccountMasked && (
              <p className="mt-1 text-[11px] text-ks-text/60">{p.bankAccountMasked}</p>
            )}
          </div>
        )}

        {/* Procurement ID */}
        <div className="rounded-2xl border border-black/5 bg-white p-4 shadow-sm">
          <p className="text-[11px] font-semibold text-ks-text/50">
            {language === "hi" ? "खरीद ID" : "Procurement ID"}
          </p>
          <p className="mt-1 font-extrabold text-ks-text">{p.procurementId}</p>
          <p className="mt-1 text-[11px] text-ks-text/50">
            {language === "hi" ? "बुकिंग:" : "Booking:"} {p.bookingId}
          </p>
        </div>

        {/* Action buttons */}
        <div className="space-y-3">
          <Link
            href="/payment"
            className="flex w-full items-center justify-between gap-2 rounded-xl border border-black/10 bg-white px-4 py-3 text-sm font-bold text-ks-green-deep shadow-sm transition hover:bg-ks-bg"
          >
            <span>{t.procurementPage.viewReceipt}</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          {isRejected && (
            <button
              type="button"
              className="flex w-full items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-bold text-amber-800 transition hover:bg-amber-100"
            >
              <span>{t.procurementPage.raiseGrievance}</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}

          <Link
            href="/help"
            className="flex w-full items-center justify-between gap-2 rounded-xl border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-ks-text/70 transition hover:bg-ks-bg"
          >
            <span>{t.procurementPage.contactSupport}</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Disclaimer */}
        <div className="flex items-start gap-2 rounded-xl bg-ks-bg px-3 py-2.5 text-[11px] text-ks-text/55">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>
            {language === "hi"
              ? "सभी डेटा प्रदर्शन उद्देश्य के लिए है।"
              : "All data shown is for demonstration purposes."}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ── Timeline step ──────────────────────────────────────────────────── */
function TimelineStep({
  step,
  language,
  isLast,
}: {
  step: JourneyStep;
  language: Language;
  isLast: boolean;
}) {
  const isCompleted = step.status === "completed";
  const isCurrent = step.status === "current";
  const isRejected = step.status === "rejected";
  const isUpcoming = step.status === "upcoming";

  const dotCls = isCompleted
    ? "bg-ks-green-deep border-ks-green-deep text-white"
    : isCurrent
    ? "bg-white border-ks-green-deep text-ks-green-deep ring-4 ring-ks-green-deep/10"
    : isRejected
    ? "bg-red-500 border-red-500 text-white"
    : "bg-white border-black/15 text-ks-text/30";

  const lineCls = isCompleted ? "bg-ks-green-deep" : isRejected ? "bg-red-300" : "bg-black/10";

  return (
    <li className="flex gap-4">
      {/* Left: dot + line */}
      <div className="flex flex-col items-center">
        <div
          className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition ${dotCls}`}
        >
          {isCompleted ? (
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          ) : isRejected ? (
            <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
          ) : isCurrent ? (
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          ) : null}
        </div>
        {!isLast && <div className={`mt-1 w-0.5 flex-1 ${lineCls}`} style={{ minHeight: 28 }} />}
      </div>

      {/* Right: label + desc + ts */}
      <div className={`pb-5 flex-1 ${isLast ? "" : ""}`}>
        <p
          className={`text-sm font-bold leading-tight ${
            isCompleted ? "text-ks-text" : isCurrent ? "text-ks-green-deep" : isRejected ? "text-red-700" : "text-ks-text/40"
          }`}
        >
          {language === "hi" ? step.labelHi : step.labelEn}
        </p>
        {(step.descriptionEn || step.descriptionHi) && (
          <p className="mt-0.5 text-xs text-ks-text/60 leading-relaxed">
            {language === "hi" ? step.descriptionHi : step.descriptionEn}
          </p>
        )}
        {step.timestamp && (
          <p className="mt-1 text-[11px] font-semibold text-ks-text/40">{step.timestamp}</p>
        )}
      </div>
    </li>
  );
}

/* ── Detail cell ────────────────────────────────────────────────────── */
function DetailCell({
  icon: Icon,
  label,
  value,
  highlight = false,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="rounded-xl bg-ks-bg/70 p-3">
      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-ks-text/55">
        <Icon className="h-3.5 w-3.5 text-ks-green-deep" aria-hidden="true" />
        {label}
      </div>
      <p className={`mt-1 text-sm font-extrabold ${highlight ? "text-ks-green-deep" : "text-ks-text"}`}>
        {value}
      </p>
    </div>
  );
}
