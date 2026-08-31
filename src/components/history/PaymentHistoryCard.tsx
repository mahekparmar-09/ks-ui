import { CheckCircle2, Clock, XCircle, AlertTriangle, IndianRupee, Building, ChevronRight } from "lucide-react";
import type { PaymentHistoryItem } from "@/types/history";
import type { Language } from "@/i18n/types";

interface PaymentHistoryCardProps {
  item: PaymentHistoryItem;
  language: Language;
  onViewDetails: (item: PaymentHistoryItem) => void;
}

export default function PaymentHistoryCard({
  item,
  language,
  onViewDetails,
}: PaymentHistoryCardProps) {
  const produceName = language === "hi" ? item.produceNameHi : item.produceNameEn;

  const statusConfig = {
    PAID: {
      label: language === "hi" ? "भुगतान सफल" : "Paid",
      icon: CheckCircle2,
      cls: "bg-ks-green-leaf/15 text-ks-green-deep",
    },
    PROCESSING: {
      label: language === "hi" ? "प्रक्रिया में" : "Processing",
      icon: Clock,
      cls: "bg-amber-100 text-amber-800",
    },
    FAILED: {
      label: language === "hi" ? "विफल" : "Failed",
      icon: XCircle,
      cls: "bg-red-100 text-red-700",
    },
    EXCEPTION: {
      label: language === "hi" ? "समस्या" : "Exception",
      icon: AlertTriangle,
      cls: "bg-orange-100 text-orange-800",
    },
  }[item.status];

  const StatusIcon = statusConfig.icon;

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-black/5 bg-white p-5 shadow-sm transition hover:border-ks-green-deep/30 hover:shadow-md">
      <div>
        {/* Top bar */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ks-bg text-2xl border border-black/5">
              {item.produceEmoji}
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-ks-text sm:text-lg">{produceName}</h3>
                <span className="text-xs font-semibold text-ks-text/40">#{item.transactionRef}</span>
              </div>
              <p className="text-xs font-semibold text-ks-text/60">{item.date}</p>
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${statusConfig.cls}`}
          >
            <StatusIcon className="h-3.5 w-3.5" aria-hidden="true" />
            {statusConfig.label}
          </span>
        </div>

        {/* Amount hero */}
        <div className="mt-4 rounded-xl bg-ks-gold-soft/70 p-4 border border-ks-gold/30">
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-bold text-ks-green-deep">
              {language === "hi" ? "हस्तांतरित राशि" : "Transfer Amount"}
            </span>
            <span className="text-xl font-black text-ks-green-deep sm:text-2xl">
              ₹{item.amount.toLocaleString("en-IN")}
            </span>
          </div>

          <div className="mt-2 flex items-center gap-1.5 text-xs text-ks-text/70 border-t border-ks-gold/30 pt-2">
            <Building className="h-3.5 w-3.5 shrink-0 text-ks-green-deep" aria-hidden="true" />
            <span className="truncate">{item.bankAccountMasked || item.paymentMode}</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between border-t border-black/5 pt-3">
        <span className="text-xs text-ks-text/60">
          {language === "hi" ? "प्रत्यक्ष बैंक हस्तांतरण" : "Direct DBT Transfer"}
        </span>
        <button
          type="button"
          onClick={() => onViewDetails(item)}
          className="inline-flex items-center gap-1 text-xs font-bold text-ks-green-deep hover:underline"
        >
          <span>{language === "hi" ? "लेनदेन विवरण" : "View Details"}</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
