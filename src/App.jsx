import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Perks from './components/Perks.jsx'
import Fleet from './components/Fleet.jsx'
import CarModal from './components/CarModal.jsx'
import Steps from './components/Steps.jsx'
import Chauffeur from './components/Chauffeur.jsx'
import Film from './components/Film.jsx'
import RoutesSection from './components/RoutesSection.jsx'
import Conditions from './components/Conditions.jsx'
import Reviews from './components/Reviews.jsx'
import Faq from './components/Faq.jsx'
import Booking from './components/Booking.jsx'
import Footer from './components/Footer.jsx'
import { cars } from './data.js'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const iso = (d) => d.toISOString().slice(0, 10)

export default function App() {
  const [booking, setBooking] = useState({
    car: 'rav4',
    start: iso(new Date(Date.now() + 864e5)),
    end: iso(new Date(Date.now() + 4 * 864e5)),
    place: 'Aéroport de Douala',
    chauffeur: false,
  })
  const [category, setCategory] = useState('all')
  const [openCar, setOpenCar] = useState(null)

  // Défilement fluide, désactivé si l'utilisateur préfère moins d'animations
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.1 })
    window.__lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    return () => {
      gsap.ticker.remove(raf)
      window.removeEventListener('load', onLoad)
      lenis.destroy()
      window.__lenis = null
    }
  }, [])

  const toBooking = () => {
    const el = document.getElementById('reservation')
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -72, duration: 1.6 })
    else el.scrollIntoView({ behavior: 'smooth' })
  }

  const pickCar = (id, extra = {}) => {
    const car = cars.find((c) => c.id === id)
    setOpenCar(null)
    setBooking((b) => ({ ...b, car: id, chauffeur: car?.chauffeurOnly ? true : b.chauffeur, ...extra }))
    setTimeout(toBooking, 60)
  }

  const search = (values) => {
    setBooking((b) => ({ ...b, ...values }))
    const el = document.getElementById('flotte')
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -72, duration: 1.4 })
    else el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <a className="skip" href="#reservation">Aller à la réservation</a>
      <Header />
      <main>
        <Hero booking={booking} onSearch={search} onPick={pickCar} />
        <Perks />
        <Fleet category={category} setCategory={setCategory} booking={booking} onOpen={setOpenCar} onPick={pickCar} />
        <Steps />
        <Chauffeur onPick={(id) => pickCar(id, { chauffeur: true })} />
        <Film />
        <RoutesSection />
        <Conditions />
        <Reviews />
        <Faq />
        <Booking booking={booking} setBooking={setBooking} />
      </main>
      <Footer />
      <CarModal carId={openCar} booking={booking} onClose={() => setOpenCar(null)} onPick={pickCar} />
    </>
  )
}
