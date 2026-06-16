"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLang, t } from "@/lib/i18n";
import { UI } from "@/constants/ui";
import { CATEGORY_PATH } from "@/constants/pages";
import { img } from "@/lib/images";
import { Picture } from "@/components/ui/Picture";

export function OtherCategoryLink({ category }) {
  const { lang } = useLang();
  return (
    <Link
      href={CATEGORY_PATH[category.slug]}
      className="group flex cursor-pointer items-center gap-5 overflow-hidden rounded-3xl border border-gold-100 bg-white p-4 shadow-sm transition-transform duration-300 hover:-translate-y-1"
    >
      <Picture
        src={img(category.items[0].image, 300)}
        alt=""
        className="h-20 w-20 shrink-0 rounded-2xl"
        sizes="80px"
      />
      <span>
        <span className="block font-display text-lg font-semibold text-ink">
          {t(category.title, lang)}
        </span>
        <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-gold-700">
          {t(UI.cta.more, lang)} <ArrowRight size={15} aria-hidden />
        </span>
      </span>
    </Link>
  );
}
