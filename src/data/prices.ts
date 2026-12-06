// ЦЕНИ – единственото място, където се пишат цените (в евро, за нощувка).
// Страницата „Цени“ и „От … € на нощувка“ в картите на настаняванията четат оттук,
// така че цена се сменя само тук, а не във всеки език.
// Текстовете (имена, „4–6 гости“ и т.н.) са в translations/*.yaml → prices.rows.

export const season = 2026;

// low = май, юни, септември;  high = юли – август
export const prices = {
  b1:    { low: 115, high: 135 }, // Бунгало Тип 1 – първа линия
  b2:    { low: 100, high: 115 }, // Бунгало Тип 1 – втори и трети ред
  b3:    { low: 100, high: 115 }, // Бунгало Тип 2
  vip:   { low: 130, high: 150 }, // VIP апартамент
  apt:   { low: 80,  high: 90 },  // Апартамент с една спалня
  room:  { low: 50,  high: 60 },  // Двойна стая
  pitch: { low: 40,  high: 40 },  // Място за каравана или кемпер, до 4 души
  extra: { low: 10,  high: 10 },  // Всеки следващ човек (каравана/кемпер)
  pet:   { low: 15,  high: 15 },  // Домашен любимец до 5 кг, на ден (бунгала, апартаменти, стаи)
} as const;

// Цена за целия сезон (една цена, без сезони)
export const seasonPrices = {
  season: 2560, // Каравана за целия сезон: място с навес 6×7 м, без ток и вода
} as const;

export type PriceCode = keyof typeof prices | keyof typeof seasonPrices;

// Редове на таблицата, по групи (заглавията на групите са в prices.groups в YAML)
export const priceGroups: PriceCode[][] = [
  ['b1', 'b2', 'b3'],
  ['vip', 'apt', 'room'],
  ['pitch', 'extra', 'season'],
  ['pet'],
];

// Цена „от“ в картите на настаняванията
export const fromPrice: Record<string, number> = {
  b1: prices.b1.low, b2: prices.b2.low, b3: prices.b3.low,
  vip: prices.vip.low, apt: prices.apt.low, room: prices.room.low,
  caravan: prices.pitch.low, camper: prices.pitch.low,
};

export const euro = (n: number) => `${n} €`;
