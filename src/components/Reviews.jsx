import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { reviews, agency } from '../data.js'

export default function Reviews() {
  const [i, setI] = useState(0)
  const [dir, setDir] = useState(1)
  const reduce = useReducedMotion()
  const go = (d) => {
    setDir(d)
    setI((v) => (v + d + reviews.length) % reviews.length)
  }
  const r = reviews[i]

  return (
    <section className="reviews" aria-labelledby="rev-title" aria-roledescription="carrousel">
      <div className="wrap rev-grid">
        <div className="rev-score">
          <h2 id="rev-title" className="h2">Nos clients en parlent</h2>
          <p className="rev-big"><strong>{agency.rating.score}</strong><span>/5</span></p>
          <p className="muted">sur {agency.rating.count} locations notées</p>
        </div>
        <div>
          <div className="rev-stage">
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={i}
                className="review"
                initial={reduce ? { opacity: 0 } : { x: dir * 40, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { x: dir * -40, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="stars" aria-label={`Note : ${r.stars} sur 5`}>
                  {Array.from({ length: 5 }, (_, k) => (
                    <Star key={k} size={16} aria-hidden="true" fill={k < r.stars ? 'currentColor' : 'none'} />
                  ))}
                </div>
                <blockquote>« {r.quote} »</blockquote>
                <figcaption><strong>{r.name}</strong><span>{r.origin}</span></figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
          <div className="rev-controls">
            <button className="round-btn" onClick={() => go(-1)} aria-label="Avis précédent"><ChevronLeft size={20} /></button>
            <span className="rev-count" aria-live="polite">{i + 1} / {reviews.length}</span>
            <button className="round-btn" onClick={() => go(1)} aria-label="Avis suivant"><ChevronRight size={20} /></button>
          </div>
        </div>
      </div>
    </section>
  )
}
