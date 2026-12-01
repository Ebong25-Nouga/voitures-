import { Plane, ShieldCheck, Gauge, Headset } from 'lucide-react'

const perks = [
  { Icon: Plane, title: 'Livraison à l’aéroport', text: 'Votre voiture vous attend à la sortie.' },
  { Icon: ShieldCheck, title: 'Assurance tous risques', text: 'Incluse dans chaque location.' },
  { Icon: Gauge, title: 'Kilométrage illimité', text: 'En ville, sans supplément.' },
  { Icon: Headset, title: 'Assistance 24 h/24', text: 'Une personne répond, jour et nuit.' },
]

export default function Perks() {
  return (
    <section className="perks" aria-label="Ce qui est inclus">
      <ul className="wrap perks-list">
        {perks.map(({ Icon, title, text }) => (
          <li key={title}>
            <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
            <div>
              <strong>{title}</strong>
              <span>{text}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
