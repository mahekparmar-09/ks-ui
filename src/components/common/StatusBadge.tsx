import type { LucideIcon } from "lucide-react";

export type StatusTone = "success" | "warning" | "danger" | "neutral" | "gold";

const TONE_CLASSES: Record<StatusTone, string> = {
  success: "bg-ks-green-leaf/15 text-ks-green-deep",
  warning: "bg-amber-100 text-amber-800",
  danger: "bg-red-100 text-red-700",
  neutral: "bg-black/5 text-ks-text/70",
  gold: "bg-ks-gold-soft text-ks-green-deep",
};

const DOT_CLASSES: Record<StatusTone, string> = {
  success: "bg-ks-green-leaf",
  warning: "bg-amber-500",
  danger: "bg-red-500",
  neutral: "bg-ks-text/40",
  gold: "bg-ks-gold",
};

interface StatusBadgeProps {
  label: string;
  tone: StatusTone;
  icon?: LucideIcon;
  className?: string;
}

/**
 * Always communicates status with an icon/dot AND text, in addition to
 * color, so the meaning is never conveyed by color alone.
 */
export default function StatusBadge({ label, tone, icon: Icon, className = "" }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${TONE_CLASSES[tone]} ${className}`}
    >
      {Icon ? (
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      ) : (
        <span className={`h-1.5 w-1.5 rounded-full ${DOT_CLASSES[tone]}`} aria-hidden="true" />
      )}
      {label}
    </span>
  );
}
