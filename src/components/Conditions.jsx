import { IdCard, FileCheck2, CalendarCheck, Wallet, Check } from 'lucide-react'
import { requirements, included } from '../data.js'

const icons = [IdCard, FileCheck2, CalendarCheck, Wallet]

export default function Conditions() {
  return (
    <section id="conditions" className="conditions" aria-labelledby="cond-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="cond-title" className="h2">Ce qu’il vous faut pour louer</h2>
        </div>
        <div className="cond-grid">
          <ul className="req-list">
            {requirements.map(([t, d], i) => {
              const Icon = icons[i] ?? Check
              return (
                <li key={t}>
                  <span className="req-icon" aria-hidden="true"><Icon size={20} strokeWidth={1.7} /></span>
                  <div>
                    <h3 className="h4">{t}</h3>
                    <p>{d}</p>
                  </div>
                </li>
              )
            })}
          </ul>
          <div className="included-card">
            <h3 className="h4">Toujours inclus</h3>
            <ul>
              {included.map((i) => <li key={i}><Check size={16} aria-hidden="true" />{i}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
