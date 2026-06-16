"use client";

import { PHONES } from "@/constants/brand";
import { useLang, t } from "@/lib/i18n";
import { UI } from "@/constants/ui";
import { cn } from "@/lib/utils";

export function BookButton({ className, children }) {
  const { lang } = useLang();
  return (
    <a
      href={`tel:${PHONES[0].tel}`}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center rounded-full bg-gold-600 px-7 py-3 text-sm font-semibold tracking-wide text-white shadow-sm transition-colors hover:bg-gold-700",
        className
      )}
    >
      {children ?? t(UI.cta.book, lang)}
    </a>
  );
}
