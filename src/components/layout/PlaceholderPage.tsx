"use client";

import { ArrowLeft, type LucideIcon } from "lucide-react";
import AppShell from "@/components/layout/AppShell";
import Button from "@/components/common/Button";
import { useLanguage } from "@/i18n/LanguageContext";

interface Props {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function PlaceholderPage({ icon: Icon, title, description }: Props) {
  const { t } = useLanguage();

  return (
    <AppShell>
      <div className="mx-auto flex min-h-[50vh] max-w-md flex-col items-center justify-center py-10 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-ks-green-deep/10 text-ks-green-deep">
          <Icon className="h-8 w-8" aria-hidden="true" />
        </span>
        <h1 className="mt-5 text-xl font-extrabold text-ks-green-deep sm:text-2xl">{title}</h1>
        <p className="mt-2 text-sm text-ks-text/65">{description}</p>
        <span className="mt-3 inline-flex items-center rounded-full bg-ks-gold-soft px-3 py-1 text-xs font-semibold text-ks-green-deep">
          {t.common.sampleData} · coming soon
        </span>
        <div className="mt-6">
          <Button href="/dashboard" variant="secondary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t.common.back}
          </Button>
        </div>
      </div>
    </AppShell>
  );
}
