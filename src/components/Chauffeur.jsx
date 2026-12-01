import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { chauffeurServices, chauffeurLineup, formatFCFA, cars, chauffeurPerDay } from '../data.js'

const lineup = chauffeurLineup.map((l) => ({ ...l, ...cars.find((c) => c.id === l.car) }))
const N = lineup.length

// Profil : la voiture traverse ; face : elle arrive vers nous. dir = sens du défilement.
const variants = {
  enter: ({ view, dir, reduce }) =>
    reduce ? { opacity: 0 } : view === 'side'
      ? { x: dir > 0 ? '60%' : '-60%', opacity: 0, filter: 'blur(8px)' }
      : { scale: 0.6, y: -30, opacity: 0, filter: 'blur(8px)' },
  center: { x: 0, y: 0, scale: 1, opacity: 1, filter: 'blur(0px)' },
  exit: ({ view, dir, reduce }) =>
    reduce ? { opacity: 0 } : view === 'side'
      ? { x: dir > 0 ? '-60%' : '60%', opacity: 0, filter: 'blur(8px)', transition: { duration: 0.4, ease: [0.55, 0, 1, 0.45] } }
      : { scale: 1.1, y: 20, opacity: 0, filter: 'blur(4px)', transition: { duration: 0.3 } },
}

export default function Chauffeur({ onPick }) {
  const ref = useRef(null)
  const stRef = useRef(null)
  const [idx, setIdx] = useState(0)
  const [dir, setDir] = useState(1)
  const reduce = useReducedMotion()

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      const make = (trigger, start, length) => {
        stRef.current = ScrollTrigger.create({
          trigger,
          start,
          end: `+=${length}`,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const i = Math.min(N - 1, Math.floor(self.progress * N))
            setIdx((prev) => {
              if (prev !== i) setDir(i > prev ? 1 : -1)
              return i
            })
          },
        })
      }
      // Ordinateur : toute la section reste en place pendant que les voitures défilent
      mm.add('(min-width: 900px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)', () => {
        make(ref.current, 'top top', N * 520)
      })
      // Mobile et tablette : seule la vitrine reste en place
      mm.add('(max-width: 899px) and (prefers-reduced-motion: no-preference)', () => {
        make(ref.current.querySelector('.ch-show'), 'top 72px', N * 420)
      })
      return () => (stRef.current = null)
    },
    { scope: ref }
  )

  // Cliquer sur un repère fait défiler jusqu'à la voiture correspondante
  const goTo = (i) => {
    const st = stRef.current
    if (!st) {
      setDir(i > idx ? 1 : -1)
      setIdx(i)
      return
    }
    const y = st.start + ((i + 0.5) / N) * (st.end - st.start)
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1 })
    else window.scrollTo({ top: y, behavior: 'smooth' })
  }

  const cur = lineup[idx]

  return (
    <section id="chauffeur" className="chauffeur" ref={ref} aria-labelledby="ch-title">
      <div className="wrap ch-grid">
        <div className="ch-copy">
          <h2 id="ch-title" className="h2">Avec chauffeur, vous n’avez plus qu’à arriver.</h2>
          <p className="lead">
            Nos chauffeurs connaissent Douala par cœur, parlent français et anglais, et attendent sans
            regarder la montre. À partir de {formatFCFA(chauffeurPerDay)} par jour en plus du véhicule.
          </p>
          <ul className="ch-services">
            {chauffeurServices.map((s) => (
              <li key={s.title}>
                <h3 className="h4">{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
          <button className="btn btn-blanc ch-cta-desk" onClick={() => onPick(cur.id)}>Réserver avec chauffeur</button>
        </div>

        <div className="ch-show">
          <div className="ch-stage">
            <span className="ch-glow" aria-hidden="true" />
            <AnimatePresence mode="popLayout" initial={false} custom={{ view: cur.view, dir, reduce }}>
              <motion.div
                key={cur.id}
                className={`ch-car is-${cur.view}`}
                custom={{ view: cur.view, dir, reduce }}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: 'spring', stiffness: 90, damping: 16 }}
              >
                <div className="ch-sweep" style={{ WebkitMaskImage: `url(${cur.img})`, maskImage: `url(${cur.img})` }}>
                  <img src={cur.img} alt={cur.name} loading="lazy" />
                </div>
                <span className="car-shadow" aria-hidden="true" />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="ch-caption" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={cur.id}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="ch-use">{cur.use}</p>
                <p className="ch-name">{cur.name} <span>{cur.note}</span></p>
              </motion.div>
            </AnimatePresence>
            <div className="ch-progress">
              <span className="ch-count">{idx + 1} / {N}</span>
              <div className="ch-dots" role="group" aria-label="Choisir une voiture">
                {lineup.map((l, i) => (
                  <button
                    key={l.id}
                    className={`ch-dot ${i === idx ? 'is-active' : ''} ${i < idx ? 'is-done' : ''}`}
                    onClick={() => goTo(i)}
                    aria-label={`${l.use} : ${l.name}`}
                    aria-current={i === idx ? 'true' : undefined}
                  />
                ))}
              </div>
            </div>
            <button className="btn btn-blanc ch-cta-mob" onClick={() => onPick(cur.id)}>Réserver avec chauffeur</button>
          </div>
        </div>
      </div>
    </section>
  )
}
