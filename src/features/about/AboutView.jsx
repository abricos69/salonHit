"use client";

import { useLang, t } from "@/lib/i18n";
import { UI } from "@/constants/ui";
import { IMAGES } from "@/constants/images";
import { FEATURES } from "@/constants/features";
import { img } from "@/lib/images";
import { Picture } from "@/components/ui/Picture";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureCard } from "@/components/cards/FeatureCard";
import { BookingSection } from "@/components/contact/BookingSection";

const COLLAGE = [
  { id: "a1", image: "interior1", offset: false },
  { id: "a2", image: "interior2", offset: true },
  { id: "a3", image: "womenColor", offset: false },
  { id: "a4", image: "makeup", offset: true },
];

export function AboutView() {
  const { lang } = useLang();
  return (
    <>
      <section className="bg-sand">
        <div className="container py-14 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">
                {t(UI.nav.about, lang)}
              </span>
              <h1 className="font-display text-4xl font-bold text-ink sm:text-5xl">
                {t(UI.about.title, lang)}
              </h1>
              <p className="mt-5 text-charcoal/70">{t(UI.about.p1, lang)}</p>
              <p className="mt-4 text-charcoal/70">{t(UI.about.p2, lang)}</p>
              <p className="mt-4 text-charcoal/70">{t(UI.about.p3, lang)}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {COLLAGE.map((shot) => (
                <Picture
                  key={shot.id}
                  src={img(shot.image, 600)}
                  alt=""
                  className={`h-56 w-full rounded-3xl ${shot.offset ? "mt-8" : ""}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="container">
          <SectionHeading title={t(UI.common.whyTitle, lang)} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature) => (
              <FeatureCard key={feature.id} feature={feature} bordered />
            ))}
          </div>
        </div>
      </section>

      <BookingSection />
    </>
  );
}
