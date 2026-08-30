import { CalendarCheck, Ticket, Leaf, History } from "lucide-react";
import type { Translations } from "@/i18n/types";
import QuickActionCard from "./QuickActionCard";

export default function QuickActions({ t }: { t: Translations }) {
  return (
    <section>
      <h3 className="text-base font-bold text-ks-text sm:text-lg">{t.quickActions.heading}</h3>
      <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <QuickActionCard
          href="/book-slot"
          icon={CalendarCheck}
          title={t.quickActions.bookSlot.title}
          description={t.quickActions.bookSlot.desc}
        />
        <QuickActionCard
          href="/queue"
          icon={Ticket}
          title={t.quickActions.trackQueue.title}
          description={t.quickActions.trackQueue.desc}
          accent="gold"
        />
        <QuickActionCard
          href="/crop-quality"
          icon={Leaf}
          title={t.quickActions.checkProduce.title}
          description={t.quickActions.checkProduce.desc}
          accent="gold"
        />
        <QuickActionCard
          href="/history"
          icon={History}
          title={t.quickActions.myHistory.title}
          description={t.quickActions.myHistory.desc}
        />
      </div>
    </section>
  );
}
