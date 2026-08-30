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

export function formatRelativeSeconds(seconds: number, language: "en" | "hi"): string {
  if (seconds < 5) {
    return language === "hi" ? "अभी-अभी" : "just now";
  }
  if (seconds < 60) {
    return language === "hi" ? `${seconds} सेकंड` : `${seconds}s`;
  }
  const mins = Math.floor(seconds / 60);
  return language === "hi" ? `${mins} मिनट` : `${mins}m`;
}
