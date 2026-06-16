"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLang, t } from "@/lib/i18n";
import { UI } from "@/constants/ui";
import { CATEGORY_PATH } from "@/constants/pages";
import { img } from "@/lib/images";
import { Picture } from "@/components/ui/Picture";

export function CategoryCard({ category }) {
  const { lang } = useLang();
  return (
    <Link
      href={CATEGORY_PATH[category.slug]}
      className="group block cursor-pointer overflow-hidden rounded-3xl border border-gold-100 bg-white shadow-sm transition-transform duration-300 hover:-translate-y-1"
    >
      <Picture
        src={img(category.image, 700)}
        alt={t(category.title, lang)}
        className="h-52 w-full"
      />
      <div className="p-6">
        <h3 className="font-display text-xl font-semibold text-ink">{t(category.title, lang)}</h3>
        <p className="mt-2 text-sm text-charcoal/60">{t(category.short, lang)}</p>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold-700">
          {t(UI.cta.more, lang)} <ArrowRight size={16} aria-hidden />
        </span>
      </div>
    </Link>
  );
}
