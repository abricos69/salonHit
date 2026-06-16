"use client";

import { MapPin, Clock } from "lucide-react";
import { useLang, t } from "@/lib/i18n";
import { UI } from "@/constants/ui";
import { BRAND, ADDRESS, METRO, HOURS } from "@/constants/brand";
import { FOOTER_NAV, EXTRA_SERVICES } from "@/constants/nav";
import { BrandMark } from "@/components/layout/BrandMark";
import { MessengerButtons } from "@/components/contact/MessengerButtons";
import { PhoneList } from "@/components/contact/PhoneList";
import { FooterLink } from "@/components/layout/FooterLink";

export function Footer() {
  const { lang } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 bg-ink text-sm text-sand/70">
      <div className="container grid gap-8 py-10 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <BrandMark onDark asLink={false} />
          <p className="mt-3 max-w-xs leading-relaxed text-sand/50">
            {t(UI.common.footerNote, lang)}
          </p>
          <MessengerButtons size="sm" className="mt-4" />
        </div>

        <div className="lg:col-span-4">
          <h4 className="mb-3 font-display text-base font-semibold text-white">
            {t(UI.nav.contacts, lang)}
          </h4>
          <div className="flex items-start gap-2">
            <MapPin size={16} className="mt-0.5 shrink-0 text-gold-400" aria-hidden />
            <span>
              {t(ADDRESS, lang)}
              <span className="block text-xs text-sand/40">{t(METRO, lang)}</span>
            </span>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <Clock size={16} className="shrink-0 text-gold-400" aria-hidden />
            <span>{t(HOURS, lang)}</span>
          </div>
          <div className="mt-3">
            <PhoneList variant="dark" />
          </div>
        </div>

        <nav className="lg:col-span-2" aria-label={t(UI.common.servicesTitle, lang)}>
          <h4 className="mb-3 font-display text-base font-semibold text-white">
            {t(UI.common.servicesTitle, lang)}
          </h4>
          <ul className="space-y-1.5">
            {FOOTER_NAV.map((item) => (
              <FooterLink key={item.href} href={item.href} label={item.label} />
            ))}
          </ul>
        </nav>

        <nav className="lg:col-span-2" aria-label={t(UI.common.moreServices, lang)}>
          <h4 className="mb-3 font-display text-base font-semibold text-white">
            {t(UI.common.moreServices, lang)}
          </h4>
          <ul className="space-y-1.5">
            {EXTRA_SERVICES.map((item) => (
              <FooterLink key={item.id} href={item.href} label={item.label} />
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-1.5 py-4 text-xs text-sand/40 sm:flex-row">
          <span>
            © {year} {t(BRAND.full, lang)}. {t(UI.common.rights, lang)}
          </span>
          <span>{t(ADDRESS, lang)}</span>
        </div>
      </div>
    </footer>
  );
}
