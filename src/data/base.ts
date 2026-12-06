// Адрес на сайта: на campingtsarevo.com сайтът е в корена ("/"), а в прегледа
// на GitHub Pages е в подпапка ("/camping-tsarevo/"). asset() добавя тази подпапка
// към всеки път към файл от public/, напр. asset('/logo.png').
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const asset = (path: string): string => base + path;
