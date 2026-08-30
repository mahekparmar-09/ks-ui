"use client";

import { RotateCw } from "lucide-react";
import type { Translations, Language } from "@/i18n/types";
import { formatMessage, formatRelativeSeconds } from "@/lib/format";

interface Props {
  t: Translations;
  language: Language;
  secondsSinceUpdate: number;
  onRefresh: () => void;
  isRefreshing: boolean;
}

export default function LiveUpdateIndicator({ t, language, secondsSinceUpdate, onRefresh, isRefreshing }: Props) {
  const updatedText =
    secondsSinceUpdate < 5
      ? t.queuePage.liveUpdate.justNow
      : formatMessage(t.queuePage.liveUpdate.updated, {
          time: formatRelativeSeconds(secondsSinceUpdate, language),
        });

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white px-4 py-2.5 shadow-sm">
      <div className="flex items-center gap-2 text-xs font-semibold text-ks-green-deep">
        <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
          <span className="ks-pulse-dot absolute inline-flex h-full w-full rounded-full bg-ks-green-leaf" />
        </span>
        {t.queuePage.liveUpdate.live}
        <span className="text-ks-text/40">•</span>
        <span className="font-medium text-ks-text/50" suppressHydrationWarning>{updatedText}</span>
      </div>
      <button
        type="button"
        onClick={onRefresh}
        disabled={isRefreshing}
        aria-label={t.common.refresh}
        className="flex items-center gap-1.5 rounded-full border border-ks-green-deep/20 px-3 py-1.5 text-xs font-semibold text-ks-green-deep transition hover:bg-ks-gold-soft disabled:opacity-50"
      >
        <RotateCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`} aria-hidden="true" />
        {t.common.refresh}
      </button>
    </div>
  );
}
