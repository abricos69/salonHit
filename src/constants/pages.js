// Centralized route paths — never hardcode page URLs in components.
export const PAGES = {
  HOME: "/",
  HAIR: "/services/hair",
  MANICURE: "/services/manicure",
  OTHER: "/services/other",
  PRICES: "/prices",
  ABOUT: "/about",
};

// Service category slugs used by the dynamic content lookups.
export const CATEGORY_SLUG = {
  HAIR: "hair",
  MANICURE: "manicure",
  OTHER: "other",
};

export const CATEGORY_PATH = {
  [CATEGORY_SLUG.HAIR]: PAGES.HAIR,
  [CATEGORY_SLUG.MANICURE]: PAGES.MANICURE,
  [CATEGORY_SLUG.OTHER]: PAGES.OTHER,
};
