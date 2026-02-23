// lib/constants.ts
import { LucideIcon } from 'lucide-react';

// 1. IMPORT DES ASSETS (ICÔNES SERVICES)
import iconGrange from '../assets/Services/grange.png';
import iconPoussin from '../assets/Services/poussin.png';
import iconOperateur from '../assets/Services/operateur.png';
import iconClasse from '../assets/Services/salle-de-classe.png';

// === CONTACT INFO ===
export const CONTACT_INFO = {
  phone: '+225 05 74 09 99 99',
  whatsapp: '2250574099999',
  email: 'volailledor@gmail.com',
  address: 'Abidjan, Côte d\'Ivoire',
  hours: { weekdays: 'Lundi - Dimanche : 8h - 17h' },
  location: { lat: 5.359952, lng: -4.008256 },
};

// === INTERFACES ===
export interface Service {
  id: string;
  name: string;
  description: string;
  image: any; // Accepte l'import d'image
}

export interface Product {
  id: string;
  name: string;
  description: string;
  icon: string;
  available: boolean;
}

export interface ProductCategory {
  category: string;
  icon: string;
  description: string;
  items: Product[];
}

// === SERVICES (Utilisation des imports d'images) ===
export const SERVICES: Service[] = [
  {
    id: 'encadrement',
    name: 'Encadrement technique',
    description: 'Suivi complet de l’élevage, de la conception à la réalisation de vos projets.',
    image: iconClasse,
  },
  {
    id: 'conception',
    name: 'Conception de plan de ferme',
    description: 'Étude et réalisation de plans personnalisés pour des bâtiments modernes.',
    image: iconGrange,
  },
  {
    id: 'poussins',
    name: 'Fournitures de poussins',
    description: 'Livraison de poussins d’un jour, pintadeaux et dindonneaux de qualité.',
    image: iconPoussin,
  },
  {
    id: 'conseils',
    name: 'Conseils en Aviculture',
    description: 'Accompagnement expert sur l’alimentation, la biosécurité et la vaccination.',
    image: iconOperateur,
  },
];

// === PRODUITS ===
export const PRODUCTS: ProductCategory[] = [
  {
    category: 'Poulets',
    icon: 'Beef',
    description: 'Poulets élevés en plein air, savoureux et de haute qualité.',
    items: [
      { id: 'poulets', name: 'Poulets', description: 'Poulets frais de qualité supérieure', icon: 'Beef', available: true },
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
];

// === STATS ===
export const STATS = [
  { label: 'Années d’expérience', value: '5+' },
  { label: 'Clients satisfaits', value: '500+' },
  { label: 'Volailles élevées / mois', value: '2000+' },
];