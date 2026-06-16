import { PAGES } from "@/constants/pages";
import { UI } from "@/constants/ui";

// Primary header navigation.
export const MAIN_NAV = [
  { href: PAGES.HOME, label: UI.nav.home },
  { href: PAGES.HAIR, label: UI.nav.hair },
  { href: PAGES.MANICURE, label: UI.nav.manicure },
  { href: PAGES.OTHER, label: UI.nav.other },
  { href: PAGES.PRICES, label: UI.nav.prices },
  { href: PAGES.ABOUT, label: UI.nav.about },
];

// Footer "services" column.
export const FOOTER_NAV = [
  { href: PAGES.HAIR, label: UI.nav.hair },
  { href: PAGES.MANICURE, label: UI.nav.manicure },
  { href: PAGES.OTHER, label: UI.nav.other },
  { href: PAGES.PRICES, label: UI.nav.prices },
  { href: PAGES.ABOUT, label: UI.nav.about },
];

// Extra services (original site footer "Меню сайта"), each linked to a page.
export const EXTRA_SERVICES = [
  { id: "shatush", label: { uk: "Окрашування шатуш", ru: "Окрашивание шатуш" }, href: PAGES.HAIR },
  { id: "extension", label: { uk: "Нарощування волосся", ru: "Наращивание волос" }, href: PAGES.HAIR },
  { id: "treatment", label: { uk: "Лікування волосся", ru: "Лечение волос" }, href: PAGES.HAIR },
  { id: "reconstruction", label: { uk: "Реконструкція волосся", ru: "Реконструкция волос" }, href: PAGES.HAIR },
  { id: "lashes", label: { uk: "Нарощування вій", ru: "Наращивание ресниц" }, href: PAGES.OTHER },
  { id: "nails", label: { uk: "Нарощування нігтів", ru: "Наращивание ногтей" }, href: PAGES.MANICURE },
  { id: "brows", label: { uk: "Татуаж брів", ru: "Татуаж бровей" }, href: PAGES.OTHER },
  { id: "massage", label: { uk: "Антицелюлітний масаж", ru: "Антицеллюлитный массаж" }, href: PAGES.OTHER },
  { id: "wraps", label: { uk: "Обгортання для схуднення", ru: "Обёртывания для похудения" }, href: PAGES.OTHER },
  { id: "makeup", label: { uk: "Візажист", ru: "Визажист" }, href: PAGES.OTHER },
];
