import { Ticket } from "lucide-react";
import Card from "@/components/common/Card";
import Button from "@/components/common/Button";
import { formatMessage } from "@/lib/format";
import type { Translations } from "@/i18n/types";

export default function TokenCalledBanner({
  t,
  farmerToken,
  counter,
}: {
  t: Translations;
  farmerToken: string;
  counter: string;
}) {
  return (
    <Card className="border-2 border-ks-green-deep bg-ks-green-deep p-5 text-white sm:p-6" as="section">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15">
          <Ticket className="h-5.5 w-5.5" aria-hidden="true" />
        </span>
        <div className="flex-1">
          <h3 className="text-base font-extrabold">{t.queuePage.tokenCalled.heading}</h3>
          <p className="mt-1 text-2xl font-extrabold tracking-wide text-ks-gold">{farmerToken}</p>
          <p className="mt-1 text-sm text-white/85">
            {formatMessage(t.queuePage.tokenCalled.message, { counter })}
          </p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button
          href="/procurement"
          className="bg-ks-gold text-ks-green-deep hover:bg-ks-gold/90 px-5 py-2.5 text-xs"
        >
          {t.queuePage.tokenCalled.viewProcurement}
        </Button>
        <Button
          variant="secondary"
          className="border-white/40 text-white hover:bg-white/10 px-5 py-2.5 text-xs"
        >
          {t.queuePage.centre.getDirections}
        </Button>
      </div>
    </Card>
  );
}
