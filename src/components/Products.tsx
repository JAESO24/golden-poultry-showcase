'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// ---- IMAGES ----
import pouletsCover from '../assets/products/Poulets.jpg';
import pintadesCover from '../assets/products/Pintades.png';
import dindesCover from '../assets/products/dindes.jpg';
import autresCover from '../assets/products/autres-volailles.jpg';

const COVER_IMAGES: Record<string, string> = {
  Poulets: pouletsCover,
  Pintades: pintadesCover,
  Dindes: dindesCover,
  'Autres Produits': autresCover,
};

// ---- DATA ----
const PRODUCTS_DATA = [
  {
    category: 'Poulets',
    items: [
      { name: 'Coquelets', price: 'À partir de 5000 F' },
      { name: 'Œufs', price: '2500 F' },
      { name: 'Poulet Tassaba', weight: '2,5 kg+', price: '6000 F' },
      { name: 'Poulet Apoutchou', weight: '1,3–1,5 kg', price: '3500 F' },
      { name: 'Poulet Standard', weight: '1–1,1 kg', price: '2300 F' },
      { name: 'Poulet Pro Max', weight: '1,2–1,3 kg', price: '2700 F' },
    ],
  },
  {
    category: 'Pintades',
    items: [
      { name: 'Pintades Africaines', price: '7000 F' },
      { name: 'Pintades de chair', price: '6000 F' },
    ],
  },
  {
    category: 'Dindes',
    items: [
      { name: 'Dindes', price: 'Dès 25000 F' },
      { name: 'Dindons Africains', price: 'Dès 35000 F' },
    ],
  },
  {
    category: 'Autres Produits',
    items: [
      { name: 'Pattes de poulets', price: '1000 F/kg' },
      { name: 'Ailes de poulets', price: '2500 F/kg' },
      { name: 'Cuisses de poulets', price: '2800 F/kg' },
      { name: 'Blancs de poulets', price: '4500 F/kg' },
    ],
  },
];

// ---- ANIMATIONS ----
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Products() {
  const [openCategory, setOpenCategory] = useState<string | null>(null);

  return (
    <section id="products" className="py-20 bg-background">
      <div className="container mx-auto px-4">

        {/* ---- TITRE ---- */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-orange-600">
            Nos Produits 100% Locaux
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            Qualité premium • Élevage local • Livraison rapide
          </p>
        </motion.div>

        {/* ---- GRID (4 CHAMPS ALIGNÉS) ---- */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {PRODUCTS_DATA.map((cat) => {
            const isOpen = openCategory === cat.category;

            return (
              <motion.div key={cat.category} variants={cardVariants}>
                <Card className="overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition">

                  {/* COVER */}
                  <div className="relative h-44">
                    <img
                      src={COVER_IMAGES[cat.category]}
                      alt={cat.category}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/60" />
                    <h3 className="absolute bottom-4 left-4 text-xl font-bold text-white">
                      {cat.category}
                    </h3>
                  </div>

                  {/* ACTION */}
                  <div className="p-5">
                    <Button
                      variant="outline"
                      className="w-full flex justify-between"
                      onClick={() =>
                        setOpenCategory(isOpen ? null : cat.category)
                      }
                    >
                      Voir les produits
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''
                          }`}
                      />
                    </Button>

                    {/* ---- LISTE DÉROULANTE ---- */}
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: 'easeInOut' }}
                          className="overflow-hidden mt-4 space-y-3"
                        >
                          {cat.items.map((item, idx) => (
                            <div
                              key={idx}
                              className="flex justify-between items-start border-b pb-2 last:border-none"
                            >
                              <div>
                                <p className="font-semibold text-orange-700">
                                  {item.name}
                                </p>
                                {item.weight && (
                                  <span className="text-xs text-muted-foreground">
                                    {item.weight}
                                  </span>
                                )}
                                <p className="font-bold text-red-600">
                                  {item.price}
                                </p>
                              </div>

                              <Badge className="bg-green-600 text-white text-xs">
                                En stock
                              </Badge>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
