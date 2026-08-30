"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Button from "@/components/common/Button";
import { useLanguage } from "@/i18n/LanguageContext";

export default function CTASection() {
  const { t } = useLanguage();

  return (
    <section className="py-12 md:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="rounded-3xl bg-ks-green-deep p-8 md:p-14 text-center text-white shadow-xl space-y-6">
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight max-w-2xl mx-auto">
            {t.cta.heading}
          </h2>
          <p className="text-sm md:text-base text-white/80 max-w-xl mx-auto">
            {t.cta.subtext}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Button
              href="/login"
              variant="secondary"
              className="!bg-white !text-ks-green-deep !border-white hover:!bg-white/90 w-full sm:w-auto"
            >
              {t.cta.primary}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Link
              href="#how-it-works"
              className="text-sm font-semibold text-white/80 hover:text-white underline"
            >
              {t.cta.secondary}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
