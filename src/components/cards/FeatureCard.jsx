"use client";

import { Sparkles } from "lucide-react";
import { useLang, t } from "@/lib/i18n";
import { FEATURE_ICONS } from "@/lib/featureIcons";
import { cn } from "@/lib/utils";

export function FeatureCard({ feature, bordered = false }) {
  const { lang } = useLang();
  const Icon = FEATURE_ICONS[feature.icon] ?? Sparkles;
  return (
    <div className={cn("rounded-3xl bg-white p-7 shadow-sm", bordered && "border border-gold-100")}>
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold-100 text-gold-700">
        <Icon aria-hidden />
      </span>
      <h3 className="mt-4 font-display text-lg font-semibold text-ink">
        {t(feature.title, lang)}
      </h3>
      <p className="mt-2 text-sm text-charcoal/60">{t(feature.text, lang)}</p>
    </div>
  );
}
