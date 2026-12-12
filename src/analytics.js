// Google Analytics 4.
// Ідентифікатор потоку даних (Адміністратор → Потоки даних → «Ідентифікатор показника», формат G-XXXXXXXXXX).
// Поки рядок порожній, аналітика вимкнена.
export const GA_ID = ''

// Дані надсилаються лише з бойового домену — не з локальної розробки чи preview-деплоїв Vercel.
const isProduction = () => /(^|\.)veronikadent\.com\.ua$/.test(window.location.hostname)

export function track(event, params) {
  window.gtag?.('event', event, params)
}

const placeOf = (el) =>
  el.closest('.modal') ? 'booking_modal' : el.closest('section[id], footer[id]')?.id || 'header'

export function initAnalytics() {
  if (!GA_ID || !isProduction()) return

  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() { window.dataLayer.push(arguments) } // eslint-disable-line prefer-rest-params
  window.gtag('js', new Date())
  window.gtag('config', GA_ID)

  // Скрипт Google вантажимо після завантаження сторінки, щоб не гальмувати перший показ.
  const load = () => {
    const s = document.createElement('script')
    s.async = true
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
    document.head.appendChild(s)
  }
  if (document.readyState === 'complete') setTimeout(load, 0)
  else addEventListener('load', () => setTimeout(load, 0), { once: true })

  // Ключові дії відвідувачів: дзвінок, Instagram, маршрут/відгуки в Google Maps.
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]')
    if (!a) return
    const href = a.getAttribute('href')
    if (href.startsWith('tel:')) track('phone_click', { place: placeOf(a) })
    else if (href.includes('instagram.com')) track('instagram_click', { place: placeOf(a) })
    else if (href.includes('maps.app.goo.gl')) track('maps_click', { place: placeOf(a) })
    else if (href.endsWith('.pdf')) track('price_pdf_download', { place: placeOf(a) })
  }, { capture: true })
}
