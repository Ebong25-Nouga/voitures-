# Template location de voitures « Sanaga »

Site vitrine pour une agence de location de voitures, en React (Vite), avec des animations GSAP, Motion et Lenis
et un film de motion design réalisé avec Remotion.

## Lancer le site

```bash
npm install
npm run dev      # http://localhost:5173, plus l'adresse réseau pour tester sur téléphone
npm run build    # version de production dans dist/
```

## Adapter le site à une autre agence

Tout le contenu est réuni dans **`src/data.js`** :

| Bloc | Ce qu'on y change |
|---|---|
| `agency` | nom, adresse, WhatsApp, téléphone, e-mail, horaires, note, réseaux sociaux |
| `cars` | véhicules : nom, catégorie, photo, places, boîte, carburant, prix par jour, caution |
| `heroPicks` | voitures proposées dans le sélecteur du hero |
| `durationDiscounts` | tarifs dégressifs (−10 %, −20 %, −30 %) |
| `chauffeurPerDay`, `deliveryFee` | prix du chauffeur et des livraisons |
| `steps`, `chauffeurServices`, `routes` | textes des sections |
| `requirements`, `included`, `reviews`, `faq` | conditions, inclusions, avis, questions |

Les couleurs se changent en haut de **`src/styles.css`** (`:root`).

## Photos des voitures

Les voitures sont **détourées**, au format WebP avec fond transparent, dans `public/cars/`.
Pour ajouter une voiture, utilisez une photo où elle est entière (roues comprises), de profil ou de trois quarts avant.
Détourez-la (par exemple avec [rembg](https://github.com/danielgatis/rembg) ou remove.bg), puis indiquez dans `data.js`
`view: 'side'` (profil) ou `view: 'front'` (trois quarts avant). L'animation d'arrivée s'adapte selon la vue.

## Le film

`public/video/sanaga-film.mp4` (15 s, sans son) est rendu depuis le projet Remotion `~/Downloads/motion/sanaga-film` :

```bash
cd ~/Downloads/motion/sanaga-film
npx remotion studio                                   # modifier le film
npx remotion render SanagaFilm out/sanaga-film.mp4    # refaire la vidéo
```

## Réservation

Le formulaire n'a pas besoin de serveur. Il calcule le prix (tarif dégressif, chauffeur, livraison) et ouvre WhatsApp
avec un message prêt à envoyer au numéro défini dans `agency.whatsapp`.

## Animations

- **Hero :** les voitures de profil traversent la scène, celles vues de face arrivent vers le visiteur. Un sélecteur permet de changer de catégorie.
- **Flotte :** filtres animés, fiche détaillée avec tarifs dégressifs, et la voiture avance au survol.
- **Comment ça marche :** une voiture roule sur une route au défilement et allume chaque étape.
- **Avec chauffeur :** un reflet de lumière balaie la carrosserie.
- **Film :** il se lance quand il devient visible, avec un bouton pause.
- **Trajets :** les barres de distance se remplissent.
- **Réservation :** à l'envoi, les clignotants s'allument et la voiture se déverrouille.

Toutes les animations sont coupées si le visiteur a activé « réduire les animations » dans son système.
