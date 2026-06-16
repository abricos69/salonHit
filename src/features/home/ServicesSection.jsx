"use client";

import { useLang, t } from "@/lib/i18n";
import { UI } from "@/constants/ui";
import { CATEGORIES } from "@/constants/serviceCategories";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CategoryCard } from "@/components/cards/CategoryCard";
import { FadeIn } from "@/components/ui/FadeIn";

export function ServicesSection() {
  const { lang } = useLang();
  return (
    <section className="py-20">
      <div className="container">
        <SectionHeading
          eyebrow={t(UI.common.eyebrowServices, lang)}
          title={t(UI.common.servicesTitle, lang)}
          subtitle={t(UI.common.servicesSub, lang)}
        />
        <div className="grid gap-6 md:grid-cols-3">
          {CATEGORIES.map((category, index) => (
            <FadeIn key={category.slug} delay={index * 0.08}>
              <CategoryCard category={category} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
