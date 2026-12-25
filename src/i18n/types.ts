// Структура на текстовете в translations/*.yaml (еднаква за всички езици).
// Ако добавите ново поле в bg.yaml, добавете го и тук, и в другите езици.

type Fact = { b: string; s: string };
type CompareTable = {
  cols: string[];
  rows: { label: string; values: string[]; yes?: boolean }[];
};
type Item = {
  badge: string;
  label: string;
  title: string;
  desc: string;
  facts: Fact[];
  features: string[];
};

export interface Dict {
  htmlLang: string;
  siteName: string;
  place: string;
  description: string;
  ui: {
    call: string; callHead: string; menu: string; skip: string; phone: string; email: string; address: string;
    location: string; photo: string; of: string; close: string; prev: string; next: string;
    from: string; perNight: string; allPrices: string; language: string; pages: string; contacts: string;
    rights: string; privacy: string; cookies: string; footerText: string; follow: string; followText: string; writeUs: string; notFoundTitle: string;
    notFoundText: string; backHome: string;
  };
  nav: {
    home: string; bungalows: string; apartments: string; campers: string;
    pool: string; prices: string; contact: string;
  };
  cta: { a: string; b: string; text: string };
  home: {
    title: string; heroTexts: { a: string; b: string; text: string }[]; btnStay: string; slideLabel: string;
    heroAlt: string[];
    stats: (Fact & { b2?: string; s2?: string })[];
    introA: string; introB: string; p1: string; p2: string;
    boxTitle: string; box: string[];
    cardsA: string; cardsB: string; reviewsA: string; reviewsB: string; reviewsCount: string; reviewLabel: string;
    cards: { key: string; t: string; p: string }[];
  };
  bungalows: {
    title: string; description: string; h1a: string; h1b: string; text: string;
    compareA: string; compareB: string; compare: CompareTable;
  };
  apartments: {
    title: string; description: string; h1a: string; h1b: string; text: string;
    compareA: string; compareB: string; compare: CompareTable;
  };
  campers: {
    title: string; description: string; h1a: string; h1b: string; text: string;
    tilesA: string; tilesB: string; tiles: { t: string; s: string }[];
  };
  pool: {
    title: string; photoAlt: string[]; description: string; h1a: string; h1b: string;
    poolA: string; poolB: string; poolText: string; sub: string; facts: Fact[]; list: string[];
  };
  prices: {
    title: string; description: string; h1a: string; h1b: string; text: string;
    cols: string[]; groups: string[];
    seasonLabel: string;
    rows: Record<'b1' | 'b2' | 'b3' | 'vip' | 'apt' | 'room' | 'pitch' | 'extra' | 'season' | 'pet', { t: string; s: string }>;
    rulesA: string; rulesB: string; rules: { t: string; s: string }[];
    terms: { a: string; b: string; cols: { t: string; items: { k: string; s: string; sub?: string[] }[] }[] };
  };
  contact: { title: string; description: string; h1a: string; h1b: string; text: string; street: string; mapTitle: string; mapOpen: string; mapHead: string; mapShow: string; mapNote: string };
  items: Record<'b1' | 'b2' | 'b3' | 'vip' | 'apt' | 'room' | 'caravan' | 'camper', Item>;
}
