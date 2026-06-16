"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLang, t } from "@/lib/i18n";
import { UI } from "@/constants/ui";
import { PAGES } from "@/constants/pages";
import { SERVICES, SERVICE_SLUGS, getServiceCategory } from "@/constants/services";
import { img } from "@/lib/images";
import { Picture } from "@/components/ui/Picture";
import { BookButton } from "@/components/contact/BookButton";
import { ServiceItemCard } from "@/components/cards/ServiceItemCard";
import { OtherCategoryLink } from "@/components/cards/OtherCategoryLink";
import { BookingSection } from "@/components/contact/BookingSection";

export function ServiceCategoryView({ slug }) {
  const { lang } = useLang();
  const category = getServiceCategory(slug);
  if (!category) return null;

  const others = SERVICE_SLUGS.filter((key) => key !== slug).map((key) => SERVICES[key]);

  return (
    <>
      <section className="bg-sand">
        <div className="container py-14 lg:py-20">
          <nav className="mb-5 text-sm text-charcoal/50" aria-label="breadcrumb">
            <Link href={PAGES.HOME} className="cursor-pointer hover:text-gold-700">
              {t(UI.nav.home, lang)}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-charcoal">{t(category.title, lang)}</span>
          </nav>
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <h1 className="font-display text-4xl font-bold text-ink sm:text-5xl">
                {t(category.title, lang)}
              </h1>
              <p className="mt-4 max-w-md text-charcoal/70">{t(category.intro, lang)}</p>
              <div className="mt-7 flex flex-wrap gap-4">
                <BookButton />
                <Link
                  href={PAGES.PRICES}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-gold-300 px-6 py-3 text-sm font-semibold text-gold-800 transition-colors hover:bg-gold-50"
                >
                  {t(UI.cta.viewPrices, lang)} <ArrowRight size={16} aria-hidden />
                </Link>
              </div>
            </div>
            <Picture
              src={img(category.items[0].image, 800)}
              alt={t(category.title, lang)}
              className="h-72 w-full rounded-3xl lg:h-80"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="container grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {category.items.map((item) => (
            <ServiceItemCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="pb-20">
        <div className="container">
          <h2 className="mb-6 font-display text-2xl font-bold text-ink">
            {t(UI.common.otherDirections, lang)}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {others.map((other) => (
              <OtherCategoryLink key={other.slug} category={other} />
            ))}
          </div>
        </div>
      </section>

      <BookingSection />
    </>
  );
}
