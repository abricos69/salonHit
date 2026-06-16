"use client";

import { useLang, t } from "@/lib/i18n";
import { UI } from "@/constants/ui";
import { PRICES } from "@/constants/prices";
import { PriceGroup } from "@/components/cards/PriceGroup";
import { BookingSection } from "@/components/contact/BookingSection";

export function PricesView() {
  const { lang } = useLang();
  return (
    <>
      <section className="bg-sand">
        <div className="container py-14 text-center lg:py-20">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">
            {t(UI.common.eyebrowPrice, lang)}
          </span>
          <h1 className="font-display text-4xl font-bold text-ink sm:text-5xl">
            {t(UI.nav.prices, lang)}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-charcoal/60">{t(UI.common.priceNote, lang)}</p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="container grid gap-8 lg:grid-cols-2">
          {PRICES.map((group) => (
            <PriceGroup key={group.id} group={group} />
          ))}
        </div>
      </section>

      <BookingSection />
    </>
  );
}
