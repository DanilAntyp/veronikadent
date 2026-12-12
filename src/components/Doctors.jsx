import React, { useRef } from 'react'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import { doctors } from '../data/team'
import './Doctors.css'


export default function Doctors() {
  const track = useRef(null)
  const drag = useRef(null)

  const scrollBy = (dir) => {
    const el = track.current
    const card = el.querySelector('.doc')
    el.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: 'smooth' })
  }

  // Перетягування мишею (на тач-екранах працює нативний скрол)
  const onDown = (e) => {
    if (e.pointerType !== 'mouse') return
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false }
    track.current.classList.add('is-drag')
  }
  const onMove = (e) => {
    if (!drag.current) return
    const dx = e.clientX - drag.current.x
    if (Math.abs(dx) > 4) drag.current.moved = true
    track.current.scrollLeft = drag.current.left - dx
  }
  const onUp = () => {
    drag.current = null
    track.current?.classList.remove('is-drag')
  }

  return (
    <section className="doctors section" id="doctors">
      <div className="container doctors__head">
        <div>
          <span className="eyebrow" data-reveal>Наша команда</span>
          <h2 className="h2" data-reveal style={{ '--d': '60ms' }}>
            Люди, яким <em>довіряють</em><br />найменші пацієнти
          </h2>
        </div>
        <div className="doctors__nav" data-reveal style={{ '--d': '120ms' }}>
          <button onClick={() => scrollBy(-1)} aria-label="Попередні"><FiArrowLeft size={22} /></button>
          <button onClick={() => scrollBy(1)} aria-label="Наступні"><FiArrowRight size={22} /></button>
        </div>
      </div>

      <div
        className="doctors__track"
        ref={track}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        data-cursor
      >
        {doctors.map((d, i) => (
          <div className="doc-wrap" key={d.name} data-reveal style={{ '--d': `${i * 80}ms` }}>
            <article className={`doc doc--${d.tone}`}>
              <div className="doc__photo">
                <img
                  src={d.photo}
                  alt={`${d.name} — ${d.role.toLowerCase()}, стоматологія Vero.nikadent`}
                  width={d.w}
                  height={1280}
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                />
              </div>
              <span className="doc__role">{d.role}</span>
              <div className="doc__info">
                <h3>{d.name}</h3>
                <p>{d.bio}</p>
                <div className="doc__tags">
                  {d.tags.map((t) => <span key={t}>{t}</span>)}
                </div>
              </div>
            </article>
          </div>
        ))}
        <div className="doc-spacer" aria-hidden="true" />
      </div>
    </section>
  )
}
