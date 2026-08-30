import { Compass, Footprints, BellRing } from "lucide-react";
import Card from "@/components/common/Card";
import type { Translations } from "@/i18n/types";

export type FarmerAction = "not_immediate" | "approaching" | "called";

export default function WhatToDoCard({ t, action }: { t: Translations; action: FarmerAction }) {
  const content = {
    not_immediate: { icon: Compass, ...t.queuePage.whatToDo.notImmediate },
    approaching: { icon: Footprints, ...t.queuePage.whatToDo.approaching },
    called: { icon: BellRing, ...t.queuePage.whatToDo.called },
  }[action];

  const Icon = content.icon;

  return (
    <Card className="border-2 border-ks-green-deep/15 bg-ks-green-deep/[0.04] p-5 sm:p-6" as="section">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ks-green-deep text-white">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-sm font-bold text-ks-text/70">{t.queuePage.whatToDo.heading}</h3>
          <p className="mt-1 text-base font-bold text-ks-text">{content.line1}</p>
          <p className="mt-0.5 text-sm text-ks-text/65">{content.line2}</p>
        </div>
      </div>
    </Card>
  );
}
