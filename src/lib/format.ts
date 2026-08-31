/** Replaces {key} placeholders in a translation string with provided values. */
export function formatMessage(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : `{${key}}`
  );
}

export function formatCurrencyINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

import type { Language } from "@/i18n/types";

export function formatRelativeSeconds(seconds: number, language: Language): string {
  const mins = Math.floor(seconds / 60);
  if (mins <= 0) {
    if (language === "hi") return "अभी-अभी";
    if (language === "mr") return "आत्ताच";
    return "just now";
  }
  if (language === "hi") return `${mins} मिनट पहले`;
  if (language === "mr") return `${mins} मिनिटांपूर्वी`;
  return `${mins} min ago`;
}
