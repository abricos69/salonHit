"use client";

import { Phone } from "lucide-react";
import { MAIN_NAV } from "@/constants/nav";
import { PHONES } from "@/constants/brand";
import { NavLink } from "@/components/layout/NavLink";

export function MobileMenu({ onNavigate }) {
  return (
    <div className="border-t border-gold-100 bg-cream lg:hidden">
      <nav className="container flex flex-col py-3">
        {MAIN_NAV.map((item) => (
          <NavLink
            key={item.href}
            href={item.href}
            label={item.label}
            variant="mobile"
            onNavigate={onNavigate}
          />
        ))}
        <a
          href={`tel:${PHONES[0].tel}`}
          className="mt-2 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-gold-600 px-5 py-3 font-semibold text-white"
        >
          <Phone size={18} aria-hidden /> {PHONES[0].value}
        </a>
      </nav>
    </div>
  );
}
