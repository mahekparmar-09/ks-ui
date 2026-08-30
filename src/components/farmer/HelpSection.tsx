import Link from "next/link";
import { HelpCircle, Phone, Languages, ChevronRight } from "lucide-react";
import Card from "@/components/common/Card";
import type { Translations } from "@/i18n/types";

export default function HelpSection({ t }: { t: Translations }) {
  const items = [
    { icon: HelpCircle, label: t.help.faq, href: "/help" },
    { icon: Phone, label: t.help.contact, href: "/help#contact" },
    { icon: Languages, label: t.help.language, href: "/help#language" },
  ];

  return (
    <Card className="p-5 sm:p-6" as="section">
      <h3 className="text-sm font-bold text-ks-text/70">{t.help.heading}</h3>
      <ul className="mt-2 divide-y divide-black/5">
        {items.map((item) => (
          <li key={item.label}>
            <Link href={item.href} className="flex items-center gap-3 py-2.5 text-sm text-ks-text/80">
              <item.icon className="h-4.5 w-4.5 text-ks-green-deep/70" aria-hidden="true" />
              <span className="flex-1">{item.label}</span>
              <ChevronRight className="h-4 w-4 text-ks-text/30" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </Card>
  );
}
