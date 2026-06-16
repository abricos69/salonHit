// Full price list. price === 0 → shown as "on request".
export const PRICES = [
  {
    id: "cut",
    group: { uk: "Стрижка та укладка", ru: "Стрижка и укладка" },
    rows: [
      { id: "women", name: { uk: "Жіноча стрижка", ru: "Женская стрижка" }, price: 350 },
      { id: "men", name: { uk: "Чоловіча стрижка", ru: "Мужская стрижка" }, price: 0 },
      { id: "kids", name: { uk: "Дитяча стрижка", ru: "Детская стрижка" }, price: 0 },
      { id: "styling", name: { uk: "Укладка", ru: "Укладка" }, price: 190 },
      { id: "bangs", name: { uk: "Підрівнювання чубчика", ru: "Подравнивание чёлки" }, price: 100 },
      { id: "curl", name: { uk: "Завивка / випрямлення", ru: "Завивка / выпрямление" }, price: 250 },
      { id: "evening", name: { uk: "Вечірня зачіска", ru: "Вечерняя причёска" }, price: 600 },
    ],
  },
  {
    id: "color",
    group: { uk: "Фарбування та догляд", ru: "Окрашивание и уход" },
    rows: [
      { id: "roots", name: { uk: "Фарбування коренів (з миттям)", ru: "Окрашивание корней (с мойкой)" }, price: 600 },
      { id: "one-tone", name: { uk: "Фарбування в один тон", ru: "Окрашивание в один тон" }, price: 600 },
      { id: "toning", name: { uk: "Тонування", ru: "Тонирование" }, price: 600 },
      { id: "own-dye", name: { uk: "Фарбування своєю фарбою", ru: "Окрашивание своей краской" }, price: 450 },
      { id: "highlights", name: { uk: "Мелірування", ru: "Мелирование" }, price: 900 },
      { id: "treatment", name: { uk: "Глазурування / лікування", ru: "Глазирование / лечение" }, price: 900 },
      { id: "ombre", name: { uk: "Омбре", ru: "Омбре" }, price: 1500 },
    ],
  },
  {
    id: "nails",
    group: { uk: "Манікюр і педикюр", ru: "Маникюр и педикюр" },
    rows: [
      { id: "manicure", name: { uk: "Манікюр", ru: "Маникюр" }, price: 0 },
      { id: "pedicure", name: { uk: "Педикюр", ru: "Педикюр" }, price: 0 },
      { id: "gel", name: { uk: "Покриття гель-лаком", ru: "Покрытие гель-лаком" }, price: 0 },
      { id: "extension", name: { uk: "Нарощування нігтів", ru: "Наращивание ногтей" }, price: 0 },
    ],
  },
  {
    id: "other",
    group: { uk: "Інші послуги", ru: "Другие услуги" },
    rows: [
      { id: "solarium", name: { uk: "Солярій", ru: "Солярий" }, price: 0 },
      { id: "tattoo-perm", name: { uk: "Татуаж / перманент", ru: "Татуаж / перманент" }, price: 0 },
      { id: "lashes", name: { uk: "Нарощування вій", ru: "Наращивание ресниц" }, price: 0 },
      { id: "tattoo-piercing", name: { uk: "Тату та пірсинг", ru: "Тату и пирсинг" }, price: 0 },
    ],
  },
];
