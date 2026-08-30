import { Wheat } from "lucide-react";
import Link from "next/link";

export default function Logo({ className = "", href = "/" }: { className?: string; href?: string }) {
  return (
    <Link href={href} className={`flex items-center gap-2 shrink-0 ${className}`} aria-label="KisanSetu, home">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ks-green-deep text-ks-gold">
        <Wheat className="h-5 w-5" strokeWidth={2.25} aria-hidden="true" />
      </span>
      <span className="text-lg font-bold tracking-tight text-ks-green-deep">KisanSetu</span>
    </Link>
  );
}
