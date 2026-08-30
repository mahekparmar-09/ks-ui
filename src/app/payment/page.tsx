"use client";

import { useState } from "react";
import Link from "next/link";
import AppShell from "@/components/layout/AppShell";
import { useLanguage } from "@/i18n/LanguageContext";
import { MOCK_PAYMENT_HISTORY, MOCK_PROFILE } from "@/data/mockHistoryData";
import type { PaymentHistoryItem } from "@/types/history";
import { downloadPaymentReceipt, printPaymentReceipt } from "@/lib/receiptDownload";
import {
  CheckCircle2, Clock, AlertTriangle, IndianRupee, Building,
  Download, ExternalLink, Info, Printer, FileText,
} from "lucide-react";

export default function PaymentPage() {
  const { t, language } = useLanguage();
  const payments = MOCK_PAYMENT_HISTORY;
  const latestPaid = payments.find((p) => p.status === "PAID") || payments[0];
  const processing = payments.find((p) => p.status === "PROCESSING");

  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  function handleDownload(item: PaymentHistoryItem) {
    downloadPaymentReceipt(item, MOCK_PROFILE, language);
    setDownloadSuccess(
      language === "hi"
        ? `रसीद #${item.transactionRef} डाउनलोड हो गई!`
        : `Receipt #${item.transactionRef} downloaded!`
    );
    setTimeout(() => setDownloadSuccess(null), 4000);
  }

  function handlePrint(item: PaymentHistoryItem) {
    printPaymentReceipt(item, MOCK_PROFILE, language);
  }

  return (
    <AppShell>
      <div className="space-y-5">
        {/* Download success banner */}
        {downloadSuccess && (
          <div className="flex items-center gap-2 rounded-2xl border border-ks-green-deep/20 bg-ks-green-deep/10 px-4 py-3 text-sm font-bold text-ks-green-deep animate-fadeIn">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-ks-green-deep" />
            <span>{downloadSuccess}</span>
          </div>
        )}

        {/* Processing payment highlight */}
        {processing && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100">
                  <Clock className="h-5 w-5 text-amber-700" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-amber-700/70">{t.paymentPage.statusProcessing}</p>
                  <p className="text-xl font-black text-amber-800">
                    ₹{processing.amount.toLocaleString("en-IN")}
                  </p>
                </div>
              </div>
              <span className="text-2xl">{processing.produceEmoji}</span>
            </div>
            <p className="mt-2 text-xs text-amber-700/80">
              {language === "hi"
                ? "आपका भुगतान प्रक्रिया में है। सामान्यतः 24 घंटे के भीतर जमा हो जाता है।"
                : "Your payment is being processed and will usually be credited within 24 hours."}
            </p>
          </div>
        )}

        {/* Latest paid */}
        {latestPaid && (
          <div className="rounded-2xl border border-ks-green-deep/20 bg-ks-green-deep/5 p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ks-green-leaf/20">
                  <CheckCircle2 className="h-5 w-5 text-ks-green-deep" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-ks-green-deep/70">{t.paymentPage.statusCompleted}</p>
                  <p className="text-2xl font-black text-ks-green-deep">
                    ₹{latestPaid.amount.toLocaleString("en-IN")}
                  </p>
                </div>
              </div>
              <span className="text-2xl">{latestPaid.produceEmoji}</span>
            </div>
            <div className="mt-3 border-t border-ks-green-deep/10 pt-3 space-y-1.5">
              <PaymentDetailRow
                label={language === "hi" ? "तारीख" : t.paymentPage.dateLabel}
                value={latestPaid.date}
              />
              <PaymentDetailRow
                label={t.paymentPage.referenceLabel}
                value={`#${latestPaid.transactionRef}`}
              />
              {latestPaid.bankAccountMasked && (
                <PaymentDetailRow
                  label={t.paymentPage.bankLabel}
                  value={latestPaid.bankAccountMasked}
                />
              )}
            </div>
          </div>
        )}

        {/* All payments list */}
        <div className="rounded-2xl border border-black/5 bg-white shadow-sm">
          <div className="border-b border-black/5 px-5 py-3 flex items-center justify-between">
            <h2 className="text-sm font-bold text-ks-text">
              {language === "hi" ? "सभी भुगतान" : "All Payments"}
            </h2>
            <span className="text-xs font-semibold text-ks-text/50">
              {payments.length} {language === "hi" ? "लेनदेन" : "records"}
            </span>
          </div>
          <ul className="divide-y divide-black/5">
            {payments.map((payment) => (
              <li key={payment.id} className="flex items-center gap-3 px-5 py-4 sm:gap-4">
                {/* Status icon */}
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                    payment.status === "PAID"
                      ? "bg-ks-green-leaf/15"
                      : payment.status === "PROCESSING"
                      ? "bg-amber-100"
                      : "bg-red-100"
                  }`}
                >
                  {payment.status === "PAID" ? (
                    <CheckCircle2 className="h-5 w-5 text-ks-green-deep" aria-hidden="true" />
                  ) : payment.status === "PROCESSING" ? (
                    <Clock className="h-5 w-5 text-amber-600" aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="h-5 w-5 text-red-500" aria-hidden="true" />
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm">{payment.produceEmoji}</span>
                    <p className="text-sm font-bold text-ks-text truncate">
                      {language === "hi" ? payment.produceNameHi : payment.produceNameEn}
                    </p>
                  </div>
                  <p className="text-xs text-ks-text/55">{payment.date} · #{payment.transactionRef}</p>
                </div>

                {/* Amount & Actions */}
                <div className="text-right shrink-0 flex items-center gap-3">
                  <div>
                    <p
                      className={`text-base font-extrabold ${
                        payment.status === "PAID" ? "text-ks-green-deep" : "text-amber-700"
                      }`}
                    >
                      ₹{payment.amount.toLocaleString("en-IN")}
                    </p>
                    <p className="text-[11px] text-ks-text/50">
                      {payment.status === "PAID"
                        ? language === "hi"
                          ? "भुगतान हो गया"
                          : "Paid"
                        : language === "hi"
                        ? "प्रक्रिया में"
                        : "Processing"}
                    </p>
                  </div>

                  {payment.status === "PAID" && (
                    <button
                      type="button"
                      onClick={() => handleDownload(payment)}
                      aria-label="Download Receipt"
                      title={language === "hi" ? "रसीद डाउनलोड करें" : "Download Receipt"}
                      className="hidden sm:flex h-8 w-8 items-center justify-center rounded-lg border border-black/10 text-ks-green-deep hover:bg-ks-green-deep/10 transition"
                    >
                      <Download className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* DBT info card */}
        <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
          <div className="flex items-start gap-3">
            <Building className="mt-0.5 h-5 w-5 shrink-0 text-ks-green-deep" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-ks-text">
                {language === "hi" ? "भुगतान के बारे में" : "About Your Payment"}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ks-text/65">{t.paymentPage.note}</p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => handleDownload(latestPaid)}
            className="flex items-center justify-center gap-2 rounded-xl bg-ks-green-deep py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-ks-green-deep/90 active:scale-[0.99]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{t.paymentPage.downloadReceipt}</span>
          </button>

          <Link
            href="/help"
            className="flex items-center justify-center gap-2 rounded-xl border border-black/10 bg-white py-3.5 text-sm font-semibold text-ks-text/80 shadow-2xs transition hover:bg-ks-bg"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span>{t.paymentPage.needHelp}</span>
          </Link>
        </div>

        {/* Demo notice */}
        <div className="flex items-start gap-2 rounded-xl bg-ks-bg px-4 py-3 text-[11px] text-ks-text/55">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>
            {language === "hi"
              ? "यह प्रदर्शन डेटा है। वास्तविक भुगतान PFMS/DBT के माध्यम से होते हैं।"
              : "This is demonstration data. Real payments are processed via PFMS/DBT."}
          </span>
        </div>
      </div>
    </AppShell>
  );
}

function PaymentDetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-xs">
      <span className="text-ks-text/60">{label}</span>
      <span className="font-bold text-ks-text">{value}</span>
    </div>
  );
}
