"use client";

import { useLang, t } from "@/lib/i18n";
import { PriceRow } from "@/components/cards/PriceRow";

export function PriceGroup({ group }) {
  const { lang } = useLang();
  return (
    <div className="overflow-hidden rounded-3xl border border-gold-100 bg-white shadow-sm">
      <h2 className="bg-gold-600 px-6 py-4 font-display text-lg font-semibold text-white">
        {t(group.group, lang)}
      </h2>
      <ul className="divide-y divide-gold-50">
        {group.rows.map((row) => (
          <PriceRow key={row.id} row={row} />
        ))}
      </ul>
    </div>
  );
}
