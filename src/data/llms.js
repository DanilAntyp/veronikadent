// Генерує /llms.txt — короткий опис клініки в Markdown для AI-асистентів
// (ChatGPT, Perplexity, Claude тощо). Створюється під час збірки з тих самих даних, що й сайт.
import { priceCategories, minPrice, formatPrice } from './prices'
import { doctors } from './team'
import { ADDRESS, HOURS, INSTAGRAM_URL, PHONE_DISPLAY, SERVICE_AREA_TEXT } from './clinic'
import { SITE_URL } from './schema'

export function llmsTxt() {
  const services = priceCategories
    .map((c) => `- ${c.title} — від ${formatPrice(minPrice(c))} ₴: ${c.groups.map((g) => g.title).join(', ')}`)
    .join('\n')
  const team = doctors.map((d) => `- ${d.name} — ${d.role}`).join('\n')

  return `# Vero.nikadent

> Дитяча та сімейна стоматологія у Крюківщині (Київська область). Лікування дітей без страху та болю, закис азоту, лікування каналів під мікроскопом (збільшення 25×), ортодонтія, професійна гігієна та відбілювання.

## Контакти

- Адреса: ${ADDRESS}
- Телефон: ${PHONE_DISPLAY} (+380502121394)
- Графік: ${HOURS}
- Сайт: ${SITE_URL}
- Instagram: ${INSTAGRAM_URL}
- Google Maps: https://maps.app.goo.gl/6eArZnWYadFTx1R59

${SERVICE_AREA_TEXT}

## Послуги та ціни

${services}

Ціни в гривнях; точну вартість і план лікування лікар визначає після огляду.

- [Повний прайс-лист на сайті](${SITE_URL}#price-list)
- [Прайс-лист у PDF](${new URL('/pricelist/price-list.pdf', SITE_URL).href})

## Команда

${team}

## Розділи сайту

- [Про клініку](${SITE_URL}#about)
- [Послуги](${SITE_URL}#services)
- [Лікарі](${SITE_URL}#doctors)
- [Відгуки пацієнтів](${SITE_URL}#reviews)
- [Контакти та мапа](${SITE_URL}#contacts)
`
}
