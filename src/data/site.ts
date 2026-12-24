// Данни, еднакви за всички езици. Текстовете са в src/i18n/.
export const site = {
  phone: '+359 882 654 945',
  phoneHref: 'tel:+359882654945',
  // Всички телефони, в този ред (първият е основният – ползва се и за бутоните „Обадете се“).
  // viber/whatsapp = връзки за чат с този номер (менюто на бутона „Обадете се“, раздел „Чат“)
  phones: [
    { label: '+359 882 654 945', href: 'tel:+359882654945', viber: 'viber://chat?number=%2B359882654945', whatsapp: 'https://wa.me/359882654945' },
    { label: '+359 896 362 243', href: 'tel:+359896362243', viber: 'viber://chat?number=%2B359896362243', whatsapp: 'https://wa.me/359896362243' },
  ],
  email: 'reservations@campingtsarevo.com',
  emailHref: 'mailto:reservations@campingtsarevo.com',
  url: 'https://campingtsarevo.com',
  // Карта на страница „Контакти“ (от Google Maps, 2026-12-24): mapLink = връзката на собственика,
  // map = точката на къмпинга (ширина, дължина) и името на мястото в Google
  // Социални мрежи (от собственика, 2026-12-24) – горната жълта лента, футъра и страница „Контакти“
  social: [
    { name: 'Facebook', href: 'https://www.facebook.com/people/%D0%9A%D1%8A%D0%BC%D0%BF%D0%B8%D0%BD%D0%B3-%D0%A6%D0%B0%D1%80%D0%B5%D0%B2%D0%BE-Camping-Tsarevo/100095603080281/' },
    { name: 'Instagram', href: 'https://www.instagram.com/campingtsarevo' },
    { name: 'TikTok', href: 'https://www.tiktok.com/@campingtsarevo' },
  ],
  mapLink: 'https://maps.app.goo.gl/jyKjMwYvjR6z5uvb6',
  map: { lat: 42.1789792, lng: 27.8435376, name: 'Къмпинг Царево/ Camping Tsarevo' },
};
