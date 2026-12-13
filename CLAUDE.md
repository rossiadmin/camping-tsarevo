# Camping Tsarevo website (Astro, static, multilingual)

Owner: Bulgarian campsite "Къмпинг Царево" (campingtsarevo.com), Black Sea coast between Tsarevo and Arapya, Popski beach, first line to the sea. No WordPress – this is a static Astro site that replaces the old WordPress pages.

## Commands (run in this folder)
- `npm install` once, then `npm run dev` → http://localhost:4321 (or double-click `start.bat` on Windows)
- `npm run build` → static site in `dist/` (upload the CONTENTS of dist/ to hosting `public_html`)
- `npm run preview` → serve dist/ locally
- On Windows PowerShell, if scripts are blocked: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`

## GitHub (public repo, set up 2026-12-06)
- Public repository; `resources/` is in .gitignore and must never be pushed (owner's original logo/vector files). Mockups also ignored.
- `.github/workflows/deploy.yml` builds on every push to `main` and publishes a PREVIEW on GitHub Pages (`https://<user>.github.io/<repo>/`) with `BASE_PATH`/`SITE_URL` from configure-pages and `PUBLIC_PREVIEW=1` (adds noindex). The real site is still campingtsarevo.com (upload dist/ as before; locally base is "/").
- Because of the sub-folder, every path to a file in public/ must go through `asset()` from `src/data/base.ts`, and page links through `pagePath()` – never write a bare "/images/..." or "/logo.png" in a component. photos.ts keeps plain '/images/...' lists and maps them through asset() at export.
- Linux build on GitHub is case-sensitive: file names in photos.ts must match exactly (e.g. .JPG vs .jpg).

## Structure
- `translations/{bg,en,de,fr,ro}.yaml` – ALL page text, one human-readable YAML file per language (owner's wish, 2026-12-06, so native speakers can review them). `bg.yaml` is the source of truth; the others must have the same names and list lengths. Each file starts with "how to edit" notes for translators – keep them. Quote values containing ": " or starting with "&".
- `src/i18n/types.ts` – the `Dict` interface (add new fields here too). `src/i18n/index.ts` loads the YAML (`?raw` + `yaml` package), turns numbers into text, and on load compares every language with bg.yaml – a missing/extra name or wrong list length stops the page with a clear error naming the file and line path. Also: locales, `pagePath(lang, page)`, `getDict(lang)`. Default language bg lives at `/`, others at `/en/`, `/de/`, `/fr/`, `/ro/`. Page slugs are English and identical in all languages: `bungalows`, `apartments`, `campers`, `pool`, `prices`, `contact`.
- `src/pages/[...slug].astro` – one catch-all page generating every language × page; `src/pages/404.astro`.
- `src/views/*.astro` – one view per page, `src/components/*` – Header (topbar, nav, language switcher), Footer, Hero, AccommodationCard (CSS-only 6-photo gallery + `:target` lightbox), CompareTable (turns into cards below 820px), Tiles, PoolBlock, CTA.
- `src/data/site.ts` (phone/email), `src/data/photos.ts` (hero slides, card images, accommodation photos – placeholders until real photos are added).
- `src/styles/global.css` – all styles, design tokens in `:root`.
- `public/` – logo-transparent.png (hero, header, footer, favicon – owner's choice), logo.png (blue square, only apple-touch-icon now), images/hero/*.jpg (carousel = 4 photos matching resources/FrontPage: 1-aerial, 5-sea-sunrise = IMG_6046(1), 2-pool, 6-aerial-beach = IMG_6301(1); removed: IMG_6198(1) reception building and 4-sunset beanbag (owner took it out of FrontPage) – 4-sunset.jpg no longer used: the home "hotel part" card shows hotel/apartments/IMG_0518_cropped.jpg, a 4:3 crop of the reception building at sunset, since 2026-12-13), gallery folders copied from resources/ with original file names: bungalows/{Type1FrontLine,Type1,Type2} (same structure as resources/Bungalows – owner's wish), caravans, campers, pool, images/placeholder/*.svg.
- `resources/` – original assets from the owner, one subfolder per website place: Logos/, FrontPage/ (carousel), Bungalows/{Type1FrontLine,Type1,Type2}, Campers/{Caravans,Campers}, Pool/. Not part of the build – photos are copied into public/images/ and listed in src/data/photos.ts. A `fssort.ini` in a folder = the owner's chosen photo order. Pool page (owner chose design "A"): full-width photo hero (`poolPhotos[0]`, reuses .home-hero styles) + 3 white stat cards with icons (StatIcon n=3–5) + list + 4-photo clickable gallery with CSS `:target` lightbox (PoolBlock.astro); alt texts in `pool.photoAlt`, same order as `poolPhotos`.

## Design decisions (do not undo without asking)
- Colour scheme "C – Sea Breeze" from the logo: teal #0e5063 (dark/ink AND buttons – owner chose theme "D – teal" on 2026-12-06; green #00a651 is NOT used any more, owner dislikes it; buttons on photos = yellow with teal text; italic accents #1f8478; icon accents gold #f6b318), sun yellow = summer ray #ffe14d (top bar, highlights, buttons on photos, StatIcon suns – owner wants "sunny, neither lemon nor mustard", chose option "C – летен лъч" on 2026-12-13 after trying sunflower #ffd400; tried before: lemon #f5e30b = still the logo yellow, light gold #f8cd3a = too mustard), aqua #6ac7bb, page bg #f2fbf9. Fonts via Fontsource: Manrope, Inter, Lora italic (Cyrillic works).
- Home stat cards under the hero (2026-12-13), order chosen by the owner: bungalows, caravans/campers/tents, hotel, pool. Cards: 25 bungalows, hotel part (two numbers "4 апартамента / 2 двойни стаи" via b2/s2, owner chose card B; StatIcon n=6 = two-storey building with terrace railing and waves, icon option 1), pool, caravans/campers/tents ("26 места за каравани, кемпери и палатки" – owner confirmed 26 in total on 2026-12-13; StatIcon n=7 caravan + gold tent, option A). 4 in a row, 2×2 below 1100 px, 1 column below 600 px. The 13 дка card was removed.
- Home hero = full-bleed auto-rotating photo carousel (4 photos, 6 s each, 24 s cycle, CSS keyframes only, no JS, honours prefers-reduced-motion) with teal overlay, transparent logo on the right, yellow progress bars. Each photo has its own text (home.heroTexts in YAML, same order as heroAlt; a + italic yellow b + text), stacked in one grid cell and faded with the same delays (`hxtxt`); the first is the h1 (owner's wish 2026-12-13; all 4 texts from the owner).
- No JavaScript for galleries/nav: CSS-only (checkbox nav, `:target` lightbox).
- Two phone numbers, in this order: +359 882 654 945, +359 896 362 243 (`site.phones` in src/data/site.ts). Top bar, footer and Contact tile list both. Every call button is `CallButton.astro`: "Обадете се ▾" opening a dropdown with two sections (2026-12-13): "Обаждане" = both numbers (tel:), "Чат" = each number with a purple Viber and a green WhatsApp round icon (links in site.phones: viber://chat?number=…, https://wa.me/…; headings ui.callHead/ui.chatHead) (owner chose option "A – dropdown"; CSS-only `<details>`, prop `up` opens it upwards inside accommodation cards) – no online booking.
- The yellow top bar + white menu bar are wrapped in `.site-top` (Header.astro) which is sticky – both always stay visible while scrolling (owner's wish 2026-12-06).
- Language switch in the yellow top bar = small flag of the current language + dropdown with flag and language name (LangSwitch.astro + Flag.astro, inline SVG flags because Windows doesn't show emoji flags; CSS-only `<details>`). Owner's request 2026-12-06.
- Mobile-friendly comparison tables, one uniform page background, class prefix `ap-`.

## Content facts (from the owner)
- Camp: 13 decares, first line next to the beach, access to main road; 25 bungalows; 26 caravan plots; camper zone 25 places; hotel part: one three-room VIP apartment, three one-bedroom apartments, two double rooms.
- Bungalow Type 1 (first line AND second/third row): 2 separate bedrooms, large living room with kitchen and retractable sofa bed, 4–6 guests, A/C, bathroom + boiler, equipped kitchen, veranda with table + 4 chairs. Type 2: 2 bedrooms with separate A/C (two singles or one double), bathroom, boiler, equipped kitchen, wooden-deck veranda with sofa, up to 4 guests.
- VIP apartment: first line, 2 bedrooms, 1 bathroom, living room with kitchen, sofa bed, large terrace over the sea, 4–6 guests. One-bedroom apartments (3): reception building (two 1st floor with terrace, one ground floor with veranda to the sea), 2 (+2) guests. Double rooms (2): reception building, own bathroom/WC, double bed (can split), TV, no kitchen.
- Caravans/campers: power, water, drain at each place; 6×7 m canopy for seasonal caravan rental; two service buildings; washing machines; pool access included.
- Pool: first line, 6×12 m, 1.40 m deep, salt hydrolysis, children's section, free sun loungers/umbrellas, sea view.

## Open questions / TODO
- If `public/mockups/` or `mockups/` still exist (Pool design mockup, option A was built), delete them before `npm run build`/upload. The owner usually has `npm run dev` running on port 4321 – the Browser pane can open http://localhost:4321/... directly (URLs need a trailing slash, e.g. /pool/).
- Prices (season 2026, from the old campingtsarevo.com/цени page) live ONLY in `src/data/prices.ts` (low = May/June/Sept, high = July–Aug; `season` year fills {year} in the YAML texts). Prices page = grouped table (incl. "Каравана за целия сезон" 2560 € as one price across both columns, and a "Доплащания" group with the pet fee) + 4 rule cards + full "Условия за резервация и анулация" section (prices.terms in YAML, 2 columns, numbering continues; owner chose visible section "A") (RuleIcon.astro; pets = whole dog in profile on a gold lead, owner chose option C; icons picked by ruleIcons in Prices.astro); accommodation cards show the low price as "От … €". Euro only, no leva. Update prices.ts when 2027 prices come.
- Bungalows comparison table has 2 columns, "Тип 1" and "Тип 2" (owner approved the test, pushed 2026-12-13); the Type 1 location value is "Първа линия / Втори и трети ред".
- Camper/caravan counts: owner said 2026-12-13 that the places for caravans, campers and tents are 26 in total (home card). The "camper zone 25 places" fact and the old site's 46 may be out of date – check other pages if they mention 25 or 46.
- Where Type 2 bungalows are located.
- Galleries can hold a video: an `.mp4` entry in photos.ts plays by itself (autoplay, muted, loop) in its gallery slide and in the lightbox; its still frame (same name, `.jpg`) is the thumbnail with a ▶ sign (AccommodationCard `isVideo`; reduced-motion shows only the still). Made with ffmpeg (installed via winget 2026-12-13): silent (-an), 1280 px high, H.264, faststart. First one: b2 slot 4 = IMG_0574 (veranda, portrait) instead of IMG_4346.
- Real photos for accommodation galleries are listed by hand in src/data/photos.ts `real` map (owner declined automatic folder loading – keep explicit lists). Done: b1, b2, b3, caravan, camper, pool, vip, apt, room (hotel photos in public/images/hotel/{VIP,apartments,rooms} from resources/Hotel; galleries always show 6 slots, so 4 photos repeat the first 2). Photo URLs in CSS are quoted (url("...")) because some file names contain "(1)". Home card for bungalows reuses the aerial photo.
- EN/DE/FR/RO translations are drafts – need native review.
- Map on contact page, SEO/OG image, sitemap (add @astrojs/sitemap if wanted).
- Not yet verified with a real `npm run build` by the assistant (could not install Astro in its sandbox) – run it and fix any errors first.

## Conventions
- To add a language: copy `translations/en.yaml`, translate, register in `src/i18n/index.ts` (import + `sources`, `locales`, `langNames`) and `astro.config.mjs` (`i18n.locales`).
- Keep all user-visible text in the translations/*.yaml files, never hardcode in components.
- The old `src/i18n/{bg,en,de,fr,ro}.ts` files are no longer used (verified identical to the YAML on 2026-12-06) – delete them if they still exist.
- Don't add JS frameworks; keep the site static and fast.
