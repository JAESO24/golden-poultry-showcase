'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';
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
      { name: 'Coquelets', price: 'À partir de 5 000 F' },
      { name: 'Œufs', price: '2 500 F' },
      { name: 'Poulet Tassaba', weight: '2,5 kg+', price: '6 000 F' },
      { name: 'Poulet Apoutchou', weight: '1,3–1,5 kg', price: '3 500 F' },
      { name: 'Poulet Standard', weight: '1–1,1 kg', price: '2 300 F' },
      { name: 'Poulet Pro Max', weight: '1,2–1,3 kg', price: '2 700 F' },
    ],
  },
  {
    category: 'Pintades',
    items: [
      { name: 'Pintades Africaines', price: '7 000 F' },
      { name: 'Pintades de chair', price: '6 000 F' },
    ],
  },
  {
    category: 'Dindes',
    items: [
      { name: 'Dindes', price: 'Dès 25 000 F' },
      { name: 'Dindons Africains', price: 'Dès 35 000 F' },
    ],
  },
  {
    category: 'Autres Produits',
    items: [
      { name: 'Pattes de poulets', price: '1 000 F / kg' },
      { name: 'Ailes de poulets', price: '2 500 F / kg' },
      { name: 'Cuisses de poulets', price: '2 800 F / kg' },
      { name: 'Blancs de poulets', price: '4 500 F / kg' },
    ],
  },
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState<any>(null);

  return (
    <section id="products" className="py-20 bg-background">
      <div className="container mx-auto px-4">

        {/* ---- TITRE ---- */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-orange-600">
            Nos Produits
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            Cliquez sur une catégorie pour voir les détails
          </p>
        </div>

        {/* ---- GRID CATÉGORIES ---- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS_DATA.map((cat) => (
            <motion.div
              key={cat.category}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <Card
                onClick={() => setActiveCategory(cat)}
                className="cursor-pointer overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition"
              >
                <div className="relative h-44">
                  <img
                    src={COVER_IMAGES[cat.category]}
                    alt={cat.category}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/60" />
                  <h3 className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-white">
                    {cat.category}
                  </h3>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* ---- POPUP MODAL ---- */}
        <AnimatePresence>
          {activeCategory && (
            <motion.div
              className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-white max-w-3xl w-full rounded-2xl overflow-hidden shadow-2xl"
              >
                {/* HEADER */}
                <div className="relative h-52">
                  <img
                    src={COVER_IMAGES[activeCategory.category]}
                    className="w-full h-full object-cover"
                    alt=""
                  />
                  <div className="absolute inset-0 bg-black/60" />
                  <Button
                    size="icon"
                    variant="ghost"
                    className="absolute top-4 right-4 text-white"
                    onClick={() => setActiveCategory(null)}
                  >
                    <X />
                  </Button>
                  <h3 className="absolute bottom-4 left-6 text-3xl font-bold text-white">
                    {activeCategory.category}
                  </h3>
                </div>

                {/* CONTENT */}
                <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
                  {activeCategory.items.map((item: any, i: number) => (
                    <div
                      key={i}
                      className="flex justify-between items-center border-b pb-3"
                    >
                      <div>
                        <p className="font-semibold text-orange-700">
                          {item.name}
                        </p>
                        {item.weight && (
                          <p className="text-sm text-muted-foreground">
                            {item.weight}
                          </p>
                        )}
                        <p className="font-bold text-red-600">
                          {item.price}
                        </p>
                      </div>

                      <Badge className="bg-green-600 text-white">
                        Disponible
                      </Badge>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
