"use client";

import { useState } from "react";
import AppShell from "@/components/layout/AppShell";
import { useLanguage } from "@/i18n/LanguageContext";
import type { Language } from "@/i18n/types";
import { MOCK_NOTIFICATIONS } from "@/data/mockDashboardData";
import type { AppNotification } from "@/types/farmer";
import {
  Bell, BellOff, CalendarCheck, Clock, Ticket, Scale, CheckCircle2,
  XCircle, IndianRupee, AlertTriangle, Info, Trash2,
} from "lucide-react";

const TYPE_CONFIG: Record<
  string,
  {
    icon: React.ElementType;
    colorCls: string;
    bgCls: string;
  }
> = {
  BOOKING_CONFIRMED: { icon: CalendarCheck, colorCls: "text-ks-green-deep", bgCls: "bg-ks-green-leaf/15" },
  APPOINTMENT_REMINDER: { icon: Bell, colorCls: "text-blue-600", bgCls: "bg-blue-100" },
  QUEUE_DELAY: { icon: AlertTriangle, colorCls: "text-amber-600", bgCls: "bg-amber-100" },
  TURN_APPROACHING: { icon: Clock, colorCls: "text-amber-600", bgCls: "bg-amber-100" },
  TOKEN_CALLED: { icon: Ticket, colorCls: "text-ks-green-deep", bgCls: "bg-ks-green-leaf/15" },
  PRODUCE_RECEIVED: { icon: Scale, colorCls: "text-blue-600", bgCls: "bg-blue-100" },
  WEIGHED: { icon: Scale, colorCls: "text-blue-600", bgCls: "bg-blue-100" },
  ACCEPTED: { icon: CheckCircle2, colorCls: "text-ks-green-deep", bgCls: "bg-ks-green-leaf/15" },
  REJECTED: { icon: XCircle, colorCls: "text-red-500", bgCls: "bg-red-100" },
  PAYMENT_PROCESSING: { icon: IndianRupee, colorCls: "text-amber-600", bgCls: "bg-amber-100" },
  PAYMENT_COMPLETED: { icon: IndianRupee, colorCls: "text-ks-green-deep", bgCls: "bg-ks-green-leaf/15" },
};

function formatRelativeTime(iso: string, language: Language): string {
  const diff = Date.now() - new Date(iso).getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (language === "hi") {
    if (minutes < 1) return "अभी";
    if (minutes < 60) return `${minutes} मिनट पहले`;
    if (hours < 24) return `${hours} घंटे पहले`;
    return `${days} दिन पहले`;
  } else if (language === "mr") {
    if (minutes < 1) return "आत्ताच";
    if (minutes < 60) return `${minutes} मिनिटांपूर्वी`;
    if (hours < 24) return `${hours} तासांपूर्वी`;
    return `${days} दिवसांपूर्वी`;
  } else {
    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  }
}

export default function NotificationsPage() {
  const { t, language } = useLanguage();
  const [notifications, setNotifications] = useState<AppNotification[]>(MOCK_NOTIFICATIONS);

  const unread = notifications.filter((n) => !n.read);
  const read = notifications.filter((n) => n.read);

  function markAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  function markRead(id: string) {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }

  function dismiss(id: string) {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }

  return (
    <AppShell unreadCount={unread.length}>
      <div className="space-y-5">
        {/* Header actions */}
        {unread.length > 0 && (
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-ks-text/70">
              {language === "hi"
                ? `${unread.length} अपठित सूचनाएं`
                : `${unread.length} unread notification${unread.length > 1 ? "s" : ""}`}
            </span>
            <button
              type="button"
              onClick={markAllRead}
              className="text-xs font-bold text-ks-green-deep hover:underline"
            >
              {language === "hi" ? "सब पढ़ा हुआ चिह्नित करें" : "Mark all as read"}
            </button>
          </div>
        )}

        {/* Unread notifications */}
        {unread.length > 0 && (
          <section>
            <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-ks-text/50">
              {language === "hi" ? "नई सूचनाएं" : "New"}
            </h2>
            <ul className="space-y-3">
              {unread.map((n) => (
                <NotificationItem
                  key={n.id}
                  notification={n}
                  language={language}
                  onRead={() => markRead(n.id)}
                  onDismiss={() => dismiss(n.id)}
                />
              ))}
            </ul>
          </section>
        )}

        {/* Read / earlier */}
        {read.length > 0 && (
          <section>
            <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-ks-text/50">
              {language === "hi" ? "पहले की सूचनाएं" : "Earlier"}
            </h2>
            <ul className="space-y-3">
              {read.map((n) => (
                <NotificationItem
                  key={n.id}
                  notification={n}
                  language={language}
                  onRead={() => markRead(n.id)}
                  onDismiss={() => dismiss(n.id)}
                />
              ))}
            </ul>
          </section>
        )}

        {/* Empty state */}
        {notifications.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-black/5 bg-white py-16 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-ks-bg">
              <BellOff className="h-7 w-7 text-ks-text/30" aria-hidden="true" />
            </div>
            <div>
              <p className="text-base font-bold text-ks-text">{t.notifications.empty.title}</p>
              <p className="mt-1 text-sm text-ks-text/60">{t.notifications.empty.desc}</p>
            </div>
          </div>
        )}

        {/* Notification settings note */}
        <div className="flex items-start gap-2 rounded-xl bg-ks-bg px-4 py-3 text-[11px] text-ks-text/55">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>
            {language === "hi"
              ? "सूचना प्राथमिकताएं अपनी प्रोफ़ाइल में प्रबंधित करें।"
              : "Manage your notification preferences in your Profile."}
          </span>
        </div>
      </div>
    </AppShell>
  );
}

/* ── Single notification item ───────────────────────────────────────── */
function NotificationItem({
  notification: n,
  language,
  onRead,
  onDismiss,
}: {
  notification: AppNotification;
  language: Language;
  onRead: () => void;
  onDismiss: () => void;
}) {
  const config = TYPE_CONFIG[n.type] ?? {
    icon: Bell,
    colorCls: "text-ks-text/60",
    bgCls: "bg-ks-bg",
  };
  const Icon = config.icon;

  return (
    <li
      className={`flex items-start gap-3 rounded-2xl border p-4 transition ${
        !n.read
          ? "border-ks-green-deep/20 bg-ks-green-deep/5"
          : "border-black/5 bg-white"
      }`}
    >
      {/* Icon */}
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${config.bgCls}`}
      >
        <Icon className={`h-5 w-5 ${config.colorCls}`} aria-hidden="true" />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0" onClick={!n.read ? onRead : undefined} role={!n.read ? "button" : undefined}>
        <div className="flex items-start justify-between gap-2">
          <p className={`text-sm font-bold leading-tight ${!n.read ? "text-ks-green-deep" : "text-ks-text"}`}>
            {n.title}
          </p>
          {!n.read && (
            <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-ks-green-deep" aria-label="Unread" />
          )}
        </div>
        <p className="mt-0.5 text-xs text-ks-text/65 leading-relaxed">{n.description}</p>
        <p className="mt-1 text-[11px] font-semibold text-ks-text/40" suppressHydrationWarning>
          {formatRelativeTime(n.timestamp, language)}
        </p>
      </div>

      {/* Dismiss */}
      <button
        type="button"
        onClick={onDismiss}
        aria-label={language === "hi" ? "हटाएं" : "Dismiss"}
        className="shrink-0 rounded-full p-1 text-ks-text/30 transition hover:bg-red-50 hover:text-red-500"
      >
        <Trash2 className="h-4 w-4" aria-hidden="true" />
      </button>
    </li>
  );
}
