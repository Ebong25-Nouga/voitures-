import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { X, Users, Cog, Fuel, Briefcase, Check } from 'lucide-react'
import { cars, durationDiscounts, formatFCFA, included, chauffeurPerDay } from '../data.js'

export default function CarModal({ carId, onClose, onPick }) {
  const car = cars.find((c) => c.id === carId)
  const closeRef = useRef(null)
  const lastFocus = useRef(null)

  useEffect(() => {
    if (!car) return
    lastFocus.current = document.activeElement
    window.__lenis?.stop()
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => closeRef.current?.focus(), 50)
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      window.removeEventListener('keydown', onKey)
      window.__lenis?.start()
      document.body.style.overflow = ''
      lastFocus.current?.focus?.({ preventScroll: true })
    }
  }, [carId]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <AnimatePresence>
      {car && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            className="car-modal"
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-labelledby="car-modal-title"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <button ref={closeRef} className="modal-close round-btn" onClick={onClose} aria-label="Fermer la fiche">
              <X size={20} />
            </button>
            <div className="cm-stage">
              <motion.img
                src={car.img}
                alt={car.name}
                className={`is-${car.view}`}
                initial={car.view === 'side' ? { x: 120, opacity: 0 } : { scale: 0.8, opacity: 0 }}
                animate={{ x: 0, scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 90, damping: 15, delay: 0.1 }}
              />
              <span className="car-shadow" aria-hidden="true" />
            </div>
            <div className="cm-body">
              <h2 id="car-modal-title" className="h3">{car.name} <span className="muted">ou similaire</span></h2>
              <p className="cm-text">{car.text}</p>
              <ul className="car-specs cm-specs">
                <li><Users size={15} aria-hidden="true" />{car.seats} places</li>
                <li><Cog size={15} aria-hidden="true" />{car.gearbox}</li>
                <li><Fuel size={15} aria-hidden="true" />{car.fuel}</li>
                <li><Briefcase size={15} aria-hidden="true" />{car.luggage} valises</li>
              </ul>

              <h3 className="h4">Prix par jour selon la durée</h3>
              <table className="price-table">
                <tbody>
                  {durationDiscounts.map((d) => (
                    <tr key={d.label}>
                      <th scope="row">{d.label}</th>
                      <td>{formatFCFA(car.price * (1 - d.rate))}</td>
                      <td className="muted">{d.rate ? `−${d.rate * 100} %` : ''}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="cm-note">
                {car.chauffeurOnly ? 'Chauffeur inclus dans la réservation' : `Chauffeur en option : ${formatFCFA(chauffeurPerDay)} par jour`}.
                Caution : {formatFCFA(car.deposit)}, restituée au retour.
              </p>

              <h3 className="h4">Inclus</h3>
              <ul className="cm-included">
                {included.map((i) => <li key={i}><Check size={15} aria-hidden="true" />{i}</li>)}
              </ul>
              <button className="btn btn-vert btn-block" onClick={() => onPick(car.id)}>Réserver ce modèle</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
