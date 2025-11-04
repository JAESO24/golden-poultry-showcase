// lib/constants.ts
import { LucideIcon } from 'lucide-react';

// Contact Info
export const CONTACT_INFO = {
  phone: '+225 07 77 02 05 99',
  whatsapp: '2250777020599',
  email: 'kouassijunior614@gmail.com',
  address: 'Abidjan, Côte d\'Ivoire',
  hours: {
    weekdays: 'Lundi - Vendredi : 8h - 18h',
    saturday: 'Samedi : 8h - 14h',
    sunday: 'Dimanche : Fermé',
  },
  location: {
    lat: 5.36,
    lng: -4.0083,
  },
};

// Product Interfaces
export interface Product {
  id: string;
  name: string;
  description: string;
  icon: keyof typeof iconMap;
  available: boolean;
}

export interface ProductCategory {
  category: string;
  icon: keyof typeof iconMap;
  description: string;
  items: Product[];
}

// Icon Map
export const iconMap = {
  Beef: 'Beef',
  Package: 'Package',
  Scissors: 'Scissors',
  Egg: 'Egg',
  Truck: 'Truck',
  Book: 'Book',
  UserCheck: 'UserCheck',
  ShoppingCart: 'ShoppingCart',
};

// Products
export const PRODUCTS: ProductCategory[] = [
  {
    category: 'Volailles',
    icon: 'Beef',
    description: 'Poulets, pintades et œufs frais de qualité supérieure',
    items: [
      { id: 'poulets', name: 'Poulets', description: 'Poulets frais de qualité supérieure', icon: 'Beef', available: true },
      { id: 'pintades', name: 'Pintades', description: 'Pintades savoureuses pour vos plats', icon: 'Beef', available: true },
      { id: 'coquelets', name: 'Coquelets', description: 'Coquelets tendres et juteux', icon: 'Beef', available: false },
      { id: 'cailles', name: 'Cailles', description: 'Cailles délicates pour repas raffinés', icon: 'Beef', available: true },
      { id: 'poulet-africain', name: 'Poulet Africain', description: 'Poulets locaux élevés traditionnellement', icon: 'Beef', available: true },
      { id: 'dindes', name: 'Dindes', description: 'Dindes pour fêtes et grandes occasions', icon: 'Beef', available: false },
      { id: 'pondeuses', name: 'Pondeuses', description: 'Poules pondeuses pour œufs frais', icon: 'Egg', available: true },
      { id: 'oeufs', name: 'Œufs', description: 'Œufs frais de ferme', icon: 'Egg', available: true },
    ],
  },
  {
    category: 'Aliments',
    icon: 'Package',
    description: 'Aliments équilibrés et compléments pour volailles et bétail',
    items: [
      { id: 'aliment-demarrage', name: 'Aliment Démarrage', description: 'Pour poussins en phase initiale', icon: 'Package', available: true },
      { id: 'aliment-croissance', name: 'Aliment Croissance', description: 'Pour une croissance optimale', icon: 'Package', available: true },
      { id: 'aliment-finition', name: 'Aliment Finition', description: 'Pour une finition de qualité', icon: 'Package', available: true },
      { id: 'aliment-mouton', name: 'Aliment Mouton', description: 'Aliment adapté aux moutons', icon: 'Package', available: false },
      { id: 'aliment-poulet-africain', name: 'Aliment Poulet Africain', description: 'Pour poulets locaux', icon: 'Package', available: true },
      { id: 'premix', name: 'Premix', description: 'Mélange de nutriments essentiels', icon: 'Package', available: true },
      { id: 'concentre', name: 'Concentré', description: 'Concentré pour alimentation animale', icon: 'Package', available: true },
      { id: 'mais', name: 'Maïs', description: 'Maïs de qualité pour alimentation', icon: 'Package', available: true },
      { id: 'ble', name: 'Blé', description: 'Blé pour complément alimentaire', icon: 'Package', available: true },
      { id: 'soja', name: 'Soja', description: 'Soja riche en protéines', icon: 'Package', available: true },
      { id: 'sel', name: 'Sel', description: 'Sel pour alimentation animale', icon: 'Package', available: true },
      { id: 'huile-rouge', name: 'Huile Rouge', description: 'Huile pour enrichir les plats', icon: 'Package', available: false },
      { id: 'coquillages', name: 'Coquillages', description: 'Coquillages pour calcium', icon: 'Package', available: true },
    ],
  },
  {
    category: 'Découpes',
    icon: 'Scissors',
    description: 'Morceaux de poulet découpés selon vos besoins',
    items: [
      { id: 'ailes', name: 'Ailes', description: 'Ailes de poulet savoureuses', icon: 'Scissors', available: true },
      { id: 'cuisses', name: 'Cuisses', description: 'Cuisses juteuses et tendres', icon: 'Scissors', available: true },
      { id: 'carcasses', name: 'Carcasses', description: 'Carcasses pour bouillons', icon: 'Scissors', available: true },
      { id: 'blanc-poulet', name: 'Blanc de poulet', description: 'Filets de poulet frais', icon: 'Scissors', available: true },
      { id: 'cou-poulet', name: 'Cou de Poulet', description: 'Cou pour plats traditionnels', icon: 'Scissors', available: false },
      { id: 'patte-poulet', name: 'Patte de Poulet', description: 'Pattes pour recettes spéciales', icon: 'Scissors', available: true },
    ],
  },
  {
    category: 'Poussins du jour',
    icon: 'Egg',
    description: 'Poussins de qualité pour démarrer votre élevage',
    items: [
      { id: 'poussins-chair', name: 'Poussins chair', description: 'Poussins pour élevage de chair', icon: 'Egg', available: true },
      { id: 'pintadeaux', name: 'Pintadeaux', description: 'Jeunes pintades pour élevage', icon: 'Egg', available: false },
      { id: 'dindonneaux', name: 'Dindonneaux', description: 'Jeunes dindes pour élevage', icon: 'Egg', available: true },
      { id: 'poussins-pontes', name: 'Poussins pontes', description: 'Poussins pour production d’œufs', icon: 'Egg', available: true },
    ],
  },
];

// Services
export const SERVICES = [
  {
    id: 'livraison',
    name: 'Livraison rapide',
    description: 'Livraison de vos produits en 24 à 48 heures.',
    icon: 'Truck',
  },
  {
    id: 'conseils',
    name: 'Conseils techniques',
    description: 'Accompagnement par nos experts pour vos projets.',
    icon: 'Book',
  },
  {
    id: 'suivi',
    name: 'Suivi personnalisé',
    description: 'Support dédié pour vos besoins spécifiques.',
    icon: 'UserCheck',
  },
  {
    id: 'commandes',
    name: 'Commandes en gros/détail',
    description: 'Flexibilité pour petites et grandes quantités.',
    icon: 'ShoppingCart',
  },
];

// Stats
export const STATS = [
  { label: 'Années d\'expérience', value: '10+' },
  { label: 'Clients satisfaits', value: '500+' },
  { label: 'Produits disponibles', value: '20+' },
];