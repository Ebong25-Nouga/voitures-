/* ==========================================================
   CONFIGURATION DU TEMPLATE
   Tout le contenu de l'agence se modifie ici. Aucun autre
   fichier n'a besoin d'être touché pour adapter le site.
   ========================================================== */

export const agency = {
  name: 'Sanaga',
  fullName: 'Sanaga Location',
  tagline: 'Location de voitures à Douala',
  address: 'Rue Joffre, Akwa, Douala',
  whatsapp: '237690000000', // format international, sans + ni espaces
  phoneDisplay: '+237 6 90 00 00 00',
  email: 'contact@sanaga-location.cm',
  hours: '7 h – 21 h, 7 jours sur 7',
  rating: { score: '4,9', count: 486 },
  socials: { instagram: 'https://instagram.com', facebook: 'https://facebook.com', tiktok: 'https://tiktok.com' },
}

export const categories = [
  { id: 'all', label: 'Toutes' },
  { id: 'berline', label: 'Berlines' },
  { id: 'suv', label: 'SUV' },
  { id: '4x4', label: '4x4 et pick-up' },
  { id: 'prestige', label: 'Prestige' },
]

// price = prix par jour (1 à 3 jours). Les tarifs dégressifs sont calculés automatiquement.
export const cars = [
  {
    id: 'corolla',
    name: 'Toyota Corolla',
    category: 'berline',
    img: '/cars/corolla.webp',
    view: 'side',
    seats: 5,
    gearbox: 'Automatique',
    fuel: 'Essence',
    luggage: 2,
    price: 25000,
    deposit: 150000,
    text: 'La berline la plus demandée à Douala : sobre, climatisée et facile à garer à Akwa comme à Bonapriso.',
  },
  {
    id: 'rav4',
    name: 'Toyota RAV4',
    category: 'suv',
    img: '/cars/rav4.webp',
    view: 'front',
    seats: 5,
    gearbox: 'Automatique',
    fuel: 'Essence',
    luggage: 3,
    price: 40000,
    deposit: 250000,
    text: 'Garde au sol confortable pour les routes de saison des pluies, coffre généreux pour la famille.',
  },
  {
    id: 'suv7',
    name: 'SUV familial 7 places',
    category: 'suv',
    img: '/cars/suv7.webp',
    view: 'side',
    seats: 7,
    gearbox: 'Automatique',
    fuel: 'Diesel',
    luggage: 3,
    price: 55000,
    deposit: 300000,
    text: 'Trois rangées de sièges pour les mariages, les retours de vacances et les sorties à Kribi.',
  },
  {
    id: 'hilux',
    name: 'Toyota Hilux',
    category: '4x4',
    img: '/cars/hilux.webp',
    view: 'side',
    seats: 5,
    gearbox: 'Manuelle',
    fuel: 'Diesel',
    luggage: 4,
    price: 50000,
    deposit: 300000,
    text: 'Le pick-up qui ne craint ni les pistes ni les chantiers. Benne couverte sur demande.',
  },
  {
    id: 'landcruiser',
    name: 'Toyota Land Cruiser V8',
    category: '4x4',
    img: '/cars/landcruiser.webp',
    view: 'front',
    seats: 7,
    gearbox: 'Automatique',
    fuel: 'Diesel',
    luggage: 4,
    price: 90000,
    deposit: 500000,
    text: 'Le 4x4 de référence au Cameroun, pour les missions dans l’Ouest comme pour les arrivées remarquées.',
  },
  {
    id: 'lexus',
    name: 'Lexus LX 570',
    category: 'prestige',
    img: '/cars/lexus.webp',
    view: 'front',
    seats: 7,
    gearbox: 'Automatique',
    fuel: 'Essence',
    luggage: 4,
    price: 130000,
    deposit: 800000,
    text: 'Cuir, silence et puissance. Idéal pour les délégations et les week-ends d’exception.',
  },
  {
    id: 'classe-s',
    name: 'Mercedes Classe S',
    category: 'prestige',
    img: '/cars/classe-s.webp',
    view: 'side',
    seats: 4,
    gearbox: 'Automatique',
    fuel: 'Essence',
    luggage: 3,
    price: 150000,
    deposit: 1000000,
    chauffeurOnly: true,
    text: 'Disponible uniquement avec chauffeur. Pour les mariages, les transferts VIP et les rendez-vous qui comptent.',
  },
]

// Catégories proposées dans le sélecteur du hero
export const heroPicks = [
  { label: 'Berline', car: 'corolla' },
  { label: 'SUV', car: 'rav4' },
  { label: '4x4', car: 'hilux' },
  { label: 'Prestige', car: 'lexus' },
]

// Tarifs dégressifs : remise selon la durée
export const durationDiscounts = [
  { from: 1, to: 3, rate: 0, label: '1 à 3 jours' },
  { from: 4, to: 7, rate: 0.1, label: '4 à 7 jours' },
  { from: 8, to: 29, rate: 0.2, label: '8 à 29 jours' },
  { from: 30, to: Infinity, rate: 0.3, label: '30 jours et plus' },
]

export const chauffeurPerDay = 15000
export const deliveryFee = { 'Agence Akwa': 0, 'Aéroport de Douala': 10000, 'Hôtel ou domicile à Douala': 5000, 'Yaoundé': 40000 }

export const places = Object.keys(deliveryFee)

export const steps = [
  { title: 'Choisissez', text: 'Parcourez la flotte et comparez les prix, tout est affiché.' },
  { title: 'Réservez', text: 'Envoyez votre demande sur WhatsApp, on confirme en moins de 30 minutes.' },
  { title: 'On vous livre', text: 'À l’aéroport, à votre hôtel ou chez vous, plein fait et voiture lavée.' },
  { title: 'Roulez', text: 'Assistance 24 h/24 pendant toute la location. On récupère la voiture où vous voulez.' },
]

export const chauffeurServices = [
  { title: 'Transferts aéroport', text: 'Accueil avec pancarte à la sortie, suivi du vol en temps réel.' },
  { title: 'Mariages et cérémonies', text: 'Voitures décorées, chauffeurs en tenue, cortège coordonné.' },
  { title: 'Mise à disposition', text: 'Un chauffeur pour la journée, pour vos rendez-vous en ville.' },
  { title: 'Délégations et VIP', text: 'Convois de plusieurs véhicules, chauffeurs discrets et bilingues.' },
]

// Défilé de la section « Avec chauffeur » : une voiture par usage
export const chauffeurLineup = [
  { car: 'classe-s', use: 'Mariages et cérémonies', note: 'Voiture décorée, chauffeur en costume' },
  { car: 'lexus', use: 'Délégations et VIP', note: 'Cuir, silence, chauffeur bilingue' },
  { car: 'landcruiser', use: 'Missions hors de Douala', note: 'Pistes de l’Ouest et du Littoral' },
  { car: 'suv7', use: 'Familles et groupes', note: 'Jusqu’à 7 personnes et leurs valises' },
  { car: 'corolla', use: 'Transferts aéroport', note: 'Accueil avec pancarte à la sortie' },
]

export const routes = [
  { to: 'Kribi', km: 170, time: '2 h 30', car: 'SUV conseillé' },
  { to: 'Limbé', km: 75, time: '1 h 30', car: 'Berline suffisante' },
  { to: 'Yaoundé', km: 240, time: '3 h 30', car: 'Berline ou SUV' },
  { to: 'Dschang', km: 220, time: '4 h 30', car: '4x4 conseillé' },
]

export const requirements = [
  ['Permis de conduire', 'Valide depuis au moins 2 ans. Le permis international est accepté.'],
  ['Pièce d’identité', 'Carte nationale d’identité ou passeport en cours de validité.'],
  ['Âge minimum', '23 ans, 25 ans pour les véhicules de prestige.'],
  ['Caution', 'Bloquée à la remise des clés et restituée au retour, selon le véhicule.'],
]

export const included = [
  'Assurance tous risques',
  '200 km par jour, illimité en ville',
  'Assistance 24 h/24',
  'Entretien et vidange',
  'Second conducteur gratuit',
  'Siège enfant sur demande',
]

export const reviews = [
  {
    quote: 'Voiture livrée à l’aéroport à 22 h, propre et le plein fait. Le retour s’est fait devant mon hôtel. Rien à redire.',
    name: 'Christelle N.',
    origin: 'Paris, séjour familial',
    stars: 5,
  },
  {
    quote: 'Land Cruiser pour une mission de 10 jours dans l’Ouest. Le tarif dégressif était clair dès le départ, et l’assistance a répondu en pleine nuit.',
    name: 'Hervé K.',
    origin: 'Yaoundé, ONG',
    stars: 5,
  },
  {
    quote: 'Trois Classe S avec chauffeurs pour notre mariage. Ponctuels, élégants, voitures décorées comme demandé.',
    name: 'Laure et Boris',
    origin: 'Douala, mariage',
    stars: 5,
  },
  {
    quote: 'Réservation en 5 minutes sur WhatsApp. Seul bémol : prévoir la caution en espèces ou par carte.',
    name: 'Ibrahim S.',
    origin: 'Garoua, voyage d’affaires',
    stars: 4,
  },
]

export const faq = [
  ['Puis-je payer en Mobile Money ?', 'Oui : Orange Money, MTN Mobile Money, espèces ou carte bancaire. La caution peut être bloquée par carte ou versée en espèces.'],
  ['Puis-je aller hors de Douala ?', 'Oui, partout au Cameroun. Prévenez-nous de votre itinéraire : pour les pistes, on vous conseillera un 4x4.'],
  ['Que se passe-t-il en cas de panne ?', 'Appelez l’assistance 24 h/24. On vous dépanne ou on remplace le véhicule, sans frais si la panne n’est pas de votre fait.'],
  ['Le carburant est-il inclus ?', 'La voiture est livrée avec le plein et se rend avec le plein. Sinon, le carburant manquant est facturé au prix de la pompe.'],
  ['Puis-je annuler ?', 'Gratuitement jusqu’à 24 h avant la prise en charge. Ensuite, une journée de location est retenue.'],
  ['Le chauffeur est-il logé et nourri ?', 'Pour les trajets en ville, rien à prévoir. Pour les déplacements de plusieurs jours, un forfait hébergement et repas de 15 000 FCFA par nuit s’ajoute.'],
]

export const formatFCFA = (n) => new Intl.NumberFormat('fr-FR').format(Math.round(n)).replace(/ /g, ' ') + ' FCFA'

export function discountFor(days) {
  return durationDiscounts.find((d) => days >= d.from && days <= d.to) ?? durationDiscounts[0]
}

export function quote(car, days, { chauffeur = false, place = 'Agence Akwa' } = {}) {
  if (!car || days < 1) return null
  const disc = discountFor(days)
  const daily = Math.round(car.price * (1 - disc.rate))
  const withDriver = chauffeur || car.chauffeurOnly
  const driver = withDriver ? chauffeurPerDay * days : 0
  const delivery = deliveryFee[place] ?? 0
  return { daily, base: daily * days, driver, delivery, total: daily * days + driver + delivery, discount: disc }
}

export function scrollToId(id) {
  const el = id === 'top' ? 0 : document.getElementById(id)
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: id === 'top' ? 0 : -72, duration: 1.4 })
  else if (el === 0) window.scrollTo({ top: 0, behavior: 'smooth' })
  else el?.scrollIntoView({ behavior: 'smooth' })
}
