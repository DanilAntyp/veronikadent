// Структуровані дані schema.org (JSON-LD) для пошукових систем.
// Лише перевірені факти з сайту: назва, адреса, телефон, графік, команда, прайс.
// Відгуки з Google Maps навмисно НЕ розмічаються: правила Google забороняють
// розмічати рейтинги, зібрані на інших сайтах, і «самохвальні» відгуки LocalBusiness.
import { priceCategories } from './prices'
import { doctors } from './team'
import { CLINIC_POS, INSTAGRAM_URL, SERVICE_AREAS } from './clinic'

export const SITE_URL = 'https://www.veronikadent.com.ua/'
const abs = (path) => new URL(encodeURI(path), SITE_URL).href

const allPrices = priceCategories.flatMap((c) => c.groups.flatMap((g) => g.items.map((i) => i[1])))

export function structuredData() {
  const clinicId = `${SITE_URL}#clinic`

  const dentist = {
    '@type': 'Dentist',
    '@id': clinicId,
    name: 'Vero.nikadent',
    alternateName: ['Veronikadent', 'Стоматологія Vero.nikadent'],
    description:
      'Дитяча та сімейна стоматологія у Крюківщині: лікування дітей без страху, закис азоту, лікування каналів під мікроскопом, ортодонтія, професійна гігієна.',
    url: SITE_URL,
    logo: abs('/logo.png'),
    image: [abs('/images/og-image.jpg'), abs('/images/opt/team.jpg'), abs('/images/opt/kabinet.jpg')],
    telephone: '+380502121394',
    priceRange: `${Math.min(...allPrices)}–${Math.max(...allPrices)} ₴`,
    currenciesAccepted: 'UAH',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'вул. Відродження, 5',
      addressLocality: 'Крюківщина',
      addressRegion: 'Київська область',
      postalCode: '08136',
      addressCountry: 'UA',
    },
    geo: { '@type': 'GeoCoordinates', latitude: CLINIC_POS[0], longitude: CLINIC_POS[1] },
    hasMap: 'https://maps.app.goo.gl/6eArZnWYadFTx1R59',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '20:00',
      },
    ],
    areaServed: [
      { '@type': 'Place', name: 'Крюківщина' },
      ...SERVICE_AREAS.map((a) => ({ '@type': a.type || 'Place', name: a.name })),
    ],
    sameAs: [INSTAGRAM_URL],
    medicalSpecialty: ['https://schema.org/Dentistry', 'https://schema.org/Pediatric'],
    employee: doctors.map((d) => ({
      '@type': 'Person',
      name: d.name,
      jobTitle: d.role,
      image: abs(d.photo),
      worksFor: { '@id': clinicId },
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Прайс-лист Vero.nikadent',
      url: `${SITE_URL}#price-list`,
      itemListElement: priceCategories.map((c) => ({
        '@type': 'OfferCatalog',
        name: c.title,
        itemListElement: c.groups.flatMap((g) =>
          g.items.map(([name, price]) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name },
            price,
            priceCurrency: 'UAH',
          })),
        ),
      })),
    },
  }

  const website = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}#website`,
    url: SITE_URL,
    name: 'Vero.nikadent',
    inLanguage: 'uk-UA',
    publisher: { '@id': clinicId },
  }

  const webpage = {
    '@type': 'WebPage',
    '@id': `${SITE_URL}#webpage`,
    url: SITE_URL,
    name: 'Дитяча та сімейна стоматологія у Крюківщині — Vero.nikadent',
    inLanguage: 'uk-UA',
    isPartOf: { '@id': `${SITE_URL}#website` },
    about: { '@id': clinicId },
    primaryImageOfPage: abs('/images/og-image.jpg'),
  }

  return { '@context': 'https://schema.org', '@graph': [dentist, website, webpage] }
}
