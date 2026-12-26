// Data about the campsite for Google (schema.org JSON-LD, not visible on the page).
// Only facts that are on the site. No star rating here on purpose: Google does not allow a business to mark up
// reviews about itself that were collected on another site.
import { site } from './site';
import { prices } from './prices';
import { asset } from './base';
import { getDict, pagePath, type Lang, type PageKey } from '../i18n';

const nights = [prices.b1, prices.b2, prices.b3, prices.vip, prices.apt, prices.room, prices.pitch];
const range = `€${Math.min(...nights.map((n) => n.low))}–€${Math.max(...nights.map((n) => n.high))}`;

export function schemaFor(lang: Lang, page: PageKey, title: string, base: URL) {
  const d = getDict(lang);
  const abs = (p: string) => new URL(p, base).href;
  const graph: object[] = [];
  if (page === '' || page === 'contact') {
    graph.push({
      '@type': 'Campground',
      '@id': abs(pagePath('bg')) + '#campground',
      name: d.siteName,
      alternateName: lang === 'bg' ? 'Camping Tsarevo' : 'Къмпинг Царево',
      description: d.description,
      url: abs(pagePath(lang)),
      image: abs(asset('/images/share.jpg')),
      logo: abs(asset('/logo.png')),
      telephone: site.phones.map((p) => p.label),
      email: site.email,
      address: { '@type': 'PostalAddress', streetAddress: lang === 'bg' ? 'Попски плаж' : 'Popski beach', addressLocality: lang === 'bg' ? 'Царево' : 'Tsarevo', postalCode: '8260', addressCountry: 'BG' },
      geo: { '@type': 'GeoCoordinates', latitude: site.map.lat, longitude: site.map.lng },
      hasMap: site.mapLink,
      priceRange: range,
      currenciesAccepted: 'EUR',
      sameAs: site.social.map((s) => s.href),
    });
  }
  if (page === '') graph.push({ '@type': 'WebSite', name: d.siteName, url: abs(pagePath(lang)), inLanguage: d.htmlLang });
  else graph.push({ '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: d.siteName, item: abs(pagePath(lang)) },
    { '@type': 'ListItem', position: 2, name: title, item: abs(pagePath(lang, page)) },
  ] });
  // "<" is escaped so that no text can ever close the script tag
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}
