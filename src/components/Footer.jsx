import React, { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { FiPhone, FiMapPin, FiClock, FiInstagram, FiArrowUpRight, FiArrowUp } from 'react-icons/fi'
import Logo from './Logo'
import { ADDRESS, HOURS, INSTAGRAM_URL, MAPS_URL, PHONE_DISPLAY, PHONE_TEL, SERVICE_AREA_TEXT } from '../data/clinic'
import './Footer.css'

// Leaflet працює лише в браузері, тому мапа — окремий чанк, що вантажиться за потреби.
const ClinicMap = lazy(() => import('./ClinicMap'))

function useNearViewport(margin = '600px') {
  const ref = useRef(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || near) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setNear(true); io.disconnect() }
    }, { rootMargin: margin })
    io.observe(el)
    return () => io.disconnect()
  }, [near, margin])
  return [ref, near]
}

const nav = [
  ['#about', 'Про нас'],
  ['#services', 'Послуги'],
  ['#price-list', 'Ціни'],
  ['#doctors', 'Лікарі'],
  ['#gallery', 'Результати'],
  ['#reviews', 'Відгуки'],
]

export default function Footer({ onBooking }) {
  const [mapRef, showMap] = useNearViewport()
  const go = (e, href) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="foot" id="contacts">
      {/* Великий заклик */}
      <div className="container">
        <div className="cta" data-reveal="zoom">
          <span className="cta__float cta__float--1" data-depth="30">🦷</span>
          <span className="cta__float cta__float--2" data-depth="-24">✨</span>
          <span className="cta__float cta__float--3" data-depth="18">💙</span>
          <span className="eyebrow eyebrow--light">Запис на прийом</span>
          <h2 className="cta__title">
            Приходьте знайомитися —<br />
            <span>без страху</span> і поспіху
          </h2>
          <div className="cta__actions">
            <button className="btn btn--light" onClick={onBooking} data-magnetic>
              Записатися онлайн <FiArrowUpRight size={18} />
            </button>
            <a href={PHONE_TEL} className="cta__phone" data-magnetic>
              <FiPhone size={18} /> {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>

      {/* Контакти + мапа */}
      <div className="container foot__grid">
        <div className="foot__info">
          <span className="eyebrow" data-reveal>Як нас знайти</span>
          <h2 className="foot__title" data-reveal style={{ '--d': '60ms' }}>Ми поруч з вами</h2>
          <p className="foot__area" data-reveal style={{ '--d': '80ms' }}>{SERVICE_AREA_TEXT}</p>

          <ul className="foot__contacts">
            <li data-reveal style={{ '--d': '100ms' }}>
              <span className="foot__ic"><FiMapPin /></span>
              <div>
                <small>Адреса</small>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">{ADDRESS}</a>
              </div>
            </li>
            <li data-reveal style={{ '--d': '160ms' }}>
              <span className="foot__ic"><FiPhone /></span>
              <div>
                <small>Телефон</small>
                <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
              </div>
            </li>
            <li data-reveal style={{ '--d': '220ms' }}>
              <span className="foot__ic"><FiClock /></span>
              <div>
                <small>Графік роботи</small>
                <span>{HOURS}</span>
              </div>
            </li>
            <li data-reveal style={{ '--d': '280ms' }}>
              <span className="foot__ic"><FiInstagram /></span>
              <div>
                <small>Instagram</small>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">@vero.nikadent</a>
              </div>
            </li>
          </ul>
        </div>

        <div className="foot__map" data-reveal="clip" ref={mapRef}>
          {showMap && (
            <Suspense fallback={null}>
              <ClinicMap />
            </Suspense>
          )}
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="foot__route">
            Відкрити в Google Maps <FiArrowUpRight />
          </a>
        </div>
      </div>

      {/* Низ */}
      <div className="foot__bottom">
        <div className="container foot__bar">
          <Logo />
          <nav className="foot__nav">
            {nav.map(([h, l]) => <a key={h} href={h} onClick={(e) => go(e, h)}>{l}</a>)}
          </nav>
          <button className="foot__up" onClick={() => scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Нагору">
            <FiArrowUp size={20} />
          </button>
        </div>
        <div className="foot__word" aria-hidden="true">Vero.nikadent</div>
        <div className="container foot__copy">
          <span>© {new Date().getFullYear()} Vero.nikadent. Всі права захищені.</span>
          <span>Зроблено з 💙 для здорових усмішок</span>
        </div>
      </div>
    </footer>
  )
}
