"use client";

import { Sparkles } from "lucide-react";
import { useLang, t } from "@/lib/i18n";

export function PromoCard({ promo }) {
  const { lang } = useLang();
  return (
    <article className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center transition-colors hover:border-gold-400/40 hover:bg-white/10">
      <Sparkles className="mx-auto text-gold-400" aria-hidden />
      <h3 className="mt-4 font-display text-xl font-semibold text-white">
        {t(promo.title, lang)}
      </h3>
      <p className="mt-2 font-display text-3xl font-bold text-gold-300">
        {t(promo.price, lang)}
      </p>
      <p className="mt-2 text-sm text-sand/60">{t(promo.note, lang)}</p>
    </article>
  );
}
