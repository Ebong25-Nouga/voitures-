import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { routes } from '../data.js'

export default function RoutesSection() {
  const ref = useRef(null)
  const max = Math.max(...routes.map((r) => r.km))

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.route-bar span', {
          scaleX: 0,
          duration: 1.2,
          ease: 'expo.out',
          stagger: 0.12,
          scrollTrigger: { trigger: '.route-list', start: 'top 80%' },
        })
      })
    },
    { scope: ref }
  )

  return (
    <section className="routes" ref={ref} aria-labelledby="routes-title">
      <div className="wrap routes-grid">
        <div>
          <h2 id="routes-title" className="h2">Au départ de Douala</h2>
          <p className="lead">
            Nos voitures vont partout au Cameroun. Voici les trajets les plus demandés,
            avec le véhicule qu’on vous conseille.
          </p>
        </div>
        <ul className="route-list">
          {routes.map((r) => (
            <li key={r.to}>
              <div className="route-top">
                <h3 className="route-to">Douala → {r.to}</h3>
                <span className="route-time">{r.time}</span>
              </div>
              <div className="route-bar" aria-hidden="true"><span style={{ width: `${(r.km / max) * 100}%` }} /></div>
              <p className="route-meta">{r.km} km, {r.car.toLowerCase()}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
