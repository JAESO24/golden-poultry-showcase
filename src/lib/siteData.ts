import logo from "@/assets/logo.png";
import heroPhoto from "@/assets/hero-bg.jpg";
import brandPhoto from "@/assets/about-image.jpg";
import founderPhoto from "@/assets/founder-speaking.jpg";
import pouletPhoto from "@/assets/products/poulet.jpg";
import pintadePhoto from "@/assets/products/pintade.jpg";
import dindePhoto from "@/assets/products/dinde.webp";
import pintadeFlock from "@/assets/Image-pintade.jpg";
import thighPhoto from "@/assets/products/Cuisses.jpg";
import eggPhoto from "@/assets/products/Oeufs.jpg";
import buffaloPhoto from "@/assets/coqivoire-recipes/ailes-buffalo.webp";
import couscousPhoto from "@/assets/coqivoire-recipes/couscous-poulet-merguez.webp";
import dijonnaisePhoto from "@/assets/coqivoire-recipes/cuisses-dijonnaise.webp";
import coqAuVinPhoto from "@/assets/coqivoire-recipes/coq-au-vin.webp";
import embassyOne from "@/assets/galerie/1.jpg";
import embassyTwo from "@/assets/galerie/10.jpg";
import embassyThree from "@/assets/galerie/14.jpg";
import saraOne from "@/assets/galerie/SARA1.jpg";
import saraThree from "@/assets/galerie/SARA3.jpg";
import saraFour from "@/assets/galerie/SARA4.jpg";
import saraFive from "@/assets/galerie/SARA5.jpg";
import partnerHalal from "@/assets/partners/Halal.png";
import partnerCnps from "@/assets/partners/CNPS.png";
import partnerMtn from "@/assets/partners/MTN.png";
import partnerEmbassy from "@/assets/partners/Ambassade des EU.jpg";
import partnerTexas from "@/assets/partners/Texas-Grillz.png";
import partnerMoov from "@/assets/partners/Moov-Africa.png";

export const media = { logo, heroPhoto, brandPhoto, founderPhoto };

export const navLinks = [
  { label: "Produits", to: "/produits" },
  { label: "La maison", to: "/maison" },
  { label: "Services", to: "/services" },
  { label: "Galerie", to: "/galerie" },
  { label: "Recettes", to: "/recettes" },
];

export const contact = {
  phones: [
    { display: "+225 05 74 09 99 99", digits: "2250574099999" },
    { display: "+225 07 77 02 05 99", digits: "2250777020599" },
  ],
  email: "infovolaillesdor@gmail.com",
  facebookEmail: "volailledor@gmail.com",
  street: "2089, avenue de M’Batto Bouaké",
  city: "Bingerville, Abidjan — Côte d’Ivoire",
  mapUrl: "https://www.openstreetmap.org/?mlat=5.37952&mlon=-3.89779#map=16/5.37952/-3.89779",
  mapEmbed: "https://www.openstreetmap.org/export/embed.html?bbox=-3.9078%2C5.3705%2C-3.8878%2C5.3885&layer=mapnik&marker=5.37952%2C-3.89779",
};

export const mailto = (subject: string, body = "") =>
  `mailto:${contact.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

export const founder = {
  name: "Armel Omar Mah Zalet",
  role: "Directeur général",
  facebook: "https://web.facebook.com/armelomar.mahzalet",
};

// La sélection remplace l'ancien catalogue : des familles, des formats, pas de grille tarifaire.
export const selection = [
  {
    id: "poulets",
    name: "Poulets",
    line: "Du petit poulet du quotidien au grand Tassaba des jours de fête.",
    formats: ["Standard · 1 à 1,1 kg", "Pro Max · 1,2 à 1,3 kg", "Apoutchou · 1,3 à 1,5 kg", "Tassaba · 2,5 kg et plus"],
    image: pouletPhoto,
    alt: "Poulet entier prêt à cuisiner",
  },
  {
    id: "pintades",
    name: "Pintades",
    line: "Une chair plus ferme et plus parfumée, élevée à la ferme.",
    formats: ["Pintade de chair entière"],
    image: pintadePhoto,
    alt: "Pintade entière avec poivre et laurier",
  },
  {
    id: "dindes",
    name: "Dindes",
    line: "Pour les grandes tablées et les fêtes de fin d’année.",
    formats: ["Dinde de chair", "Dindon africain"],
    image: dindePhoto,
    alt: "Dinde dans un plat avec légumes et romarin",
  },
  {
    id: "decoupes",
    name: "Découpes",
    line: "Les morceaux que l’on cuisine le plus, vendus au kilo.",
    formats: ["Cuisses", "Ailes", "Blanc", "Pattes", "Cou", "Gésiers"],
    image: thighPhoto,
    alt: "Barquette de cuisses de poulet",
  },
  {
    id: "oeufs",
    name: "Œufs",
    line: "Des œufs de ferme, pour le petit-déjeuner comme pour la pâtisserie.",
    formats: ["Œufs de consommation"],
    image: eggPhoto,
    alt: "Œufs frais",
  },
  {
    id: "elevage",
    name: "Pour l’élevage",
    line: "Des sujets pour démarrer ou renouveler une bande.",
    formats: ["Poussins d’un jour", "Pintadeaux", "Dindonneaux", "Poulets hybrides", "Pondeuses"],
    image: pintadeFlock,
    alt: "Pintades dans un élevage",
  },
];

export const recipes = [
  { title: "Ailes de poulet Buffalo", time: "1 h", servings: "6 à 8 pers.", image: buffaloPhoto, href: "https://www.coqivoire.ci/recettes/show/24", alt: "Ailes de poulet Buffalo", uses: "Ailes" },
  { title: "Couscous poulet & merguez", time: "1 h 05", servings: "6 pers.", image: couscousPhoto, href: "https://www.coqivoire.ci/recettes/show/19", alt: "Couscous au poulet et aux merguez", uses: "Cuisses" },
  { title: "Cuisses à la dijonnaise", time: "2 h 30", servings: "4 pers.", image: dijonnaisePhoto, href: "https://www.coqivoire.ci/recettes/show/25", alt: "Cuisses de poulet grillées à la dijonnaise", uses: "Cuisses" },
  { title: "Coq au vin", time: "2 h 30", servings: "6 pers.", image: coqAuVinPhoto, href: "https://www.coqivoire.ci/recettes/show/11", alt: "Coq au vin", uses: "Poulet entier" },
];

export const services = [
  { title: "Encadrement technique", description: "On suit votre élevage de la conception jusqu’aux premières bandes." },
  { title: "Plans de ferme", description: "Étude et plans sur mesure pour un bâtiment avicole moderne." },
  { title: "Fourniture de sujets", description: "Poussins d’un jour, pintadeaux et dindonneaux, selon les arrivages." },
  { title: "Conseil en aviculture", description: "Alimentation, biosécurité, vaccination : les bases qui évitent les pertes." },
];

export const events = [
  {
    id: "sara-2025",
    title: "SARA 2025",
    subtitle: "Salon de l’agriculture et des ressources animales",
    location: "Parc des Expositions, Abidjan",
    date: "23 mai – 1er juin 2025",
    description: "Dix jours sur le stand, beaucoup de rencontres, et le Prix spécial de la promotion de l’élevage moderne de dinde à la clé.",
    photos: [
      { src: saraOne, caption: "Remise du prix au SARA 2025" },
      { src: saraThree, caption: "Présentation de la distinction" },
      { src: saraFour, caption: "L’équipe et ses distinctions" },
      { src: saraFive, caption: "Photo d’équipe sur le stand" },
    ],
  },
  {
    id: "ambassade",
    title: "Thanksgiving à l’Ambassade",
    subtitle: "Ambassade des États-Unis en Côte d’Ivoire",
    location: "Abidjan",
    date: "15 novembre 2025",
    description: "Le directeur général et l’équipe ont été reçus par l’Ambassadrice des États-Unis, S.E. Jessica Davis Ba, pour Thanksgiving.",
    photos: [
      { src: embassyOne, caption: "Photo de groupe à l’ambassade" },
      { src: embassyTwo, caption: "Poignée de main pendant la rencontre" },
      { src: embassyThree, caption: "Dans les jardins de l’ambassade" },
    ],
  },
];

export const partners = [
  { name: "Certification Halal", image: partnerHalal },
  { name: "CNPS", image: partnerCnps },
  { name: "MTN Côte d’Ivoire", image: partnerMtn },
  { name: "Ambassade des États-Unis", image: partnerEmbassy },
  { name: "Texas Grillz", image: partnerTexas },
  { name: "Moov Africa", image: partnerMoov },
];

export const socialLinks = {
  facebook: "https://www.facebook.com/volaillesdor",
  instagram: "https://www.instagram.com/volailles_dor/",
};

export const documents = [
  { title: "Présentation de l’entreprise", href: "/documents/presentation-vo.pdf" },
  { title: "Organigramme", href: "/documents/organigramme-volailles-d-or.pdf" },
  { title: "Note d’information", href: "/documents/note-information.pdf" },
];
