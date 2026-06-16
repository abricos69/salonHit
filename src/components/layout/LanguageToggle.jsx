"use client";

import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const OPTIONS = [
  { value: "uk", label: "UA" },
  { value: "ru", label: "RU" },
];

export function LanguageToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="inline-flex rounded-full border border-gold-200 bg-white/70 p-0.5 text-xs font-semibold">
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => setLang(option.value)}
          aria-pressed={lang === option.value}
          className={cn(
            "cursor-pointer rounded-full px-2.5 py-1 uppercase transition-colors",
            lang === option.value ? "bg-gold-600 text-white" : "text-charcoal/60 hover:text-charcoal"
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
