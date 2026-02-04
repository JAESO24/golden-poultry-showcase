'use client';

import { useState, useRef, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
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

// ================= ANNONCES =================
import pubPattes from '../assets/products/pattes-de-poulet-1000.png';
import pubGesiers from '../assets/products/gesiers-3000.png';
import pubAiles from '../assets/products/ailes-2500.png';
import pubCuisses from '../assets/products/cuisses-2800.png';
import pubBlancs from '../assets/products/blancs-4500.png';
import adPouletChair from '../assets/products/poulet-de-chair-2500.png';
import adDindeChair from '../assets/products/dinde-de-chair-35000.png';
import adPouletHybride from '../assets/products/poulet-hybride-5000.png';
import adDindonAfricain from '../assets/products/dindon-africain-45000.png';
import adPondeuses from '../assets/products/pondeuses-5000.png';
import adPintade from '../assets/products/pintade-7000.png';
import adCou from '../assets/products/cou-de-poulet-1000.png';
import adLapin from "../assets/products/lapin-8000.png";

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
    ],
  },
  {
    category: 'Pintades',
    image: pintadeImg,
    items: [{ name: 'Pintades de chair', price: 'À partir de 7 000 F', size: 'md' }],
  },
  {
    category: 'Dindes',
    image: dindeImg,
    items: [{ name: 'Dindes', price: 'À partir de 35 000 F', size: 'lg' }],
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

// ================= ADS (CLONÉES) =================
const ADS = [
  pubPattes,
  pubGesiers,
  pubAiles,
  pubCuisses,
  pubBlancs,
  adPouletChair,
  adDindeChair,
  adPouletHybride,
  adDindonAfricain,
  adPondeuses,
  adPintade,
  adCou,
  adLapin,
];

const INFINITE_ADS = [...ADS, ...ADS];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState<any>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const marqueeRef = useRef<HTMLDivElement>(null);

  // ================= AUTO SCROLL INFINI =================
  useEffect(() => {
    if (paused) return;

    const el = marqueeRef.current;
    if (!el) return;

    const speed = 0.6;

    const interval = setInterval(() => {
      el.scrollLeft += speed;

      if (el.scrollLeft >= el.scrollWidth / 2) {
        el.scrollLeft = 0;
      }
    }, 16);

    return () => clearInterval(interval);
  }, [paused]);

  const manualScroll = (dir: number) => {
    if (!marqueeRef.current) return;
    setPaused(true);
    marqueeRef.current.scrollBy({ left: dir, behavior: 'smooth' });
    setTimeout(() => setPaused(false), 4000);
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">

        {/* ===== CATÉGORIES ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {PRODUCTS_DATA.map((cat) => (
            <motion.div key={cat.category} whileHover={{ scale: 1.05 }}>
              <Card
                onClick={() => setActiveCategory(cat)}
                className="cursor-pointer overflow-hidden rounded-2xl"
              >
                <div className="relative h-44">
                  <img src={COVER_IMAGES[cat.category]} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/60" />
                  <h3 className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-white">
                    {cat.category}
                  </h3>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* ===== CAROUSEL INFINI ===== */}
        <div className="relative">
          <Button onClick={() => manualScroll(-500)} className="absolute left-2 top-1/2 z-10">
            <ChevronLeft />
          </Button>

          <Button onClick={() => manualScroll(500)} className="absolute right-2 top-1/2 z-10">
            <ChevronRight />
          </Button>

          <div
            ref={marqueeRef}
            className="flex overflow-x-auto scrollbar-hide gap-10 px-16"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}
            onTouchEnd={() => setPaused(false)}
          >
            {INFINITE_ADS.map((img, i) => (
              <motion.img
                key={i}
                src={img}
                onClick={() => setSelectedImage(img)}
                className="w-[480px] h-[420px] object-contain cursor-pointer"
                whileHover={{ scale: 1.05 }}
              />
            ))}
          </div>
        </div>

        {/* ===== MODAL PRODUITS ===== */}
        <AnimatePresence>
          {activeCategory && (
            <motion.div className="fixed inset-0 z-50 bg-black/70 flex justify-center items-center">
              <motion.div className="bg-white max-w-4xl w-full rounded-2xl overflow-hidden">
                <Button
                  onClick={() => setActiveCategory(null)}
                  className="absolute top-4 right-4"
                  size="icon"
                >
                  <X />
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ===== APERÇU IMAGE GRAND FORMAT ===== */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
              onClick={() => setSelectedImage(null)}
            >
              <motion.img
                src={selectedImage}
                className="max-w-[95vw] max-h-[95vh] object-contain"
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
              />
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
