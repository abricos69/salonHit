// Brand identity & contact details (bilingual values as { uk, ru }).

export const BRAND = {
  name: { uk: "Хіт", ru: "Хит" },
  full: { uk: "Салон краси «Хіт»", ru: "Салон красоты «Хит»" },
  tagline: {
    uk: "Перукарня • манікюр • краса на Оболоні",
    ru: "Парикмахерская • маникюр • красота на Оболони",
  },
};

export const ADDRESS = {
  uk: "Київ, Оболонь, просп. Героїв, 2Д",
  ru: "Киев, Оболонь, просп. Героев, 2Д",
};

export const METRO = {
  uk: "поряд зі станцією метро «Почайна»",
  ru: "рядом со станцией метро «Почайна»",
};

export const HOURS = {
  uk: "Щодня 9:00 – 21:00",
  ru: "Ежедневно 9:00 – 21:00",
};

export const PHONES = [
  { label: "Kyivstar", value: "067 688 99 66", tel: "+380676889966" },
  { label: "Vodafone", value: "095 909 05 68", tel: "+380959090568" },
];

// All messengers point to the main Kyivstar number.
export const MESSENGERS = {
  viber: "viber://chat?number=%2B380676889966",
  telegram: "https://t.me/+380676889966",
  whatsapp: "https://wa.me/380676889966",
};
