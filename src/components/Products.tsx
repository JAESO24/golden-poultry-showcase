// components/Products.tsx
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';

// Tes 4 images locales — rien ne change
import pouletsCover from '@/assets/products/Poulets.jpg';
import pintadesCover from '@/assets/products/Pintades.png';
import dindesCover from '@/assets/products/dindes.jpg';
import autresCover from '@/assets/products/autres-volailles.jpg';

const COVER_IMAGES = {
  Poulets: pouletsCover,
  Pintades: pintadesCover,
  Dindes: dindesCover,
  'Autres volailles': autresCover,
};

const PRODUCTS_DATA = [
  // ==================== POULETS ====================
  {
    category: 'Poulets',
    items: [
      { name: 'Poulet Tassaba', weight: '2,5 kg et plus', price: '6000 F', available: true },
      { name: 'Poulet Apoutchou', weight: '1,3 kg - 1,5 kg', price: '3500 F', available: true },
      { name: 'Poulet Standard', weight: '1 kg - 1,1 kg', price: '2300 F', available: true },
      { name: 'Poulet Pro max', weight: '1,2 kg - 1,3 kg', price: '2700 F', available: true },
      { name: 'Poulets Africains', price: 'À partir de 5000 F', available: true },
      { name: 'Poulet Hybride', price: 'À partir de 3500 F', available: true },
    ],
  },
  {
    category: 'Pintades',
    items: [
      { name: 'Pintades Africaines', price: '7000 F', available: true },
      { name: 'Pintades de chair', price: '6000 F', available: true },
      { name: 'Pondeuses Standard', weight: '1 kg - 1,2 kg', price: '4500 F', available: true },
      { name: 'Pondeuses XL', weight: '1,2 kg - 1,3 kg', price: '6000 F', available: true },
    ],
  },
  {
    category: 'Dindes',
    items: [
      { name: 'Dindes', price: 'À partir de 25000 F', available: true },
      { name: 'Dindons', price: 'À partir de 35000 F', available: true },
    ],
  },
  {
    category: 'Autres volailles',
    items: [
      { name: 'Coquelets', price: 'À partir de 5000 F', available: true },
      { name: 'Pattes de poulets', price: '1000 F/kg', available: true },
      { name: 'Ailes de poulets', price: '2500 F/kg', available: true },
      { name: 'Cuisses de poulets', price: '2800 F/kg', available: true },
      { name: 'Gésiers', price: '3000 F/kg', available: true },
      { name: 'Cou de poulets', price: '1000 F/kg', available: true },
      { name: 'Blancs de poulets', price: '4500 F/kg', available: true },
    ],
  },
];

// Animation des cartes (apparition progressive + hover doux)
const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.7,
      ease: "easeOut",
    },
  }),
};

export default function Products() {
  return (
    <section id="products" className="py-16 lg:py-24 bg-orange-50">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Titre avec animation d'apparition */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-orange-600">
            Nos Produits
          </h2>
          <p className="text-xl text-gray-700 mt-4">
            Qualité premium • Livraison rapide Abidjan & environs
          </p>
        </motion.div>

        {/* Grille avec animation stagger des cartes */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            visible: { transition: { staggerChildren: 0.15 } },
          }}
        >
          {PRODUCTS_DATA.map((cat, index) => (
            <motion.div
              key={cat.category}
              custom={index}
              variants={cardVariants}
            >
              <Card className="overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border-orange-200 bg-white h-full flex flex-col">
                {/* Image de couverture avec zoom subtil au hover */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                  className="relative h-64 overflow-hidden"
                >
                  <img
                    src={COVER_IMAGES[cat.category]}
                    alt={cat.category}
                    className="w-full h-full object-cover transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <CardTitle className="absolute bottom-6 left-6 text-3xl lg:text-4xl font-bold text-white drop-shadow-2xl">
                    {cat.category}
                  </CardTitle>
                </motion.div>

                <CardHeader className="pt-6 space-y-6 flex-1">
                  {cat.items.map((item, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.08, duration: 0.5 }}
                      viewport={{ once: true }}
                      className="flex justify-between items-start group"
                    >
                      <div>
                        <h3 className="font-bold text-orange-700 text-lg leading-tight group-hover:text-orange-800 transition-colors">
                          {item.name}
                        </h3>
                        {item.weight && (
                          <p className="text-sm text-gray-600">{item.weight}</p>
                        )}
                        <span className="text-2xl font-black text-red-600 mt-1 block">
                          {item.price}
                        </span>
                      </div>
                      <Badge className="bg-green-600 text-white font-medium shadow-md">
                        En stock
                      </Badge>
                    </motion.div>
                  ))}
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}