import { MapPin } from "lucide-react";
import { formatMessage } from "@/lib/format";
import type { Translations } from "@/i18n/types";

interface Props {
  t: Translations;
  name: string;
  location: string;
}

export default function WelcomeSection({ t, name, location }: Props) {
  return (
    <section className="ks-animate-in py-2">
      <h2 className="text-xl font-extrabold text-ks-text sm:text-2xl">
        {formatMessage(t.welcome.greeting, { name })}
      </h2>
      <p className="mt-1 text-sm text-ks-text/60">{t.welcome.subtitle}</p>
      <p className="mt-1.5 flex items-center gap-1 text-sm font-medium text-ks-text/70">
        <MapPin className="h-4 w-4" aria-hidden="true" />
        {location}
      </p>
    </section>
  );
}
