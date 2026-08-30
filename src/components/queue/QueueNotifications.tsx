"use client";

import { useState } from "react";
import Card from "@/components/common/Card";
import type { Translations } from "@/i18n/types";

interface ToggleItem {
  key: string;
  label: string;
}

export default function QueueNotifications({ t }: { t: Translations }) {
  const items: ToggleItem[] = [
    { key: "turnApproaching", label: t.queuePage.notificationSettings.turnApproaching },
    { key: "tokenCalled", label: t.queuePage.notificationSettings.tokenCalled },
    { key: "queueDelay", label: t.queuePage.notificationSettings.queueDelay },
    { key: "appointmentReminder", label: t.queuePage.notificationSettings.appointmentReminder },
  ];

  const [enabled, setEnabled] = useState<Record<string, boolean>>({
    turnApproaching: true,
    tokenCalled: true,
    queueDelay: true,
    appointmentReminder: true,
  });

  return (
    <Card className="p-5 sm:p-6" as="section">
      <h3 className="text-sm font-bold text-ks-text/70">{t.queuePage.notificationSettings.heading}</h3>
      <ul className="mt-3 divide-y divide-black/5">
        {items.map((item) => (
          <li key={item.key} className="flex items-center justify-between gap-3 py-3">
            <span className="text-sm font-medium text-ks-text">{item.label}</span>
            <button
              type="button"
              role="switch"
              aria-checked={enabled[item.key]}
              aria-label={item.label}
              onClick={() => setEnabled((prev) => ({ ...prev, [item.key]: !prev[item.key] }))}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                enabled[item.key] ? "bg-ks-green-deep" : "bg-black/20"
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                  enabled[item.key] ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </li>
        ))}
      </ul>
    </Card>
  );
}
