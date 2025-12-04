// components/Products.tsx
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';

// IMPORT IMAGES (VITE COMPATIBLE)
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
      { name: 'Coquelets', price: 'À partir de 5000 F', available: true },
      { name: 'Oeufs', price: '2500 F', available: true },
      { name: 'Poulet Tassaba', weight: '2,5 kg+', price: '6000 F' },
      { name: 'Poulet Apoutchou', weight: '1,3–1,5 kg', price: '3500 F' },
      { name: 'Poulet Standard', weight: '1–1,1 kg', price: '2300 F' },
      { name: 'Poulet Pro max', weight: '1,2–1,3 kg', price: '2700 F' },
      { name: 'Poulets Africains', price: 'Dès 5000 F' },
      { name: 'Poulet Hybride', price: 'Dès 3500 F' },
      { name: 'Pondeuses Standard', weight: '1–1,2 kg', price: '4500 F' },
      { name: 'Pondeuses XL', weight: '1,2–1,3 kg', price: '6000 F' },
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
      { name: 'Carcasses', price: '3000 F/kg' },
      { name: 'Gésiers', price: '3000 F/kg' },
      { name: 'Cou de poulets', price: '1000 F/kg' },
      { name: 'Blancs de poulets', price: '4500 F/kg' },
    ],
  },
];

// ---- ANIMATION ----
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Products() {
  return (
    <section id="products" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* --- Title --- */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-orange-600 dark:text-orange-400">
            Nos Produits (100% locale)
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground mt-4 max-w-3xl mx-auto">
            Qualité premium • Élevage local • Livraison rapide Abidjan & environs
          </p>
        </motion.div>

        {/* --- Grid --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          {PRODUCTS_DATA.map((cat) => (
            <motion.div
              key={cat.category}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
            >
              <Card className="overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-500 rounded-2xl bg-card">

                {/* Cover */}
                <div className="relative aspect-[4/3] bg-muted overflow-hidden">
                  <img
                    src={COVER_IMAGES[cat.category]}
                    alt={cat.category}
                    loading="lazy"
                    onError={(e) => { e.currentTarget.src = "/fallback.jpg"; }}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <CardTitle className="absolute bottom-4 left-4 text-2xl text-white font-bold">
                    {cat.category}
                  </CardTitle>
                </div>

                {/* Items */}
                <CardHeader className="pt-5 pb-6 space-y-4">
                  {cat.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-orange-700 dark:text-orange-400 text-base leading-tight">
                          {item.name}
                        </h3>

                        {item.weight && (
                          <p className="text-xs text-muted-foreground mt-1">{item.weight}</p>
                        )}

                        <span className="text-xl font-bold text-red-600 dark:text-red-400 block mt-1">
                          {item.price}
                        </span>
                      </div>

                      <Badge className="bg-green-600 text-white text-xs px-2 py-1">
                        En stock
                      </Badge>
                    </div>
                  ))}
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
