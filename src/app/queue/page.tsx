"use client";

import AppShell from "@/components/layout/AppShell";
import CentreInfoCard from "@/components/queue/CentreInfoCard";
import TokenCard from "@/components/queue/TokenCard";
import QueueStatusCard from "@/components/queue/QueueStatusCard";
import QueuePosition from "@/components/queue/QueuePosition";
import EstimatedWait from "@/components/queue/EstimatedWait";
import WhatToDoCard, { type FarmerAction } from "@/components/queue/WhatToDoCard";
import QueueVisualization from "@/components/queue/QueueVisualization";
import CounterInfo from "@/components/queue/CounterInfo";
import LiveUpdateIndicator from "@/components/queue/LiveUpdateIndicator";
import QueueNotifications from "@/components/queue/QueueNotifications";
import QueueActions from "@/components/queue/QueueActions";
import TurnApproachingBanner from "@/components/queue/TurnApproachingBanner";
import TokenCalledBanner from "@/components/queue/TokenCalledBanner";
import { CentreDelayCard, CentrePausedCard } from "@/components/queue/CentreStateCards";
import { useLanguage } from "@/i18n/LanguageContext";
import type { Language } from "@/i18n/types";
import { useQueueSimulation } from "@/hooks/useQueueSimulation";
import { INITIAL_QUEUE_DATA, CENTRE_DETAILS } from "@/data/mockQueueData";

function deriveAction(farmersAhead: number, counter: string | null): FarmerAction {
  if (counter) return "called";
  if (farmersAhead <= 1) return "approaching";
  return "not_immediate";
}

export default function QueuePage() {
  const { t, language } = useLanguage();
  const { data, refresh, isRefreshing, secondsSinceUpdate } = useQueueSimulation({
    initialData: INITIAL_QUEUE_DATA,
  });

  const action = deriveAction(data.farmersAhead, data.counter);
  const isPaused = data.queueStatus === "PAUSED";
  const isDelayed = data.queueStatus === "SLIGHT_DELAY" || data.queueStatus === "HEAVY_DELAY";

  return (
    <AppShell>
      <div className="space-y-5">
        <LiveUpdateIndicator
          t={t}
          language={language}
          secondsSinceUpdate={secondsSinceUpdate}
          onRefresh={refresh}
          isRefreshing={isRefreshing}
        />

        {isPaused && <CentrePausedCard t={t} />}
        {!isPaused && isDelayed && (
          <CentreDelayCard
            t={t}
            previousMin={30}
            previousMax={42}
            updatedMin={data.estimatedWaitMin}
            updatedMax={data.estimatedWaitMax}
          />
        )}
        {!isPaused && action === "called" && data.counter && (
          <TokenCalledBanner t={t} farmerToken={data.farmerToken} counter={data.counter} />
        )}
        {!isPaused && action === "approaching" && <TurnApproachingBanner t={t} />}

        <CentreInfoCard t={t} data={data} />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="space-y-5 lg:col-span-2">
            <TokenCard
              t={t}
              currentToken={data.currentToken}
              farmerToken={data.farmerToken}
              farmersAhead={data.farmersAhead}
              etaMin={data.estimatedWaitMin}
              etaMax={data.estimatedWaitMax}
            />
            <QueueVisualization t={t} currentToken={data.currentToken} farmerToken={data.farmerToken} />
          </div>

          <div className="space-y-5">
            <QueueStatusCard t={t} status={data.queueStatus} />
            <QueuePosition t={t} farmersAhead={data.farmersAhead} totalInQueue={data.totalInQueue} />
            <EstimatedWait t={t} etaMin={data.estimatedWaitMin} etaMax={data.estimatedWaitMax} />
            <WhatToDoCard t={t} action={action} />
            <CounterInfo t={t} counter={data.counter} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <QueueNotifications t={t} />
          <div className="space-y-5">
            <QueueActions t={t} />
          </div>
        </div>

        <CentreDetailsSection t={t} language={language} />
      </div>
    </AppShell>
  );
}

function CentreDetailsSection({ t, language }: { t: ReturnType<typeof useLanguage>["t"]; language: Language }) {
  return (
    <section className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm sm:p-6">
      <h3 className="text-sm font-bold text-ks-text/70">{t.queuePage.centreDetails.heading}</h3>
      <p className="mt-2 text-sm font-bold text-ks-text">{CENTRE_DETAILS.name}</p>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <p className="text-[11px] font-medium text-ks-text/50">{t.queuePage.centreDetails.address}</p>
          <p className="text-sm text-ks-text/80">{CENTRE_DETAILS.address}</p>
        </div>
        <div>
          <p className="text-[11px] font-medium text-ks-text/50">{t.queuePage.centreDetails.hours}</p>
          <p className="text-sm text-ks-text/80">{CENTRE_DETAILS.hours}</p>
        </div>
      </div>
      <div className="mt-3">
        <p className="text-[11px] font-medium text-ks-text/50">{t.queuePage.centreDetails.supportedProduce}</p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {CENTRE_DETAILS.supportedProduce.map((p) => (
            <span
              key={p.nameEn}
              className="inline-flex items-center gap-1 rounded-full bg-ks-bg px-2.5 py-1 text-xs text-ks-text/80"
            >
              <span aria-hidden="true">{p.emoji}</span>
              {language === "hi" ? p.nameHi : p.nameEn}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
