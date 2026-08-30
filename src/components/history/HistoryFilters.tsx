import type { HistoryFilter } from "@/types/history";

interface HistoryFiltersProps {
  activeFilter: HistoryFilter;
  onChange: (filter: HistoryFilter) => void;
  counts: {
    all: number;
    bookings: number;
    procurement: number;
    payments: number;
    assessments: number;
  };
  labels: {
    all: string;
    bookings: string;
    procurement: string;
    payments: string;
    assessments: string;
  };
}

export default function HistoryFilters({
  activeFilter,
  onChange,
  counts,
  labels,
}: HistoryFiltersProps) {
  const filters: { id: HistoryFilter; label: string; count: number }[] = [
    { id: "all", label: labels.all, count: counts.all },
    { id: "bookings", label: labels.bookings, count: counts.bookings },
    { id: "procurement", label: labels.procurement, count: counts.procurement },
    { id: "payments", label: labels.payments, count: counts.payments },
    { id: "assessments", label: labels.assessments, count: counts.assessments },
  ];

  return (
    <div className="-mx-4 flex items-center gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0 scrollbar-none">
      {filters.map((f) => {
        const active = activeFilter === f.id;
        return (
          <button
            key={f.id}
            type="button"
            onClick={() => onChange(f.id)}
            className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
              active
                ? "bg-ks-green-deep text-white shadow-sm"
                : "border border-black/10 bg-white text-ks-text/75 hover:bg-ks-gold-soft hover:text-ks-green-deep"
            }`}
          >
            <span>{f.label}</span>
            <span
              className={`rounded-full px-1.5 py-0.2 text-[10px] font-extrabold ${
                active ? "bg-white/20 text-white" : "bg-black/5 text-ks-text/60"
              }`}
            >
              {f.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
