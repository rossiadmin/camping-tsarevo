// /sitemap.xml – list of all pages for Google (Search Console). Built from the same page list as the site,
// so new pages and languages appear here by themselves. Each page names its versions in the other languages.
import type { APIRoute } from 'astro';
import { locales, pageKeys, pagePath, defaultLang, type Lang } from '../i18n';

export const GET: APIRoute = ({ site }) => {
  const url = (l: Lang, page: string) => new URL(pagePath(l, page), site).href;
  const entries = pageKeys.flatMap((page) => {
    const versions = [
      ...locales.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${url(l, page)}"/>`),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${url(defaultLang, page)}"/>`,
    ].join('\n');
    return locales.map((l) => `  <url>\n    <loc>${url(l, page)}</loc>\n${versions}\n  </url>`);
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
