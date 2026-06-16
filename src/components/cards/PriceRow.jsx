"use client";

import { useLang, t } from "@/lib/i18n";
import { UI } from "@/constants/ui";

export function PriceRow({ row }) {
  const { lang } = useLang();
  const hasPrice = row.price > 0;
  return (
    <li className="flex items-center justify-between gap-4 px-6 py-3.5">
      <span className="text-charcoal/80">{t(row.name, lang)}</span>
      <span className="shrink-0 font-semibold text-ink">
        {hasPrice ? (
          <>
            <span className="text-sm font-normal text-charcoal/50">
              {t(UI.common.fromPrice, lang)}{" "}
            </span>
            {row.price}{" "}
            <span className="text-sm font-normal text-charcoal/50">{t(UI.common.uah, lang)}</span>
          </>
        ) : (
          <span className="text-sm font-normal text-gold-700">{t(UI.common.onRequest, lang)}</span>
        )}
      </span>
    </li>
  );
}
