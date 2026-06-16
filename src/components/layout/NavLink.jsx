"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PAGES } from "@/constants/pages";
import { useLang, t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

function useIsActive(href) {
  const pathname = usePathname();
  if (href === PAGES.HOME) return pathname === PAGES.HOME;
  return pathname.startsWith(href);
}

export function NavLink({ href, label, onNavigate, variant = "desktop" }) {
  const { lang } = useLang();
  const active = useIsActive(href);

  const base = "cursor-pointer font-medium transition-colors";
  const styles =
    variant === "mobile"
      ? cn("rounded-xl px-3 py-3 text-base", active ? "bg-gold-100 text-gold-800" : "text-charcoal")
      : cn(
          "rounded-full px-3.5 py-2 text-sm",
          active ? "bg-gold-100 text-gold-800" : "text-charcoal/80 hover:bg-gold-50 hover:text-gold-800"
        );

  return (
    <Link href={href} onClick={onNavigate} className={cn(base, styles)}>
      {t(label, lang)}
    </Link>
  );
}
