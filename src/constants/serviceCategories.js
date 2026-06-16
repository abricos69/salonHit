import { CATEGORY_SLUG } from "@/constants/pages";

// Top-level categories shown in the home services grid.
export const CATEGORIES = [
  {
    slug: CATEGORY_SLUG.HAIR,
    title: { uk: "Перукарня", ru: "Парикмахерская" },
    short: {
      uk: "Стрижки, укладки, фарбування та догляд для жінок, чоловіків і дітей.",
      ru: "Стрижки, укладки, окрашивание и уход для женщин, мужчин и детей.",
    },
    image: "womenCut",
  },
  {
    slug: CATEGORY_SLUG.MANICURE,
    title: { uk: "Манікюр і педикюр", ru: "Маникюр и педикюр" },
    short: {
      uk: "Доглянуті руки та ніжки, покриття гель-лаком, дизайн.",
      ru: "Ухоженные руки и ножки, покрытие гель-лаком, дизайн.",
    },
    image: "manicure",
  },
  {
    slug: CATEGORY_SLUG.OTHER,
    title: { uk: "Інші послуги", ru: "Другие услуги" },
    short: {
      uk: "Солярій, татуаж, тату, пірсинг, вії, брови та більше.",
      ru: "Солярий, татуаж, тату, пирсинг, ресницы, брови и больше.",
    },
    image: "solarium",
  },
];
