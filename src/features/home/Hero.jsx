"use client";

import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { useLang, t } from "@/lib/i18n";
import { UI } from "@/constants/ui";
import { BRAND } from "@/constants/brand";
import { PAGES } from "@/constants/pages";
import { IMAGES } from "@/constants/images";
import { img } from "@/lib/images";
import { Picture } from "@/components/ui/Picture";
import { BookButton } from "@/components/contact/BookButton";
import { MessengerButtons } from "@/components/contact/MessengerButtons";

export function Hero() {
  const { lang } = useLang();
  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="container grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-gold-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-800">
            <MapPin size={14} aria-hidden /> Київ · Оболонь
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
            {t(BRAND.full, lang)}
          </h1>
          <p className="mt-5 max-w-md text-lg text-charcoal/70">{t(UI.common.heroSub, lang)}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <BookButton>{t(UI.cta.bookNow, lang)}</BookButton>
            <Link
              href={PAGES.PRICES}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-gold-300 px-6 py-3 text-sm font-semibold text-gold-800 transition-colors hover:bg-gold-50"
            >
              {t(UI.cta.viewPrices, lang)} <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
          <div className="mt-8 flex items-center gap-4">
            <span className="text-sm text-charcoal/50">{t(UI.cta.writeUs, lang)}</span>
            <MessengerButtons size="sm" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-4">
            <Picture src={img(IMAGES.womenColor, 600)} alt="" className="h-56 w-full rounded-3xl sm:h-64" priority />
            <Picture src={img(IMAGES.manicure, 600)} alt="" className="h-40 w-full rounded-3xl sm:h-48" />
          </div>
          <div className="space-y-4 pt-8">
            <Picture src={img(IMAGES.interior1, 600)} alt="" className="h-40 w-full rounded-3xl sm:h-48" />
            <Picture src={img(IMAGES.blonde, 600)} alt="" className="h-56 w-full rounded-3xl sm:h-64" />
          </div>
        </div>
      </div>
    </section>
  );
}
