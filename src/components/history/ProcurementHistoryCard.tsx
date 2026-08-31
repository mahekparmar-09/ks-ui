import { CheckCircle2, Clock, MapPin, IndianRupee, Scale, ChevronRight } from "lucide-react";
import type { ProcurementHistoryItem } from "@/types/history";
import type { Language } from "@/i18n/types";

interface ProcurementHistoryCardProps {
  item: ProcurementHistoryItem;
  language: Language;
  onViewDetails: (item: ProcurementHistoryItem) => void;
}

export default function ProcurementHistoryCard({
  item,
  language,
  onViewDetails,
}: ProcurementHistoryCardProps) {
  const produceName = language === "hi" ? item.produceNameHi : item.produceNameEn;

  const isPaid = item.paymentStatus === "PAID";

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-black/5 bg-white p-5 shadow-sm transition hover:border-ks-green-deep/30 hover:shadow-md">
      <div>
        {/* Top produce & status header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ks-gold-soft text-2xl border border-ks-gold/30">
              {item.produceEmoji}
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-ks-text sm:text-lg">{produceName}</h3>
                <span className="rounded bg-black/5 px-2 py-0.5 text-[10px] font-bold text-ks-text/60">
                  {item.qualityGrade}
                </span>
              </div>
              <p className="text-xs font-semibold text-ks-text/60">{item.date}</p>
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
              isPaid ? "bg-ks-green-leaf/15 text-ks-green-deep" : "bg-amber-100 text-amber-800"
            }`}
          >
            {isPaid ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{language === "hi" ? "भुगतान हो गया" : "✓ Paid"}</span>
              </>
            ) : (
              <>
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{language === "hi" ? "भुगतान प्रक्रिया में" : "Processing"}</span>
              </>
            )}
          </span>
        </div>

        {/* Centre info */}
        <div className="mt-3 flex items-center gap-1.5 text-xs text-ks-text/70">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-ks-green-deep" aria-hidden="true" />
          <span className="truncate">{item.centreName}</span>
        </div>

        {/* Metrics Grid */}
        <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-ks-bg/80 p-3.5">
          <div>
            <span className="flex items-center gap-1 text-[11px] font-semibold text-ks-text/60">
              <Scale className="h-3.5 w-3.5 text-ks-green-deep" aria-hidden="true" />
              {language === "hi" ? "स्वीकृत मात्रा" : "Accepted Qty"}
            </span>
            <p className="mt-0.5 text-sm font-extrabold text-ks-text">
              {item.acceptedQuantity} {item.unit}
            </p>
          </div>

          <div>
            <span className="flex items-center gap-1 text-[11px] font-semibold text-ks-text/60">
              <IndianRupee className="h-3.5 w-3.5 text-ks-green-deep" aria-hidden="true" />
              {language === "hi" ? "कुल राशि" : "Total Amount"}
            </span>
            <p className="mt-0.5 text-base font-black text-ks-green-deep">
              ₹{item.totalAmount.toLocaleString("en-IN")}
            </p>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="mt-4 flex items-center justify-between border-t border-black/5 pt-3">
        <span className="text-[11px] font-semibold text-ks-text/50">
          #{item.procurementId}
        </span>
        <button
          type="button"
          onClick={() => onViewDetails(item)}
          className="inline-flex items-center gap-1 text-xs font-bold text-ks-green-deep hover:underline"
        >
          <span>{language === "hi" ? "रसीद व विवरण" : "View Details"}</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
