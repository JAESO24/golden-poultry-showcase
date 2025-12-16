'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// ================= IMAGES PAR CATÉGORIE =================
import pouletImg from '../assets/products/poulet.jpg';
import pintadeImg from '../assets/products/pintade.jpg';
import dindeImg from '../assets/products/dinde.webp';

// ================= COVERS =================
import pouletsCover from '../assets/products/Poulets.jpg';
import pintadesCover from '../assets/products/Pintades.png';
import dindesCover from '../assets/products/dindes.jpg';
import autresCover from '../assets/products/autres-volailles.jpg';

// ================= AUTRES PRODUITS =================
import blancsPouletImg from '../assets/products/Blanc-poulet.png';
import cuissesImg from '../assets/products/Cuisses.jpg';
import ailesImg from '../assets/products/Ailes.jpg';
import pattesImg from '../assets/products/Pattes.jpg';
import oeufsImg from '../assets/products/Oeufs.jpg';
import gesiersImg from '../assets/products/Gésiers.jpg';

// ================= CONFIG =================
const COVER_IMAGES: Record<string, string> = {
  Poulets: pouletsCover,
  Pintades: pintadesCover,
  Dindes: dindesCover,
  'Autres Produits': autresCover,
};

const IMAGE_SIZE: Record<string, string> = {
  sm: 'h-32',
  md: 'h-40',
  lg: 'h-48',
};

// ================= DATA =================
const PRODUCTS_DATA = [
  {
    category: 'Poulets',
    image: pouletImg,
    items: [
      { name: 'Poulet Standard', weight: '1–1,1 kg', price: '2 300 F', size: 'sm' },
      { name: 'Poulet Pro Max', weight: '1,2–1,3 kg', price: '2 700 F', size: 'md' },
      { name: 'Poulet Apoutchou', weight: '1,3–1,5 kg', price: '3 500 F', size: 'md' },
      { name: 'Poulet Tassaba', weight: '2,5 kg+', price: '6 000 F', size: 'lg' },
      { name: 'Coquelets', price: 'À partir de 3 000 F', size: 'sm' },
      { name: 'Pondeuses', price: 'À partir de 5 000 F', size: 'sm' },
    ],
  },
  {
    category: 'Pintades',
    image: pintadeImg,
    items: [
      { name: 'Pintades Africaines', price: 'À partir de 8 000 F', size: 'md' },
      { name: 'Pintades de chair', price: 'À partir de 7 000 F', size: 'md' },
    ],
  },
  {
    category: 'Dindes',
    image: dindeImg,
    items: [
      { name: 'Dindes', price: 'À partir de 35 000 F', size: 'lg' },
      { name: 'Dindons Africains', price: 'À partir de 35 000 F', size: 'lg' },
    ],
  },
  {
    category: 'Autres Produits',
    items: [
      { name: 'Blancs de poulets', price: '4 500 F / kg', image: blancsPouletImg, size: 'sm' },
      { name: 'Cuisses de poulets', price: '2 800 F / kg', image: cuissesImg, size: 'sm' },
      { name: 'Ailes de poulets', price: '2 500 F / kg', image: ailesImg, size: 'sm' },
      { name: 'Pattes de poulets', price: '1 000 F / kg', image: pattesImg, size: 'sm' },
      { name: 'Œufs', price: '2 500 F', image: oeufsImg, size: 'sm' },
      { name: 'Gésiers', price: '3 500 F', image: gesiersImg, size: 'sm' },
    ],
  },
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState<any>(null);

  return (
    <section id="products" className="py-20 bg-background">
      <div className="container mx-auto px-4">

        {/* ===== TITRE ===== */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-orange-600">
            Nos Produits
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            Cliquez sur une catégorie pour voir les détails
          </p>
        </div>

        {/* ===== CATÉGORIES ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS_DATA.map((cat) => (
            <motion.div key={cat.category} whileHover={{ scale: 1.04 }}>
              <Card
                onClick={() => setActiveCategory(cat)}
                className="cursor-pointer overflow-hidden rounded-2xl shadow-lg"
              >
                <div className="relative h-44">
                  <img
                    src={COVER_IMAGES[cat.category]}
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

        {/* ===== MODAL ===== */}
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
                className="bg-white max-w-4xl w-full rounded-2xl overflow-hidden shadow-2xl"
              >
                {/* HEADER */}
                <div className="relative h-52">
                  <img
                    src={COVER_IMAGES[activeCategory.category]}
                    className="w-full h-full object-cover"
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
                <div className="p-6 max-h-[65vh] overflow-y-auto">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {activeCategory.items.map((item: any, i: number) => (
                      <motion.div key={i} whileHover={{ y: -6 }}>
                        <Card className="rounded-2xl overflow-hidden shadow-md">

                          {/* IMAGE */}
                          <div
                            className={`relative ${
                              activeCategory.category === 'Autres Produits'
                                ? IMAGE_SIZE['md'] // <- images plus grandes
                                : IMAGE_SIZE[item.size]
                            } flex justify-center bg-white`}
                          >
                            <img
                              src={item.image || activeCategory.image}
                              alt={item.name}
                              className="object-contain h-full p-4"
                            />
                            <Badge className="absolute top-3 right-3 bg-green-600 text-white">
                              Disponible
                            </Badge>
                          </div>

                          {/* INFOS */}
                          <div className="p-4 space-y-1">
                            <h4 className="font-bold text-orange-700 text-lg">
                              {item.name}
                            </h4>

                            {item.weight && (
                              <p className="text-sm text-muted-foreground">
                                Poids : {item.weight}
                              </p>
                            )}

                            <p className="text-xl font-extrabold text-red-600">
                              {item.price}
                            </p>
                          </div>

                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
