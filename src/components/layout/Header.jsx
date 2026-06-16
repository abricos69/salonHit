"use client";

import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { MAIN_NAV } from "@/constants/nav";
import { PHONES } from "@/constants/brand";
import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/lib/utils";
import { BrandMark } from "@/components/layout/BrandMark";
import { NavLink } from "@/components/layout/NavLink";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { MobileMenu } from "@/components/layout/MobileMenu";

export function Header() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(12);

  const closeMenu = () => setOpen(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors",
        scrolled ? "bg-cream/95 shadow-sm backdrop-blur" : "bg-cream"
      )}
    >
      <div className="container flex h-[72px] items-center justify-between gap-4">
        <BrandMark subtitle />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Головне меню">
          {MAIN_NAV.map((item) => (
            <NavLink key={item.href} href={item.href} label={item.label} />
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${PHONES[0].tel}`}
            className="hidden cursor-pointer items-center gap-2 text-sm font-semibold text-charcoal md:inline-flex"
          >
            <Phone size={16} className="text-gold-600" aria-hidden />
            {PHONES[0].value}
          </a>
          <LanguageToggle />
          <button
            type="button"
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-full text-charcoal lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Закрити меню" : "Відкрити меню"}
            aria-expanded={open}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>

      {open && <MobileMenu onNavigate={closeMenu} />}
    </header>
  );
}
