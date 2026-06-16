"use client";

import { MapPin, Clock } from "lucide-react";
import { useLang, t } from "@/lib/i18n";
import { UI } from "@/constants/ui";
import { ADDRESS, METRO, HOURS } from "@/constants/brand";
import { PhoneList } from "@/components/contact/PhoneList";
import { MessengerButtons } from "@/components/contact/MessengerButtons";
import { MapBlock } from "@/components/contact/MapBlock";

export function BookingSection() {
  const { lang } = useLang();
  return (
    <section id="booking" className="bg-sand py-20">
      <div className="container grid items-center gap-10 lg:grid-cols-2">
        <div>
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">
            {t(UI.cta.book, lang)}
          </span>
          <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">
            {t(UI.common.bookTitle, lang)}
          </h2>
          <p className="mt-3 max-w-md text-charcoal/60">{t(UI.common.bookSub, lang)}</p>

          <div className="mt-7 space-y-5">
            <PhoneList />
            <div>
              <p className="mb-2 text-sm font-semibold text-charcoal/70">
                {t(UI.common.messengers, lang)}
              </p>
              <MessengerButtons />
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-7 shadow-sm">
          <h3 className="font-display text-xl font-semibold text-ink">
            {t(UI.common.howToFind, lang)}
          </h3>
          <div className="mt-4 space-y-3 text-sm text-charcoal/80">
            <p className="flex items-start gap-2">
              <MapPin size={18} className="mt-0.5 shrink-0 text-gold-600" aria-hidden />
              <span>
                {t(ADDRESS, lang)}
                <span className="block text-charcoal/50">{t(METRO, lang)}</span>
              </span>
            </p>
            <p className="flex items-center gap-2">
              <Clock size={18} className="shrink-0 text-gold-600" aria-hidden />
              {t(HOURS, lang)}
            </p>
          </div>
          <div className="mt-5">
            <MapBlock />
          </div>
        </div>
      </div>
    </section>
  );
}
