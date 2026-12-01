import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { agency, scrollToId } from '../data.js'

const links = [
  ['flotte', 'La flotte'],
  ['etapes', 'Comment ça marche'],
  ['chauffeur', 'Avec chauffeur'],
  ['conditions', 'Conditions'],
  ['faq', 'Questions'],
]

export default function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (open) window.__lenis?.stop()
    else window.__lenis?.start()
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (id) => (e) => {
    e.preventDefault()
    const wasOpen = open
    setOpen(false)
    setTimeout(() => scrollToId(id), wasOpen ? 300 : 0)
  }

  return (
    <header className={`header ${solid || open ? 'is-solid' : ''}`}>
      <div className="header-inner">
        <a href="#top" className="logo" onClick={go('top')} aria-label={`${agency.fullName}, retour en haut`}>
          <span className="logo-word">{agency.name}</span>
          <span className="logo-sub">location de voitures</span>
        </a>
        <nav className="nav" aria-label="Navigation principale">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={go(id)}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <a href="#reservation" className="btn btn-vert header-cta" onClick={go('reservation')}>Réserver</a>
          <button
            className="burger"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            data-lenis-prevent
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav aria-label="Menu mobile">
              {links.map(([id, label], i) => (
                <motion.a
                  key={id}
                  href={`#${id}`}
                  onClick={go(id)}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.4 }}
                >
                  {label}
                </motion.a>
              ))}
            </nav>
            <a href="#reservation" className="btn btn-vert btn-block" onClick={go('reservation')}>Réserver une voiture</a>
            <p className="mobile-menu-tel">
              {agency.hours} : <a href={`tel:${agency.phoneDisplay.replace(/\s/g, '')}`}>{agency.phoneDisplay}</a>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
