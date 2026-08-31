import {
  Bell,
  CalendarCheck,
  AlertTriangle,
  Ticket,
  PackageCheck,
  Scale,
  BadgeCheck,
  XCircle,
  Wallet,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import Card from "@/components/common/Card";
import Button from "@/components/common/Button";
import type { Translations, Language } from "@/i18n/types";
import type { AppNotification, NotificationType } from "@/types/farmer";
import { formatRelativeSeconds } from "@/lib/format";

const ICONS: Record<NotificationType, LucideIcon> = {
  BOOKING_CONFIRMED: CalendarCheck,
  APPOINTMENT_REMINDER: CalendarCheck,
  QUEUE_DELAY: AlertTriangle,
  TURN_APPROACHING: Ticket,
  TOKEN_CALLED: Bell,
  PRODUCE_RECEIVED: PackageCheck,
  WEIGHED: Scale,
  ACCEPTED: BadgeCheck,
  REJECTED: XCircle,
  PAYMENT_PROCESSING: Wallet,
  PAYMENT_COMPLETED: CheckCircle2,
};

function timeAgo(iso: string): number {
  return Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 1000));
}

export default function NotificationList({
  t,
  language,
  notifications,
}: {
  t: Translations;
  language: Language;
  notifications: AppNotification[];
}) {
  return (
    <Card className="p-5 sm:p-6" as="section">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-ks-text">{t.notifications.heading}</h3>
        {notifications.length > 0 && (
          <Button href="/notifications" variant="ghost" className="px-3 py-1.5 text-xs">
            {t.common.viewAll}
          </Button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="mt-4 rounded-xl bg-ks-bg p-4 text-center">
          <p className="text-sm font-bold text-ks-text">{t.notifications.empty.title}</p>
          <p className="mt-1 text-xs text-ks-text/60">{t.notifications.empty.desc}</p>
        </div>
      ) : (
        <ul className="mt-3 divide-y divide-black/5">
          {notifications.map((n) => {
            const Icon = ICONS[n.type];
            return (
              <li key={n.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                    n.read ? "bg-black/5 text-ks-text/50" : "bg-ks-gold-soft text-ks-green-deep"
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className={`text-sm ${n.read ? "font-medium text-ks-text/70" : "font-bold text-ks-text"}`}>
                      {n.title}
                    </p>
                    {!n.read && (
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ks-gold" aria-label="unread" />
                    )}
                  </div>
                  <p className="truncate text-xs text-ks-text/55">{n.description}</p>
                </div>
                <span className="shrink-0 text-[11px] text-ks-text/40" suppressHydrationWarning>
                  {formatRelativeSeconds(timeAgo(n.timestamp), language)}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}
