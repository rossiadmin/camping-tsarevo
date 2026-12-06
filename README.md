# Къмпинг Царево – Astro сайт (BG / EN / DE / FR / RO)

Статичен многоезичен сайт, без WordPress.

## Стартиране
Нужен е Node.js 22.23.4 или по-нов.

    npm install
    npm run dev       # http://localhost:4321
    npm run build     # готовият сайт е в папка dist/
    npm run preview   # преглед на dist/

## Адреси
- Български (основен): `/`, `/bungalows/`, `/apartments/`, `/campers/`, `/pool/`, `/prices/`, `/contact/`
- Другите езици имат префикс: `/en/…`, `/de/…`, `/fr/…`, `/ro/…`
- Превключвател на езика е в горната лента; `hreflang` етикетите се добавят автоматично.

## Къде се сменя съдържанието
- Текстове: `translations/bg.yaml` (основен), `en.yaml`, `de.yaml`, `fr.yaml`, `ro.yaml` – по един файл на език,
  с еднаква структура. Сайтът показва ясна грешка, ако в някой език липсва или е сгрешено име.
- Нов език: копирайте `translations/en.yaml`, преведете го, добавете го в `src/i18n/index.ts` и в `astro.config.mjs`.
- Телефон и имейл: `src/data/site.ts`
- Снимки: сложете файловете в `public/images/` и ги изброете в `src/data/photos.ts`
  (до 6 на настаняване). Снимките в карусела: `heroSlides`. Лого: `public/logo-transparent.png`.
- Цветове и шрифтове: `:root` в `src/styles/global.css`.

## Публикуване
- Истинският сайт: след `npm run build` качете СЪДЪРЖАНИЕТО на `dist/` в `public_html` на хостинга.
- Преглед (за преводачи): https://rossiadmin.github.io/camping-tsarevo/ – обновява се сам след всяко `git push`.

## Отворени въпроси
- Места за каравани/кемпери: тук са 26 + 25; на стария сайт пише 46.
- Къде точно са бунгалата Тип 2.
- Цени (сега „XX €“), реални снимки, лого, карта.
- Преводите на EN/DE/FR/RO са чернова – препоръчва се проверка от говорещ.

## Авторски права / Copyright
© Къмпинг Царево. Всички права запазени. Текстовете, снимките и логото не могат да се използват повторно без писмено разрешение.

© Camping Tsarevo. All rights reserved. The texts, photos and logo may not be reused without written permission.
