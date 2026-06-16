"use client";

import { useLang, t } from "@/lib/i18n";
import { UI } from "@/constants/ui";
import { FEATURES } from "@/constants/features";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureCard } from "@/components/cards/FeatureCard";
import { FadeIn } from "@/components/ui/FadeIn";

export function WhyUsSection() {
  const { lang } = useLang();
  return (
    <section className="bg-sand py-20">
      <div className="container">
        <SectionHeading eyebrow={t(UI.common.eyebrowAdv, lang)} title={t(UI.common.whyTitle, lang)} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, index) => (
            <FadeIn key={feature.id} delay={index * 0.06}>
              <FeatureCard feature={feature} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
