"use client";

import Link from "next/link";
import { useLang, t } from "@/lib/i18n";
import { BRAND } from "@/constants/brand";
import { PAGES } from "@/constants/pages";
import { cn } from "@/lib/utils";

// Salon logo: monogram + name. `subtitle` shows the location line (header only).
export function BrandMark({ subtitle = false, onDark = false, asLink = true }) {
  const { lang } = useLang();
  const content = (
    <span className="flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-full bg-gold-600 font-display text-base font-bold text-white">
        Х
      </span>
      <span className="leading-tight">
        <span
          className={cn(
            "block font-display text-base font-bold",
            onDark ? "text-white" : "text-ink"
          )}
        >
          {t(BRAND.full, lang)}
        </span>
        {subtitle && (
          <span className="block text-[11px] uppercase tracking-[0.18em] text-gold-700">
            Kyiv · Obolon
          </span>
        )}
      </span>
    </span>
  );

  if (!asLink) return content;
  return (
    <Link href={PAGES.HOME} className="cursor-pointer">
      {content}
    </Link>
  );
}
