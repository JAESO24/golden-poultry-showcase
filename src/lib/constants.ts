// lib/constants.ts
import { LucideIcon } from 'lucide-react';

// === CONTACT INFO ===
export const CONTACT_INFO = {
  phone: '+225 05 74 09 99 99',
  whatsapp: '2250574099999',
  email: 'volailledor@gmail.com',
  address: 'Abidjan, Côte d\'Ivoire',
  hours: { weekdays: 'Lundi - Vendredi : 8h - 17h' },
  location: { lat: 5.359952, lng: -4.008256 },
};

// === INTERFACES ===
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

// === ICON MAP — toutes les icônes nécessaires ===
export const iconMap = {
  Beef: 'Beef',
  Package: 'Package',
  Scissors: 'Scissors',
  Egg: 'Egg',
  Truck: 'Truck',
  Book: 'Book',
  UserCheck: 'UserCheck',
  ShoppingCart: 'ShoppingCart',
  ClipboardList: 'ClipboardList',
  Building2: 'Building2',
  Baby: 'Baby',
  Lightbulb: 'Lightbulb',
  PackageCheck: 'PackageCheck',
} as const;

// === TES PRODUITS — 100 % intacts (c’est ça qui manquait !) ===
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

// === SERVICES — 6 services avec icônes parfaites ===
export const SERVICES = [
  {
    id: 'livraison',
    name: 'Livraison rapide',
    description: 'Livraison de vos produits en 24 à 48 heures dans tout Abidjan et environs.',
    icon: 'Truck' as const,
  },
  {
    id: 'encadrement',
    name: 'Encadrement des produits avicoles',
    description: 'Suivi technique complet de l’élevage jusqu’à la commercialisation de vos volailles.',
    icon: 'ClipboardList' as const,
  },
  {
    id: 'conception',
    name: 'Conception de plan de ferme',
    description: 'Étude et réalisation de plans personnalisés pour vos bâtiments avicoles modernes et rentables.',
    icon: 'Building2' as const,
  },
  {
    id: 'poussins',
    name: 'Fournitures de poussins',
    description: 'Livraison régulière de poussins d’un jour, pintadeaux et dindonneaux de souches performantes.',
    icon: 'Baby' as const,
  },
  {
    id: 'conseils',
    name: 'Conseils en Aviculture',
    description: 'Accompagnement expert : alimentation, biosécurité, vaccination et gestion d’élevage.',
    icon: 'Lightbulb' as const,
  },
  {
    id: 'commandes',
    name: 'Commandes en gros/détail',
    description: 'Flexibilité totale pour petites et grandes quantités, avec tarifs adaptés.',
    icon: 'PackageCheck' as const,
  },
];

// === STATS ===
export const STATS = [
  { label: 'Années d’expérience', value: '5+' },
  { label: 'Clients satisfaits', value: '500+' },
  { label: 'Volailles élevées / mois', value: '2000+' },
];