import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Lock, LockOpen } from 'lucide-react'
import { cars, places, formatFCFA, quote, agency, chauffeurPerDay } from '../data.js'

const iso = (d) => d.toISOString().slice(0, 10)
const frDate = (s) => new Date(s + 'T12:00:00').toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'long' })

export default function Booking({ booking, setBooking }) {
  const reduce = useReducedMotion()
  const [local, setLocal] = useState({ name: '', time: '09:00', returnPlace: 'Même lieu' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | error | ok
  const [attempt, setAttempt] = useState(0)

  const car = cars.find((c) => c.id === booking.car) ?? cars[0]
  const days = useMemo(() => {
    const n = Math.round((new Date(booking.end) - new Date(booking.start)) / 864e5)
    return Number.isFinite(n) ? n : 0
  }, [booking.start, booking.end])
  const withDriver = booking.chauffeur || car.chauffeurOnly
  const q = quote(car, days, { chauffeur: withDriver, place: booking.place })

  const touch = (k) => {
    setErrors((er) => ({ ...er, [k]: undefined }))
    if (status !== 'idle') setStatus('idle')
  }
  const setB = (k) => (e) => {
    const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setBooking((b) => ({ ...b, [k]: v }))
    touch(k)
  }
  const setL = (k) => (e) => {
    setLocal((l) => ({ ...l, [k]: e.target.value }))
    touch(k)
  }

  const validate = () => {
    const er = {}
    if (!booking.start) er.start = 'Choisissez la date de départ.'
    else if (booking.start < iso(new Date())) er.start = 'La date de départ est déjà passée.'
    if (!booking.end) er.end = 'Choisissez la date de retour.'
    else if (days < 1) er.end = 'Le retour doit être au moins le lendemain du départ.'
    if (!local.name.trim()) er.name = 'Indiquez votre nom pour que l’on prépare le contrat.'
    return er
  }

  const submit = (e) => {
    e.preventDefault()
    const er = validate()
    setErrors(er)
    setAttempt((a) => a + 1)
    if (Object.keys(er).length) {
      setStatus('error')
      document.getElementById(`b-${Object.keys(er)[0]}`)?.focus()
      return
    }
    setStatus('ok')
    const msg = [
      `Bonjour ${agency.fullName}, je souhaite réserver :`,
      `• ${car.name} (ou similaire)${withDriver ? ', avec chauffeur' : ''}`,
      `• Départ : ${frDate(booking.start)} à ${local.time}, ${booking.place}`,
      `• Retour : ${frDate(booking.end)}, ${local.returnPlace === 'Même lieu' ? booking.place : local.returnPlace}`,
      `• Durée : ${days} jour${days > 1 ? 's' : ''}`,
      q && `• Estimation : ${formatFCFA(q.total)}`,
      `Nom : ${local.name.trim()}`,
    ].filter(Boolean).join('\n')
    window.open(`https://wa.me/${agency.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
  }

  const err = (k) => errors[k] && <p className="field-error" id={`e-${k}`}>{errors[k]}</p>
  const aria = (k) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `e-${k}` : undefined })

  return (
    <section id="reservation" className="booking" aria-labelledby="book-title">
      <div className="wrap book-grid">
        <div>
          <h2 id="book-title" className="h2">Réservez votre voiture</h2>
          <p className="lead">On vous confirme la disponibilité sur WhatsApp en moins de 30 minutes. Aucun paiement en ligne.</p>

          <form className="book-form" onSubmit={submit} noValidate>
            <div className="field field-full">
              <label htmlFor="b-car">Véhicule</label>
              <select id="b-car" value={booking.car} onChange={setB('car')}>
                {cars.map((c) => <option key={c.id} value={c.id}>{c.name}, {formatFCFA(c.price)} / jour</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="b-start">Départ</label>
              <input id="b-start" type="date" min={iso(new Date())} value={booking.start} onChange={setB('start')} {...aria('start')} />
              {err('start')}
            </div>
            <div className="field">
              <label htmlFor="b-time">Heure</label>
              <input id="b-time" type="time" value={local.time} onChange={setL('time')} />
            </div>
            <div className="field">
              <label htmlFor="b-end">Retour</label>
              <input id="b-end" type="date" min={booking.start} value={booking.end} onChange={setB('end')} {...aria('end')} />
              {err('end')}
            </div>
            <div className="field">
              <label htmlFor="b-name">Votre nom</label>
              <input id="b-name" type="text" autoComplete="name" value={local.name} onChange={setL('name')} {...aria('name')} />
              {err('name')}
            </div>
            <div className="field">
              <label htmlFor="b-place">Prise en charge</label>
              <select id="b-place" value={booking.place} onChange={setB('place')}>
                {places.map((p) => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="b-return">Retour du véhicule</label>
              <select id="b-return" value={local.returnPlace} onChange={setL('returnPlace')}>
                {['Même lieu', ...places].map((p) => <option key={p}>{p}</option>)}
              </select>
            </div>
            <label className="toggle field-full">
              <input type="checkbox" checked={withDriver} disabled={car.chauffeurOnly} onChange={setB('chauffeur')} />
              <span className="toggle-ui" aria-hidden="true" />
              <span>
                Avec chauffeur <span className="muted">({car.chauffeurOnly ? 'inclus pour ce véhicule' : `+ ${formatFCFA(chauffeurPerDay)} par jour`})</span>
              </span>
            </label>

            <dl className="quote field-full">
              {q ? (
                <>
                  <div><dt>{days} jour{days > 1 ? 's' : ''} × {formatFCFA(q.daily)}{q.discount.rate ? ` (−${q.discount.rate * 100} %)` : ''}</dt><dd>{formatFCFA(q.base)}</dd></div>
                  {q.driver > 0 && <div><dt>Chauffeur</dt><dd>{formatFCFA(q.driver)}</dd></div>}
                  <div><dt>Livraison, {booking.place}</dt><dd>{q.delivery ? formatFCFA(q.delivery) : 'Offerte'}</dd></div>
                  <div className="quote-total"><dt>Total estimé</dt><dd>{formatFCFA(q.total)}</dd></div>
                </>
              ) : (
                <div><dt>Choisissez vos dates pour voir le prix</dt><dd>—</dd></div>
              )}
            </dl>

            <button type="submit" className="btn btn-vert btn-block field-full">Envoyer la demande sur WhatsApp</button>
            <p className="form-status field-full" role="status">
              {status === 'ok' && 'Demande envoyée sur WhatsApp. On vous confirme la voiture en moins de 30 minutes.'}
              {status === 'error' && 'Il manque une information : corrigez le champ indiqué puis renvoyez.'}
            </p>
          </form>
        </div>

        {/* La voiture choisie : clignotants et déverrouillage à l'envoi */}
        <div className="book-visual" aria-hidden="true">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={car.id}
              className={`book-car ${status === 'ok' ? 'is-unlocked' : ''}`}
              initial={reduce ? { opacity: 0 } : { x: 80, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { x: -80, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 120, damping: 18 }}
            >
              <img src={car.img} alt="" className={`is-${car.view}`} key={`img-${attempt}-${status}`} />
              <span className="blinker blinker-l" />
              <span className="blinker blinker-r" />
              <span className="car-shadow" />
            </motion.div>
          </AnimatePresence>
          <motion.div
            className={`fob is-${status}`}
            key={`fob-${attempt}`}
            animate={status === 'error' && !reduce ? { x: [0, -10, 10, -6, 6, 0] } : { x: 0 }}
            transition={{ duration: 0.45 }}
          >
            {status === 'ok' ? <LockOpen size={20} /> : <Lock size={20} />}
            <span>{status === 'ok' ? 'Déverrouillée. Bonne route !' : `${car.name}, prête à partir`}</span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
