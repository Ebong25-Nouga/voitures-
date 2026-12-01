import { useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { Users, Cog, Fuel, Briefcase, UserRound } from 'lucide-react'
import { cars, categories, formatFCFA, quote } from '../data.js'

const daysBetween = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5)

export default function Fleet({ category, setCategory, booking, onOpen, onPick }) {
  const reduce = useReducedMotion()
  const list = cars.filter((c) => category === 'all' || c.category === category)
  const days = daysBetween(booking.start, booking.end)
  const ref = useRef(null)

  // Les voitures entrent en roulant à chaque passage, dans les deux sens :
  // par la droite en descendant, par la gauche en remontant.
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('.car-card', ref.current).forEach((card) => {
          const car = card.querySelector('.car-drive')
          const shadow = card.querySelector('.car-shadow')
          const drive = (dir) => {
            gsap.fromTo(car, { xPercent: 70 * dir, opacity: 0, filter: 'blur(6px)' }, { xPercent: 0, opacity: 1, filter: 'blur(0px)', duration: 1.1, ease: 'expo.out', overwrite: true })
            gsap.fromTo(shadow, { opacity: 0, scaleX: 0.6 }, { opacity: 1, scaleX: 1, duration: 1.1, ease: 'expo.out', overwrite: true })
          }
          const hide = () => gsap.set([car, shadow], { opacity: 0 })
          ScrollTrigger.create({
            trigger: card,
            start: 'top 88%',
            end: 'bottom 12%',
            onEnter: () => drive(1),
            onEnterBack: () => drive(-1),
            onLeave: hide,
            onLeaveBack: hide,
          })
          // Déjà visible au chargement (ex. après un filtre) : pas de carte vide
          const r = card.getBoundingClientRect()
          if (r.top > window.innerHeight * 0.88 || r.bottom < window.innerHeight * 0.12) hide()
        })
      })
    },
    { scope: ref, dependencies: [category], revertOnUpdate: true }
  )

  return (
    <section id="flotte" className="fleet" ref={ref} aria-labelledby="fleet-title">
      <div className="wrap">
        <div className="section-head section-head-row">
          <div>
            <h2 id="fleet-title" className="h2">La flotte</h2>
            <p className="lead">
              Des voitures de moins de 3 ans, entretenues dans notre atelier d’Akwa.
              {days > 0 && <> Prix calculés pour vos <strong>{days} jour{days > 1 ? 's' : ''}</strong>.</>}
            </p>
          </div>
          <div className="chips" role="group" aria-label="Filtrer par catégorie">
            {categories.map((c) => (
              <button
                key={c.id}
                className={`chip ${category === c.id ? 'is-active' : ''}`}
                aria-pressed={category === c.id}
                onClick={() => setCategory(c.id)}
              >
                {category === c.id && <motion.span layoutId="chip-pill" className="chip-pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                <span>{c.label}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.ul layout className="fleet-grid">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((car) => {
              const q = days > 0 ? quote(car, days) : null
              return (
                <motion.li
                  key={car.id}
                  layout
                  className="car-card"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, x: -60 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 28 }}
                >
                  <button className="car-media" onClick={() => onOpen(car.id)} aria-label={`Voir la fiche : ${car.name}`}>
                    <span className="car-shadow" aria-hidden="true" />
                    <span className={`car-drive is-${car.view}`}>
                      <img src={car.img} alt="" loading="lazy" className={`is-${car.view}`} />
                    </span>
                  </button>
                  {car.chauffeurOnly && <p className="car-badge"><UserRound size={14} aria-hidden="true" />Avec chauffeur</p>}
                  <div className="car-body">
                    <h3 className="car-name">{car.name}<span> ou similaire</span></h3>
                    <ul className="car-specs" aria-label="Caractéristiques">
                      <li><Users size={15} aria-hidden="true" />{car.seats} places</li>
                      <li><Cog size={15} aria-hidden="true" />{car.gearbox}</li>
                      <li><Fuel size={15} aria-hidden="true" />{car.fuel}</li>
                      <li><Briefcase size={15} aria-hidden="true" />{car.luggage} valises</li>
                    </ul>
                    <div className="car-foot">
                      <p className="car-price">
                        <strong>{formatFCFA(car.price)}</strong>
                        <span>par jour</span>
                        {q && <em>{formatFCFA(q.total)} pour {days} jour{days > 1 ? 's' : ''}</em>}
                      </p>
                      <div className="car-actions">
                        <button className="btn btn-line btn-sm" onClick={() => onOpen(car.id)}>Détails</button>
                        <button className="btn btn-vert btn-sm" onClick={() => onPick(car.id)}>Réserver</button>
                      </div>
                    </div>
                  </div>
                </motion.li>
              )
            })}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  )
}
