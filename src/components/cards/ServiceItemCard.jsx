"use client";

import { useLang, t } from "@/lib/i18n";
import { img } from "@/lib/images";
import { Picture } from "@/components/ui/Picture";

export function ServiceItemCard({ item }) {
  const { lang } = useLang();
  return (
    <article className="overflow-hidden rounded-3xl border border-gold-100 bg-white shadow-sm transition-transform duration-300 hover:-translate-y-1">
      <Picture src={img(item.image, 600)} alt={t(item.title, lang)} className="h-48 w-full" />
      <div className="p-6">
        <h3 className="font-display text-xl font-semibold text-ink">{t(item.title, lang)}</h3>
        <p className="mt-2 text-sm text-charcoal/60">{t(item.desc, lang)}</p>
      </div>
    </article>
  );
}
