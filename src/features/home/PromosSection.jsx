"use client";

import { useLang, t } from "@/lib/i18n";
import { UI } from "@/constants/ui";
import { PROMOS } from "@/constants/promos";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PromoCard } from "@/components/cards/PromoCard";
import { FadeIn } from "@/components/ui/FadeIn";

export function PromosSection() {
  const { lang } = useLang();
  return (
    <section className="bg-ink py-20">
      <div className="container">
        <SectionHeading
          onDark
          eyebrow={t(UI.common.eyebrowProfit, lang)}
          title={t(UI.common.promosTitle, lang)}
          subtitle={t(UI.common.promosSub, lang)}
        />
        <div className="grid gap-6 md:grid-cols-3">
          {PROMOS.map((promo, index) => (
            <FadeIn key={promo.id} delay={index * 0.08}>
              <PromoCard promo={promo} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
