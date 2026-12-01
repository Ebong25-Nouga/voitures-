import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { steps } from '../data.js'

/* La voiture roule le long de la route au fil du défilement.
   Chaque étape s'allume quand la voiture passe devant. */
export default function Steps() {
  const ref = useRef(null)

  useGSAP(
    () => {
      const section = ref.current
      const items = gsap.utils.toArray('.step', section)
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const mobile = window.innerWidth < 900
        const road = section.querySelector('.road')
        const car = section.querySelector('.road-car')
        const dist = () => road.offsetWidth - car.offsetWidth
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            pin: true,
            start: 'top top',
            end: mobile ? '+=1400' : '+=1800',
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress
              items.forEach((el, i) => el.classList.toggle('is-lit', p >= (i + 0.15) / items.length))
            },
          },
        })
        tl.fromTo(car, { x: 0 }, { x: () => dist(), ease: 'none' }, 0)
          .fromTo('.road-progress', { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0)
          .fromTo('.road-dashes', { backgroundPositionX: '0px' }, { backgroundPositionX: '-600px', ease: 'none' }, 0)
        // Petite suspension de la voiture
        gsap.to('.road-car img', { y: -2, duration: 0.18, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      })

      mm.add('(prefers-reduced-motion: reduce)', () => {
        items.forEach((el) =>
          ScrollTrigger.create({ trigger: el, start: 'top 75%', onEnter: () => el.classList.add('is-lit') })
        )
      })
    },
    { scope: ref }
  )

  return (
    <section id="etapes" className="steps" ref={ref} aria-labelledby="steps-title">
      <div className="wrap steps-inner">
        <div className="section-head">
          <h2 id="steps-title" className="h2">De la réservation à la route, en quatre étapes</h2>
        </div>

        <div className="road" aria-hidden="true">
          <div className="road-surface">
            <span className="road-dashes" />
            <span className="road-progress" />
          </div>
          <div className="road-car">
            <img src="/cars/corolla.webp" alt="" />
            <span className="car-shadow" />
          </div>
        </div>

        <ol className="steps-list">
          {steps.map((s, i) => (
            <li className="step" key={s.title}>
              <span className="step-num">{i + 1}</span>
              <h3 className="h4">{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
