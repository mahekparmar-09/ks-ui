import { History, User } from "lucide-react";
import type { HistoryTab } from "@/types/history";

interface HistoryTabsProps {
  activeTab: HistoryTab;
  onChange: (tab: HistoryTab) => void;
  labels: {
    history: string;
    profile: string;
  };
}

export default function HistoryTabs({ activeTab, onChange, labels }: HistoryTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Account sections"
      className="flex w-full items-center rounded-2xl bg-black/5 p-1.5 sm:p-2"
    >
      <button
        type="button"
        role="tab"
        aria-selected={activeTab === "history"}
        onClick={() => onChange("history")}
        className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition sm:text-base ${
          activeTab === "history"
            ? "bg-ks-green-deep text-white shadow-sm"
            : "text-ks-text/70 hover:bg-white/60 hover:text-ks-green-deep"
        }`}
      >
        <History className="h-5 w-5" aria-hidden="true" />
        <span>{labels.history}</span>
      </button>

      <button
        type="button"
        role="tab"
        aria-selected={activeTab === "profile"}
        onClick={() => onChange("profile")}
        className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition sm:text-base ${
          activeTab === "profile"
            ? "bg-ks-green-deep text-white shadow-sm"
            : "text-ks-text/70 hover:bg-white/60 hover:text-ks-green-deep"
        }`}
      >
        <User className="h-5 w-5" aria-hidden="true" />
        <span>{labels.profile}</span>
      </button>
    </div>
  );
}
