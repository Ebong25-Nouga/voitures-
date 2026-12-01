import { Instagram, Facebook, MessageCircle } from 'lucide-react'
import { agency, scrollToId } from '../data.js'

export default function Footer() {
  const go = (id) => (e) => {
    e.preventDefault()
    scrollToId(id)
  }
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-title">{agency.fullName}</p>
          <p>{agency.address}<br />{agency.hours}</p>
        </div>
        <div>
          <p className="footer-title">Contact</p>
          <p>
            <a href={`tel:${agency.phoneDisplay.replace(/\s/g, '')}`}>{agency.phoneDisplay}</a><br />
            <a href={`mailto:${agency.email}`}>{agency.email}</a>
          </p>
        </div>
        <nav aria-label="Liens du pied de page">
          <p className="footer-title">Location</p>
          <ul>
            <li><a href="#flotte" onClick={go('flotte')}>La flotte</a></li>
            <li><a href="#chauffeur" onClick={go('chauffeur')}>Avec chauffeur</a></li>
            <li><a href="#conditions" onClick={go('conditions')}>Conditions</a></li>
            <li><a href="#reservation" onClick={go('reservation')}>Réserver</a></li>
          </ul>
        </nav>
        <div>
          <p className="footer-title">Suivez-nous</p>
          <div className="socials">
            <a className="round-btn" href={agency.socials.instagram} target="_blank" rel="noopener" aria-label="Instagram"><Instagram size={18} /></a>
            <a className="round-btn" href={agency.socials.facebook} target="_blank" rel="noopener" aria-label="Facebook"><Facebook size={18} /></a>
            <a className="round-btn" href={`https://wa.me/${agency.whatsapp}`} target="_blank" rel="noopener" aria-label="WhatsApp"><MessageCircle size={18} /></a>
          </div>
        </div>
      </div>
      <p className="footer-giant" aria-hidden="true">{agency.name}</p>
      <div className="wrap footer-bottom">
        <span>© 2026 {agency.fullName}. Tous droits réservés.</span>
        <span>Douala, Cameroun</span>
      </div>
    </footer>
  )
}
