import { Footprints } from "lucide-react";
import Card from "@/components/common/Card";
import Button from "@/components/common/Button";
import type { Translations } from "@/i18n/types";

export default function TurnApproachingBanner({ t }: { t: Translations }) {
  return (
    <Card className="border-2 border-ks-gold bg-ks-gold-soft p-5 sm:p-6" as="section">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ks-gold text-ks-green-deep">
          <Footprints className="h-5.5 w-5.5" aria-hidden="true" />
        </span>
        <div className="flex-1">
          <h3 className="text-base font-extrabold text-ks-green-deep">{t.queuePage.turnApproaching.heading}</h3>
          <p className="mt-1 text-sm text-ks-text/70">{t.queuePage.turnApproaching.message}</p>
          <p className="mt-1 text-xs font-semibold text-ks-green-deep">{t.queuePage.turnApproaching.keepReady}</p>
        </div>
      </div>
      <div className="mt-4">
        <Button variant="primary" className="px-5 py-2.5 text-xs">
          {t.queuePage.centre.getDirections}
        </Button>
      </div>
    </Card>
  );
}
