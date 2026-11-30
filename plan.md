# Plan — évolution de Volailles d’Or

## Objectif

Conserver le contenu, les médias, les documents et les attributions du site importé, tout en faisant vivre la vitrine en plusieurs pages. Garder le slogan « Vous servir de la volaille comme de l’Or », la palette orange et blanc et les marques Volailles d’Or et Coqivoire bien distinctes. À la demande suivante, enrichir les pages jugées trop simples et reconstruire une galerie proche de l’ancienne, avec des photos d’événements parcourables.

## Architecture d’implémentation

Le projet reste une application React/Vite avec `react-router-dom`. `VolaillesApp.tsx` garde le shell partagé (navigation, contenu routé, pied de page et contact flottant). Les composants existants restent responsables de leurs contenus : accueil éditorial, catalogue, recettes Coqivoire créditées, marque et documents, services, galerie et contact. Les routes `/`, `/catalogue`, `/recettes`, `/marque`, `/services`, `/galerie` et `/contact` restent distinctes et le manifeste est maintenu synchronisé.

Développer les pages autour des informations déjà confirmées : accueil éditorial avec raccourcis, repères photo et accès aux événements; catalogue filtrable avec catégories mises en avant, FAQ déroulante et ruban à défilement automatique reprenant les 13 annonces locales du composant catalogue historique Volailles d’Or (sans images Coqivoire), avec pause, commandes manuelles et ouverture en grand; page recettes mieux hiérarchisée sans réattribuer les recettes de Coqivoire; page marque plus narrative avec ses documents; services expliqués avec des réponses pratiques; contact organisé et FAQ avant prise de contact. Signaler que les tarifs imprimés dans les anciennes annonces doivent être confirmés. Utiliser des menus déroulants natifs et clavier-accessibles pour regrouper les pages dans l’en-tête et des accordéons `<details>` pour les questions. N’ajouter ni promesses commerciales ni détails non confirmés.

Reprendre le fonctionnement de l’ancienne galerie avec les 7 images effectivement conservées dans `src/assets/galerie/`, réparties entre les deux événements déjà présentés (SARA 2025 et visite à l’Ambassade des États-Unis). Afficher les séries séparément, avec lieu, dates et nombre exact de photos; proposer un diaporama contrôlable, des points de navigation, des miniatures cliquables et une visionneuse accessible (ouvrir en grand, précédent/suivant, légendes et fermeture au clavier). Conserver une section de logos/références sans suggérer de nouvelle relation commerciale. Les médias existants sont réutilisés sans les remplacer par des images génériques.

## Direction visuelle

- **Mouvement** : éditorial contemporain doux, inspiré de la hiérarchie de contenu et de la simplicité de découverte de Spotify, sans reproduire son interface.
- **Principes** : pages spécialisées riches mais faciles à parcourir; menus et accordéons visibles, clavier-accessibles; typographie expressive mais lisible; photographie généreuse et contextualisée.
- **Philosophie des couleurs** : reprendre l’orange dominant du logo (`#FB7E12`) comme signature, le blanc comme surface principale et des nuances orange très pâles pour les sections secondaires. Garder un charbon chaud pour le texte et un orange brûlé pour les zones sombres, sans accent vert.
- **Paradigme de mise en page** : accueil éditorial complété par des modules d’aperçu; pages autonomes de contenu avec introductions, sous-sections et appels à l’action; navigation et pied de page partagés.
- **Éléments-signature** : slogan en grande sérif; accents orange en pastilles et liens actifs; mosaïques photo asymétriques et cartes d’événements avec visionneuse.
- **Interactions** : liens entre routes, menus déroulants groupés, FAQ en accordéons, filtres de catalogue/galerie, visionneuse photo avec navigation et fermeture au clavier; respect de la préférence de réduction des animations.
- **Animation** : révélation GSAP légère des sections au défilement et entrée éditoriale du hero; micro-animation Motion douce et interactive du logo partagé; aucun mouvement indispensable à la compréhension, et arrêt en préférence `prefers-reduced-motion`.
- **Typographie** : Young Serif pour les titres et Figtree pour les textes, auto-hébergées via Fontsource (aucun appel à Google Fonts).
- **Essence de marque** : une entreprise ivoirienne de volaille et de services avicoles, au service de ses clients et partenaires; chaleureuse, fiable, accessible.
- **Voix de marque** : simple, accueillante et factuelle. Slogan principal : « Vous servir de la volaille comme de l’Or ». Les recettes Coqivoire restent identifiées comme des inspirations externes.
- **Logo** : conserver le logo Volailles d’Or déjà fourni; harmoniser le reste de l’interface autour de l’orange sans altérer la marque source.
- **Couleur-signature** : orange du logo `#FB7E12`, avec du blanc, des tons orange très clairs et du charbon chaud pour la lisibilité.

## Organisation des fichiers

- `src/VolaillesApp.tsx` : shell de navigation et déclaration des routes.
- `src/pages/` : compositions dédiées pour les sept routes, en réutilisant les composants existants.
- `src/components/` : navigation, pied de page, hero, sections de contenu et visionneuse de galerie.
- `src/components/BrandMark.tsx` et `src/components/ScrollMotion.tsx` : micro-animation Motion du logo et animations GSAP liées au cycle de vie des routes.
- `src/lib/siteData.ts` : données de produits, services, recettes, événements et légendes/alternatives des médias d’archive.
- `src/modern.css` : tokens orange/blanc, styles éditoriaux, menus déroulants, mosaïques, adaptations responsive et règles de réduction du mouvement.
- `index.html` et `public/manus-routes.json` : métadonnées et inventaire des pages.

## Refonte de novembre 2026

- Principes visuels : `DESIGN.md` (fond blanc, une seule couleur de marque, photos d’abord, rayons 14/20/32 px, une seule ombre), adaptés à l’orange `#FB7E12` (texte orange lisible : `#B54D00`; boutons orange avec texte charbon).
- Le catalogue avec grille tarifaire et ruban d’annonces est supprimé. `/produits` présente six familles (formats, sans prix) ; `/catalogue` redirige vers `/produits` et `/marque` vers `/maison`.
- Les mentions répétées (« à confirmer », crédits Coqivoire) n’apparaissent plus qu’une fois, là où elles servent.
- Consentement : `src/lib/consent.ts` + `CookieConsent.tsx`. Seule la carte OpenStreetMap de `/contact` dépend du consentement ; aucun outil d’audience. Pages `/mentions-legales` et `/confidentialite` (loi ivoirienne n° 2013-450, ARTCI).
- Animations : `ScrollMotion.tsx` lit des attributs `data-reveal`, `data-stagger`, `data-unveil`, `data-parallax`, `data-draw`, `data-grow`, `data-hscroll` et la classe `.split`. Tout est coupé avec `prefers-reduced-motion`.
- Styles : `src/site.css` (remplace `modern.css`).
