import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { MapPin, CalendarDays, Star } from 'lucide-react'
import { agency, cars, heroPicks, places, formatFCFA, scrollToId } from '../data.js'

const iso = (d) => d.toISOString().slice(0, 10)

// Les voitures vues de profil traversent la scène ; celles vues de face arrivent vers nous.
const carVariants = {
  enter: ({ view, reduce }) =>
    reduce ? { opacity: 0 } : view === 'side'
      ? { x: '70vw', opacity: 1, filter: 'blur(10px)' }
      : { scale: 0.55, y: -40, opacity: 0, filter: 'blur(8px)' },
  center: { x: 0, y: 0, scale: 1, opacity: 1, filter: 'blur(0px)' },
  exit: ({ view, reduce }) =>
    reduce ? { opacity: 0 } : view === 'side'
      ? { x: '-80vw', opacity: 1, filter: 'blur(10px)', transition: { duration: 0.55, ease: [0.55, 0, 1, 0.45] } }
      : { scale: 1.12, y: 30, opacity: 0, filter: 'blur(4px)', transition: { duration: 0.35, ease: [0.55, 0, 1, 0.45] } },
}

export default function Hero({ booking, onSearch, onPick }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const [pick, setPick] = useState(3)
  const [q, setQ] = useState({ place: booking.place, start: booking.start, end: booking.end })
  const [err, setErr] = useState('')
  const car = cars.find((c) => c.id === heroPicks[pick].car)

  useEffect(() => setQ({ place: booking.place, start: booking.start, end: booking.end }), [booking.place, booking.start, booking.end])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-line > span', { yPercent: 110, duration: 1.1, stagger: 0.1, ease: 'expo.out', delay: 0.5 })
        gsap.from('.hero-fade', { y: 18, autoAlpha: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out', delay: 0.9 })
        // Au défilement, la scène recule légèrement
        gsap.to('.stage', {
          yPercent: 12,
          scale: 0.94,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
        })
      })
    },
    { scope: ref }
  )

  const submit = (e) => {
    e.preventDefault()
    if (!q.start || !q.end || q.end <= q.start) {
      setErr('La date de retour doit être après la date de départ.')
      return
    }
    setErr('')
    onSearch(q)
  }

  return (
    <section id="top" className="hero" ref={ref} aria-labelledby="hero-title">
      <div className="hero-grid wrap">
        <div className="hero-copy">
          <p className="hero-rating hero-fade">
            <Star size={16} fill="currentColor" aria-hidden="true" />
            <strong>{agency.rating.score}/5</strong> sur {agency.rating.count} locations
          </p>
          <h1 id="hero-title" className="hero-title">
            <span className="hero-line"><span>Roulez</span></span>
            <span className="hero-line"><span>sans attendre.</span></span>
          </h1>
          <p className="hero-sub hero-fade">
            Sept modèles, avec ou sans chauffeur, livrés à l’aéroport de Douala ou devant votre porte.
            Réservation confirmée sur WhatsApp en 30 minutes.
          </p>
          <div className="hero-ctas hero-fade">
            <button className="btn btn-vert" onClick={() => scrollToId('reservation')}>Réserver une voiture</button>
            <button className="btn btn-line" onClick={() => scrollToId('flotte')}>Voir la flotte</button>
          </div>
        </div>

        <div className="stage" aria-live="polite">
          <div className="stage-floor" aria-hidden="true" />
          <AnimatePresence mode="wait" initial={!reduce} custom={{ view: car.view, reduce }}>
            <motion.figure
              key={car.id}
              className={`stage-car is-${car.view}`}
              custom={{ view: car.view, reduce }}
              variants={carVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: 'spring', stiffness: 70, damping: 14, mass: 1.1, delay: 0.15 }}
            >
              <img src={car.img} alt={car.name} fetchPriority="high" />
              <img src={car.img} alt="" className="stage-reflect" aria-hidden="true" />
              <span className="car-shadow stage-shadow" aria-hidden="true" />
              <figcaption className="stage-caption">
                <strong>{car.name}</strong>
                <span>dès {formatFCFA(car.price * 0.8)} / jour</span>
                <button className="stage-link" onClick={() => onPick(car.id)}>Réserver ce modèle</button>
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          <div className="stage-tabs hero-fade" role="tablist" aria-label="Choisir une catégorie">
            {heroPicks.map((p, i) => (
              <button
                key={p.label}
                role="tab"
                aria-selected={i === pick}
                className={`stage-tab ${i === pick ? 'is-active' : ''}`}
                onClick={() => setPick(i)}
              >
                {i === pick && <motion.span layoutId="tab-pill" className="stage-tab-pill" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                <span className="stage-tab-label">{p.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Barre de recherche : ordinateur uniquement */}
      <div className="wrap search-wrap hero-fade">
        <form className="search" onSubmit={submit} aria-label="Rechercher une voiture">
          <div className="s-field">
            <label htmlFor="s-place"><MapPin size={16} aria-hidden="true" />Prise en charge</label>
            <select id="s-place" value={q.place} onChange={(e) => setQ({ ...q, place: e.target.value })}>
              {places.map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>
          <div className="s-field">
            <label htmlFor="s-start"><CalendarDays size={16} aria-hidden="true" />Départ</label>
            <input id="s-start" type="date" min={iso(new Date())} value={q.start} onChange={(e) => setQ({ ...q, start: e.target.value })} />
          </div>
          <div className="s-field">
            <label htmlFor="s-end"><CalendarDays size={16} aria-hidden="true" />Retour</label>
            <input id="s-end" type="date" min={q.start} value={q.end} onChange={(e) => setQ({ ...q, end: e.target.value })} />
          </div>
          <button type="submit" className="btn btn-vert s-btn">Voir les voitures</button>
          {err && <p className="s-error" role="alert">{err}</p>}
        </form>
      </div>
    </section>
  )
}
