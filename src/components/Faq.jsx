import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { faq, agency } from '../data.js'

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="faq" aria-labelledby="faq-title">
      <div className="wrap faq-grid">
        <div>
          <h2 id="faq-title" className="h2">Questions fréquentes</h2>
          <p className="lead">Une autre question ? On répond sur WhatsApp, {agency.hours.toLowerCase()}.</p>
          <a className="btn btn-line" href={`https://wa.me/${agency.whatsapp}`} target="_blank" rel="noopener">Poser une question</a>
        </div>
        <ul className="faq-list">
          {faq.map(([q, a], i) => {
            const isOpen = open === i
            return (
              <li key={q} className={isOpen ? 'is-open' : ''}>
                <h3>
                  <button
                    className="faq-q"
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    id={`faq-q-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    {q}
                    <Plus size={20} className="faq-icon" aria-hidden="true" />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-a-${i}`}
                      role="region"
                      aria-labelledby={`faq-q-${i}`}
                      className="faq-a"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p>{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
