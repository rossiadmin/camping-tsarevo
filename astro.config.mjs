import { defineConfig } from 'astro/config';

// SITE_URL и BASE_PATH се задават само при прегледа в GitHub Pages
// (.github/workflows/deploy.yml). Локално и за campingtsarevo.com не се ползват.
export default defineConfig({
  site: process.env.SITE_URL || 'https://campingtsarevo.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'bg',
    locales: ['bg', 'en', 'de', 'fr', 'ro'],
    routing: { prefixDefaultLocale: false },
  },
});
