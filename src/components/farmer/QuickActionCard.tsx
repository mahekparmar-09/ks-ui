import Link from "next/link";
import type { LucideIcon } from "lucide-react";

interface Props {
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
  accent?: "green" | "gold";
}

export default function QuickActionCard({ href, icon: Icon, title, description, accent = "green" }: Props) {
  const iconBg = accent === "gold" ? "bg-ks-gold/90 text-ks-green-deep" : "bg-ks-green-deep text-ks-gold";

  return (
    <Link
      href={href}
      className="flex flex-col items-start gap-2.5 rounded-2xl border border-black/5 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-ks-green-deep sm:p-5"
    >
      <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconBg}`}>
        <Icon className="h-5.5 w-5.5" aria-hidden="true" />
      </span>
      <div>
        <h4 className="text-sm font-bold text-ks-text sm:text-base">{title}</h4>
        <p className="mt-0.5 text-xs text-ks-text/60 sm:text-sm">{description}</p>
      </div>
    </Link>
  );
}
