import { Clock3, CheckCircle2 } from "lucide-react";
import Card from "@/components/common/Card";
import Button from "@/components/common/Button";
import StatusBadge from "@/components/common/StatusBadge";
import type { Translations } from "@/i18n/types";
import type { Payment } from "@/types/farmer";
import { formatCurrencyINR } from "@/lib/format";

export default function PaymentSummary({ t, payment }: { t: Translations; payment: Payment }) {
  const isCompleted = payment.status === "COMPLETED";

  return (
    <Card className="p-5 sm:p-6" as="section">
      <h3 className="text-base font-bold text-ks-text">{t.payment.heading}</h3>

      <p className="mt-3 text-3xl font-extrabold text-ks-text">{formatCurrencyINR(payment.amount)}</p>

      <div className="mt-2">
        <StatusBadge
          label={isCompleted ? t.payment.completed : t.payment.processing}
          tone={isCompleted ? "success" : "gold"}
          icon={isCompleted ? CheckCircle2 : Clock3}
        />
      </div>

      <p className="mt-3 text-xs text-ks-text/55">{t.payment.note}</p>

      <div className="mt-4">
        <Button href="/payment" variant="secondary" fullWidth className="sm:w-auto">
          {isCompleted ? t.payment.viewReceipt : t.payment.viewPayment}
        </Button>
      </div>
    </Card>
  );
}
