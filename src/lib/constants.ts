// lib/constants.ts
import { LucideIcon } from 'lucide-react';

// Contact Info
export const CONTACT_INFO = {
  phone: '+225 05 74 09 99 99',
  whatsapp: '2250574099999',
  email: 'volailledor@gmail.com',
  address: 'Abidjan, Côte d\'Ivoire',
  hours: {
    weekdays: 'Lundi - Vendredi : 8h - 17h',
  },
  location: {
    lat: 5.359952,
    lng: -4.008256,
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
    category: 'Poulets',
    icon: 'Beef',
    description: 'Poulets élevés en plein air, savoureux et de haute qualité.',
    items: [
      { id: 'poulets', name: 'Poulets', description: 'Poulets frais de qualité supérieure', icon: 'Beef', available: true },
      { id: 'coquelets', name: 'Coquelets', description: 'Coquelets tendres et juteux', icon: 'Beef', available: false },
      { id: 'poulet-africain', name: 'Poulet Africain', description: 'Poulets locaux élevés traditionnellement', icon: 'Beef', available: true },
      { id: 'pondeuses', name: 'Pondeuses', description: 'Poules pondeuses pour œufs frais', icon: 'Egg', available: true },
      { id: 'oeufs', name: 'Œufs', description: 'Œufs frais de ferme', icon: 'Egg', available: true },
    ],
  },
  {
    category: 'Pintades',
    icon: 'Package',
    description: 'Pintades rustiques, idéales pour des plats traditionnels.',
    items: [
      { id: 'pintades', name: 'Pintades', description: 'Pintades savoureuses pour vos plats', icon: 'Package', available: true },
      { id: 'cailles', name: 'Cailles', description: 'Cailles délicates pour repas raffinés', icon: 'Package', available: true },
    ],
  },
  {
    category: 'Dindes',
    icon: 'Scissors',
    description: 'Dindes tendres, parfaites pour les grandes occasions.',
    items: [
      { id: 'dindes', name: 'Dindes', description: 'Dindes pour fêtes et grandes occasions', icon: 'Scissors', available: false },
      { id: 'blanc-dinde', name: 'Blanc de dinde', description: 'Filets de dinde frais', icon: 'Scissors', available: true },
    ],
  },
  {
    category: 'Autres volailles',
    icon: 'Egg',
    description: 'Une sélection variée d\'autres volailles de saison.',
    items: [
      { id: 'ailes', name: 'Ailes', description: 'Ailes de dinde savoureuses', icon: 'Scissors', available: true },
      { id: 'cuisses', name: 'Cuisses', description: 'Cuisses de dinde juteuses', icon: 'Scissors', available: true },
      { id: 'carcasses', name: 'Carcasses', description: 'Carcasses pour bouillons', icon: 'Scissors', available: true },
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