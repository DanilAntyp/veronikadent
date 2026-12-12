// Єдине джерело контактних даних клініки (NAP) — використовується в розмітці сторінки.
export const PHONE_DISPLAY = '050 212 13 94'
export const PHONE_TEL = 'tel:+380502121394'
export const INSTAGRAM_URL = 'https://www.instagram.com/vero.nikadent/'
export const ADDRESS = 'вул. Відродження 5, Крюківщина, Київська обл., 08136'
export const HOURS = 'Понеділок – Субота, 9:00 – 20:00'

// вул. Відродження 5, Крюківщина, Київська обл., 08136
export const CLINIC_POS = [50.3812693, 30.3845729]
export const MAPS_URL = 'https://maps.app.goo.gl/6eArZnWYadFTx1R59?g_st=it'

// Звідки приїжджають пацієнти (зі слів клініки). gen — родовий відмінок для тексту «з …».
export const SERVICE_AREAS = [
  { name: 'Київ', gen: 'Києва', type: 'City', districts: ['Теремки', 'Оболонь', 'Троєщина'] },
  { name: 'Боярка', gen: 'Боярки', type: 'City' },
  { name: 'Тарасівка', gen: 'Тарасівки' },
  { name: 'Чабани', gen: 'Чабанів' },
  { name: 'Віта-Поштова', gen: 'Віти-Поштової' },
  { name: 'Софіївська Борщагівка', gen: 'Софіївської Борщагівки' },
  { name: 'Святопетрівське', gen: 'Святопетрівського' },
  { name: 'Коцюбинське', gen: 'Коцюбинського' },
]

const fromList = SERVICE_AREAS.map((a) => (a.districts ? `${a.gen} (${a.districts.join(', ')})` : a.gen))
export const SERVICE_AREA_TEXT =
  `Крюківщина — поруч з Вишневим. До нас приїжджають з ${fromList.slice(0, -1).join(', ')} та ${fromList.at(-1)}.`
