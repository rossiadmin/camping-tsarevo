import { asset } from './base';

// Снимки. Сложете файловете в public/images/ и ги изброете тук
// (поне 6 на настаняване – ако са по-малко, се повтарят; може и повече, галерията ги показва всички).
// Пътищата се пишат от public/ нататък ('/images/...'); asset() ги прави
// верни и за прегледа в GitHub Pages.
const placeholders = [1, 2, 3, 4, 5, 6].map((n) => asset(`/images/placeholder/${n}.svg`));

const real: Record<string, string[]> = {
  // Бунгало Тип 1 – първа линия: всички 11 от resources/Bungalows/Type1FrontLine (2026-12-24), редът е от fssort.ini:
  // басейн и бунгала, отвън, веранда, хол, кухня, спалня, хол с диван, спалня, видео-разходка, гледка към басейна и морето, баня
  b1: [
    '/images/bungalows/Type1FrontLine/3f626f6c-70fc-4a84-a73d-16c2a49b7a22_cropped.jpg',
    '/images/bungalows/Type1FrontLine/de472e52-831a-4e9e-aabf-5eb20b84492d.JPG',
    '/images/bungalows/Type1FrontLine/fa877507-8084-4b8f-aeda-138108a635a7.JPG',
    '/images/bungalows/Type1FrontLine/IMG_4343.JPG',
    '/images/bungalows/Type1FrontLine/IMG_5868.JPG',
    '/images/bungalows/Type1FrontLine/503c8afc-79d7-4ba9-85c8-88d7e05f1ec5.JPG',
    '/images/bungalows/Type1FrontLine/01e84b89-ff11-4a05-a9b8-bf360c7f14b9.JPG',
    '/images/bungalows/Type1FrontLine/7ff773da-40eb-4e41-9f9e-2125d09f085a.JPG',
    '/images/bungalows/Type1FrontLine/f0e764f00eae4cbe86854c08bbd925a6.mp4', // видео-разходка (от .MOV, без звук); миниатюрата е същото име .jpg
    '/images/bungalows/Type1FrontLine/IMG_8308.JPG',
    '/images/bungalows/Type1FrontLine/IMG_1152.jpg', // смалена от 4284×5712 на 1200×1600
  ],
  // Бунгало Тип 1 – втори и трети ред: всички 14 от resources/Bungalows/Type1 (2026-12-24; няма fssort.ini,
  // редът е мой: отвън, видео на верандата, хол и кухня, спални, баня)
  b2: [
    '/images/bungalows/Type1/IMG_0402.jpg', // отвън
    '/images/bungalows/Type1/IMG_5863.JPG', // бунгалото с верандата
    '/images/bungalows/Type1/IMG_4324.JPG', // бунгалата към морето
    '/images/bungalows/Type1/IMG_5864.JPG', // бунгало с морето отзад (2026-12-24, 720×960)
    '/images/bungalows/Type1/IMG_0574.mp4', // видео на верандата (без звук); миниатюрата е IMG_0574.jpg
    '/images/bungalows/Type1/IMG_4343.JPG', // хол
    '/images/bungalows/Type1/5b9c6c28-dace-4789-8664-5f4a5f5e28ef.JPG', // хол с кухня и диван
    '/images/bungalows/Type1/01e84b89-ff11-4a05-a9b8-bf360c7f14b9.JPG', // диванът
    '/images/bungalows/Type1/IMG_5868.JPG', // кухня
    '/images/bungalows/Type1/503c8afc-79d7-4ba9-85c8-88d7e05f1ec5.JPG', // спалня
    '/images/bungalows/Type1/7ff773da-40eb-4e41-9f9e-2125d09f085a.JPG', // спалня
    '/images/bungalows/Type1/IMG_4346.JPG', // спалня с единично легло
    '/images/bungalows/Type1/IMG_1152.jpg', // баня (смалена на 1200×1600)
  ],
  // Бунгало Тип 2: отвън, веранда, кухня, спалня (двойна), спалня (единични), баня, баня
  b3: [
    '/images/bungalows/Type2/69116789-9cd9-4a26-957a-7803e21e38ba.JPG',
    '/images/bungalows/Type2/IMG_6185.JPG',
    '/images/bungalows/Type2/IMG_6132.JPG',
    '/images/bungalows/Type2/af74d1ef-2943-403e-a02b-d22429346923.JPG',
    '/images/bungalows/Type2/IMG_6184.JPG',
    '/images/bungalows/Type2/IMG_6126.JPG',
    '/images/bungalows/Type2/IMG_6126-2.JPG', // втора баня (2026-12-24, от public/images/bungalow2, смалена от 1536×2048; същото име като горната, затова -2)
  ],
  // Каравани (resources/Campers/Caravans): навеси и море, каравани на място, от въздуха, навес, места с дръвчета
  caravan: [
    '/images/caravans/IMG_5870.JPG',
    '/images/caravans/IMG_0151.JPG',
    '/images/caravans/26670c2d-fa33-4a12-9f34-4f4012b0823c.JPG',
    '/images/caravans/IMG_6241.JPG',
    '/images/caravans/IMG_5872.JPG',
    '/images/campers/IMG_0029.jpg', // каравани под навесите по залез (от resources/Campers/Campers)
    // общите бани и тоалетни (resources/Campers/SharedBathrooms, 2026-12-24; снимките са смалени от ~4300×5700)
    '/images/shared-bathrooms/IMG_5849.jpg', // санитарната сграда отвън
    '/images/shared-bathrooms/IMG_5871.JPG', // санитарната сграда отвън
    '/images/shared-bathrooms/IMG_5841.jpg', // коридорът вътре
    '/images/shared-bathrooms/IMG_5843.jpg', // баня с душ и тоалетна
    '/images/shared-bathrooms/IMG_5845.jpg', // душ
    '/images/shared-bathrooms/IMG_5847.jpg', // мивка
    '/images/shared-bathrooms/IMG_5848.jpg', // тоалетна
  ],
  // Кемпери (resources/Campers/Campers): на място, от въздуха, места с дръвчета
  camper: [
    '/images/campers/IMG_0151.JPG',
    '/images/campers/26670c2d-fa33-4a12-9f34-4f4012b0823c.JPG',
    '/images/campers/IMG_5872.JPG',
  ],
  // VIP апартамент: всички 8 от resources/Hotel/VIP (2026-12-24; няма fssort.ini, редът е мой):
  // тераса, видео, трапезария и хол, кухня, спални
  vip: [
    '/images/hotel/VIP/IMG_1356.jpg', // голямата тераса над морето (смалена от 4184×5579)
    '/images/hotel/VIP/685C46BE-8865-49CD-BBB3-C7407FEDA3D1.mp4', // видео-разходка: хол, кухня и терасата с морето (без звук, 368×640); миниатюрата е същото име .jpg
    '/images/hotel/VIP/att.-1TPtDpWS_BFqTB176hBrBL0NX-jlGaWPDUiMb6A01c.JPG', // трапезария с прозорци към терасата
    '/images/hotel/VIP/IMG_4335.JPG', // хол с диван
    '/images/hotel/VIP/IMG_3828.JPG', // кухня
    '/images/hotel/VIP/IMG_3829.JPG', // кухня с изглед
    '/images/hotel/VIP/IMG_3925.JPG', // спалня
    '/images/hotel/VIP/IMG_4336.JPG', // спалня
  ],
  // Апартаменти с една спалня: всички 14 от resources/Hotel/apartments (2026-12-24; няма fssort.ini, редът е мой):
  // тераси и сградата, видео, хол и кухня, спални, баня. Снимките над 1600 px са смалени.
  apt: [
    '/images/hotel/apartments/PHOTO-2024-07-11-16-55-35(1).jpg', // терасата с изглед към морето
    '/images/hotel/apartments/db6d4a7d-54f3-4013-a161-df6b7503efc5.JPG', // терасата на първия етаж
    '/images/hotel/apartments/e3dd8f03-86f4-4a3d-833f-5e8377b6c6e4.JPG', // верандата на партерния апартамент
    '/images/hotel/apartments/IMG_0518.jpg', // сградата на рецепцията по залез
    '/images/hotel/apartments/b0be2417-e999-457f-9732-f841d0e0bc65.mp4', // видео-разходка из апартамента (без звук, 464×832); миниатюрата е същото име .jpg
    '/images/hotel/apartments/fb4424fc-082e-45f5-83fc-1d6b04cfd5c2.JPG', // хол с трапезария
    '/images/hotel/apartments/35a5e33e-0ee7-40d4-8589-4f6d607a6a8f.JPG', // хол с кухня
    '/images/hotel/apartments/36a2b01f-822d-4777-a98b-f3c9dddf3767.JPG', // хол
    '/images/hotel/apartments/IMG_7356.JPG', // кухня и маса
    '/images/hotel/apartments/IMG_7357.JPG', // хол с диван
    '/images/hotel/apartments/645b6d6c-38df-4bb0-96bf-3457f0aa6aa3.JPG', // спалня с две легла
    '/images/hotel/apartments/IMG_4336.JPG', // спалня с двойно легло
    '/images/hotel/apartments/20540256-c224-4e0c-81e2-b91890955f60.JPG', // баня
    '/images/hotel/apartments/PHOTO-2024-07-11-16-55-38.jpg', // баня
  ],
  // Двойни стаи (resources/Hotel/rooms): стая с TV, легла, гардероб/хладилник, баня
  room: [
    '/images/hotel/rooms/65d0366b-d9a4-45c8-8e7a-6cad08010bca.JPG',
    '/images/hotel/rooms/IMG_5953.mp4', // видео-разходка из стаята (от IMG_5953.MOV, без звук, 720×1280); миниатюрата е IMG_5953.jpg
    '/images/hotel/rooms/3b337efa-77ea-4c71-b914-2ad7e7cc6b19.JPG',
    '/images/hotel/rooms/8e4fcdad-267b-4934-bad5-764a793dea11.JPG',
    '/images/hotel/rooms/8074115e-ba15-48ca-8d84-eb8e745fcc98.JPG',
  ],
};

// Снимки за страницата „Басейн“: всички 9 от resources/Pool (2026-12-24; няма fssort.ini, редът е мой).
// Първата е голямата снимка горе (трябва да е хоризонтална); всички са в галерията.
// Текстовете за достъпност са в pool.photoAlt, в същия ред.
export const poolPhotos = [
  '/images/pool/3b28688a-a716-4bca-a7c1-e903c447dad4.JPG', // басейнът по залез (хоризонтална – голямата снимка горе)
  '/images/pool/IMG_6151.JPG', // басейнът и морето от верандата (смалена на 1200×1600)
  '/images/pool/f1655f7c-b5a0-470a-8832-2a8101079fd3.JPG', // басейнът с шезлонги и морето (смалена на 1200×1600)
  '/images/pool/IMG_6179.JPG', // басейнът отблизо
  '/images/pool/IMG_6181.JPG', // детската част
  '/images/pool/IMG_6177.JPG', // басейнът и сградата на рецепцията
  '/images/pool/IMG_6154.JPG', // басейнът вечер
  '/images/pool/IMG_6155.JPG', // басейнът вечер, с пълна луна
  '/images/pool/IMG_0169.JPG', // залез над морето
].map(asset);

const order = ['b1', 'b2', 'b3', 'vip', 'apt', 'room', 'caravan', 'camper'];

export function photosFor(code: string): string[] {
  const own = (real[code] ?? []).map(asset);
  const shift = Math.max(0, order.indexOf(code)) % placeholders.length;
  const base = own.length ? own : [...placeholders.slice(shift), ...placeholders.slice(0, shift)];
  return Array.from({ length: Math.max(6, base.length) }, (_, i) => base[i % base.length]);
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
  '/images/hotel/apartments/IMG_0518_cropped.jpg', // хотелска част: сградата на рецепцията
  '/images/campers/IMG_0029.jpg', // каравани и кемпери: навесите и морето по залез
  '/images/hero/2-pool.jpg',
].map(asset);
