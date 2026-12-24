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
  mapLink: 'https://maps.app.goo.gl/jyKjMwYvjR6z5uvb6',
  map: { lat: 42.1789792, lng: 27.8435376, name: 'Къмпинг Царево/ Camping Tsarevo' },
};
