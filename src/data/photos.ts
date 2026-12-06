import { asset } from './base';

// Снимки. Сложете файловете в public/images/ и ги изброете тук
// (най-много 6 на настаняване; ако са по-малко, се повтарят).
// Пътищата се пишат от public/ нататък ('/images/...'); asset() ги прави
// верни и за прегледа в GitHub Pages.
const placeholders = [1, 2, 3, 4, 5, 6].map((n) => asset(`/images/placeholder/${n}.svg`));

const real: Record<string, string[]> = {
  // Бунгало Тип 1 – първа линия (resources/Bungalows/Type1FrontLine, редът е от fssort.ini):
  // басейн и бунгала, отвън, веранда, хол, кухня, спалня
  b1: [
    '/images/bungalows/Type1FrontLine/3f626f6c-70fc-4a84-a73d-16c2a49b7a22_cropped.jpg',
    '/images/bungalows/Type1FrontLine/de472e52-831a-4e9e-aabf-5eb20b84492d.JPG',
    '/images/bungalows/Type1FrontLine/fa877507-8084-4b8f-aeda-138108a635a7.JPG',
    '/images/bungalows/Type1FrontLine/IMG_4343.JPG',
    '/images/bungalows/Type1FrontLine/IMG_5868.JPG',
    '/images/bungalows/Type1FrontLine/503c8afc-79d7-4ba9-85c8-88d7e05f1ec5.JPG',
  ],
  // Бунгало Тип 1 – втори и трети ред (resources/Bungalows/Type1): отвън, хол, кухня, спалня, спалня, баня
  b2: [
    '/images/bungalows/Type1/de472e52-831a-4e9e-aabf-5eb20b84492d.JPG',
    '/images/bungalows/Type1/IMG_4343.JPG',
    '/images/bungalows/Type1/IMG_5868.JPG',
    '/images/bungalows/Type1/IMG_4346.JPG',
    '/images/bungalows/Type1/503c8afc-79d7-4ba9-85c8-88d7e05f1ec5.JPG',
    '/images/bungalows/Type1/IMG_1054.JPG',
  ],
  // Бунгало Тип 2: отвън, веранда, кухня, спалня (двойна), спалня (единични), баня
  b3: [
    '/images/bungalows/Type2/69116789-9cd9-4a26-957a-7803e21e38ba.JPG',
    '/images/bungalows/Type2/IMG_6185.JPG',
    '/images/bungalows/Type2/IMG_6132.JPG',
    '/images/bungalows/Type2/af74d1ef-2943-403e-a02b-d22429346923.JPG',
    '/images/bungalows/Type2/IMG_6184.JPG',
    '/images/bungalows/Type2/IMG_6126.JPG',
  ],
  // Каравани (resources/Campers/Caravans): навеси и море, каравани на място, от въздуха, навес, места с дръвчета
  caravan: [
    '/images/caravans/IMG_5870.JPG',
    '/images/caravans/IMG_0151.JPG',
    '/images/caravans/26670c2d-fa33-4a12-9f34-4f4012b0823c.JPG',
    '/images/caravans/IMG_6241.JPG',
    '/images/caravans/IMG_5872.JPG',
  ],
  // Кемпери (resources/Campers/Campers): на място, от въздуха, места с дръвчета
  camper: [
    '/images/campers/IMG_0151.JPG',
    '/images/campers/26670c2d-fa33-4a12-9f34-4f4012b0823c.JPG',
    '/images/campers/IMG_5872.JPG',
  ],
};

// Снимки за страницата „Басейн“: първата е голямата снимка горе, всички 4 са в галерията.
// Текстовете за достъпност са в pool.photoAlt, в същия ред.
export const poolPhotos = [
  '/images/pool/3b28688a-a716-4bca-a7c1-e903c447dad4.JPG', // басейнът по залез (хоризонтална)
  '/images/bungalows/Type1FrontLine/3f626f6c-70fc-4a84-a73d-16c2a49b7a22_cropped.jpg', // басейнът и бунгалата
  '/images/pool/IMG_0169.JPG', // залез над морето
  '/images/hero/4-sunset.jpg', // пуф с логото по залез
].map(asset);

const order = ['b1', 'b2', 'b3', 'vip', 'apt', 'room', 'caravan', 'camper'];

export function photosFor(code: string): string[] {
  const own = (real[code] ?? []).map(asset);
  const shift = Math.max(0, order.indexOf(code)) % placeholders.length;
  const base = own.length ? own : [...placeholders.slice(shift), ...placeholders.slice(0, shift)];
  return Array.from({ length: 6 }, (_, i) => base[i % base.length]);
}

// Снимки за карусела на началната страница (сменят се на всеки 6 секунди).
// Текстовете за достъпност са в translations/*.yaml (home.heroAlt), в същия ред.
export const heroSlides = [
  { src: '/images/hero/1-aerial.jpg', pos: 'center' },
  { src: '/images/hero/5-sea-sunrise.jpg', pos: 'center 55%' },
  { src: '/images/hero/2-pool.jpg', pos: 'center' },
  { src: '/images/hero/6-aerial-beach.jpg', pos: 'center 60%' },
].map((s) => ({ ...s, src: asset(s.src) }));
// Снимки за четирите карти на началната страница: бунгала, апартаменти, каравани, басейн
export const cardImages = [
  '/images/bungalows/Type1FrontLine/3f626f6c-70fc-4a84-a73d-16c2a49b7a22_cropped.jpg', // бунгала
  '/images/hero/4-sunset.jpg',
  '/images/caravans/IMG_5870.JPG',
  '/images/hero/2-pool.jpg',
].map(asset);
