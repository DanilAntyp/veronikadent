import React, { useState, useCallback, useEffect } from 'react'
import { FiCalendar } from 'react-icons/fi'
import { useScrollReveal } from './hooks/useScrollReveal'
import { useInteractions } from './hooks/useInteractions'
import Header from './components/Header'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Services from './components/Services'
import PriceList from './components/PriceList'
import Doctors from './components/Doctors'
import Gallery from './components/Gallery'
import Reviews from './components/Reviews'
import Footer from './components/Footer'
import BookingModal from './components/BookingModal'
import { track } from './analytics'

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [priceTab, setPriceTab] = useState('prophylaxis')

  useScrollReveal()
  useInteractions()

  useEffect(() => {
    // The public Google Maps services link still uses the old price fragment.
    if (window.location.hash === '#prices') {
      window.history.replaceState(window.history.state, '', '#services')
    }

    const section = document.getElementById(window.location.hash.slice(1))
    if (!section) return

    // React renders the sections after the browser's initial fragment lookup.
    const frame = window.requestAnimationFrame(() => {
      section.scrollIntoView({ behavior: 'instant', block: 'start' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [])

  const openBooking = useCallback(() => {
    setIsModalOpen(true)
    track('booking_open')
  }, [])

  const showPrices = useCallback((tab) => {
    setPriceTab(tab)
    document.getElementById('price-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  return (
    <>
      <div className="scroll-progress" />
      <div className="cursor" />

      <Header onBooking={openBooking} />
      <main>
        <Hero onBooking={openBooking} />
        <Marquee />
        <About />
        <Services onShowPrices={showPrices} />
        <PriceList tab={priceTab} setTab={setPriceTab} onBooking={openBooking} />
        <Doctors />
        <Gallery />
        <Reviews />
      </main>
      <Footer onBooking={openBooking} />

      <div className="float-cta">
        <button className="btn" onClick={openBooking}>
          <FiCalendar size={18} /> Записатися на прийом
        </button>
      </div>

      <BookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
