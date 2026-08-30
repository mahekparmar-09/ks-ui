"use client";

import Link from "next/link";
import { ArrowRight, Ticket, Users, Clock, Info } from "lucide-react";
import Button from "@/components/common/Button";
import { useLanguage } from "@/i18n/LanguageContext";

export default function QueuePreview() {
  const { t } = useLanguage();

  return (
    <section className="py-12 md:py-16 bg-white/60 border-y border-black/5">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left info */}
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-2xl font-extrabold text-ks-green-deep sm:text-3xl">
              {t.queue.heading}
            </h2>
            <p className="text-sm leading-relaxed text-ks-text/75 sm:text-base">
              {t.queue.subheading}
            </p>
            <div className="pt-2">
              <Button href="/login" variant="primary">
                {t.queue.viewLiveQueue}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          {/* Right card */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-md space-y-5">
              <div className="flex items-center justify-between border-b border-black/5 pb-3">
                <span className="text-xs font-bold text-ks-green-deep uppercase tracking-wider">
                  Nashik Procurement Centre
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {t.queue.statusMoving}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-ks-bg p-4 text-center">
                  <span className="text-xs text-ks-text/60 font-medium">{t.queue.currentServing}</span>
                  <p className="mt-1 text-2xl font-extrabold text-ks-green-deep">A142</p>
                </div>
                <div className="rounded-2xl bg-ks-gold-soft/60 border border-ks-gold/30 p-4 text-center">
                  <span className="text-xs text-ks-green-deep font-semibold">{t.queue.yourToken}</span>
                  <p className="mt-1 text-2xl font-extrabold text-ks-green-deep">A147</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="flex items-center gap-2 rounded-xl bg-ks-bg p-3">
                  <Users className="h-4 w-4 text-ks-green-deep shrink-0" />
                  <div>
                    <p className="text-ks-text/60">{t.queue.farmersAhead}</p>
                    <p className="font-bold text-ks-text">4 farmers</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-ks-bg p-3">
                  <Clock className="h-4 w-4 text-ks-gold shrink-0" />
                  <div>
                    <p className="text-ks-text/60">{t.queue.estimatedWait}</p>
                    <p className="font-bold text-ks-text">~30 - 42 min</p>
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-ks-text/50 italic flex items-center gap-1.5">
                <Info className="h-3 w-3 shrink-0" />
                {t.queue.estimateNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
