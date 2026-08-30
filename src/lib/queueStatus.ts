import { CheckCircle2, AlertTriangle, AlertOctagon, PauseCircle, type LucideIcon } from "lucide-react";
import type { QueueStatus } from "@/types/queue";
import type { StatusTone } from "@/components/common/StatusBadge";

export function queueStatusTone(status: QueueStatus): StatusTone {
  switch (status) {
    case "NORMAL":
      return "success";
    case "SLIGHT_DELAY":
      return "warning";
    case "HEAVY_DELAY":
      return "danger";
    case "PAUSED":
      return "neutral";
  }
}

export function queueStatusIcon(status: QueueStatus): LucideIcon {
  switch (status) {
    case "NORMAL":
      return CheckCircle2;
    case "SLIGHT_DELAY":
      return AlertTriangle;
    case "HEAVY_DELAY":
      return AlertOctagon;
    case "PAUSED":
      return PauseCircle;
  }
}
