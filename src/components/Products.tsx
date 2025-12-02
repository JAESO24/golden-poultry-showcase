// components/Products.tsx
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion, Variants } from 'framer-motion';

// Images
import pouletsCover from '@/assets/products/Poulets.jpg';
import pintadesCover from '@/assets/products/Pintades.png';
import dindesCover from '@/assets/products/dindes.jpg';
import autresCover from '@/assets/products/autres-volailles.jpg';

const COVER_IMAGES: Record<string, string> = {
  Poulets: pouletsCover,
  Pintades: pintadesCover,
  Dindes: dindesCover,
  'Autres Produits': autresCover,
};

const PRODUCTS_DATA = [
  {
    category: 'Poulets',
    items: [
      { name: 'Coquelets', price: 'À partir de 5000 F', available: true },
      { name: 'Oeufs', price: '2500 F', available: true },
      { name: 'Poulet Tassaba', weight: '2,5 kg et plus', price: '6000 F', available: true },
      { name: 'Poulet Apoutchou', weight: '1,3 kg - 1,5 kg', price: '3500 F', available: true },
      { name: 'Poulet Standard', weight: '1 kg - 1,1 kg', price: '2300 F', available: true },
      { name: 'Poulet Pro max', weight: '1,2 kg - 1,3 kg', price: '2700 F', available: true },
      { name: 'Poulets Africains', price: 'À partir de 5000 F', available: true },
      { name: 'Poulet Hybride', price: 'À partir de 3500 F', available: true },
      { name: 'Pondeuses Standard', weight: '1 kg - 1,2 kg', price: '4500 F', available: true },
      { name: 'Pondeuses XL', weight: '1,2 kg - 1,3 kg', price: '6000 F', available: true },
    ],
  },
  {
    category: 'Pintades',
    items: [
      { name: 'Pintades Africaines', price: '7000 F', available: true },
      { name: 'Pintades de chair', price: '6000 F', available: true },
    ],
  },
  {
    category: 'Dindes',
    items: [
      { name: 'Dindes', price: 'À partir de 25000 F', available: true },
      { name: 'Dindons Africains', price: 'À partir de 35000 F', available: true },
    ],
  },
  {
    category: 'Autres Produits',
    items: [
      { name: 'Pattes de poulets', price: '1000 F/kg', available: true },
      { name: 'Ailes de poulets', price: '2500 F/kg', available: true },
      { name: 'Cuisses de poulets', price: '2800 F/kg', available: true },
      { name: 'Carcasses', price: '3000 F/kg', available: true },
      { name: 'Gésiers', price: '3000 F/kg', available: true },
      { name: 'Cou de poulets', price: '1000 F/kg', available: true },
      { name: 'Blancs de poulets', price: '4500 F/kg', available: true },
    ],
  },
];

// === Animations (inchangées, déjà parfaites) ===
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 70 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.2, 0, 0.2, 1] },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.07, duration: 0.5, ease: "easeOut" },
  }),
};

export default function Products() {
  return (
    <section id="products" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Titre */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-orange-600 dark:text-orange-400">
            Nos Produits (100 % locale)
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground mt-4 max-w-3xl mx-auto">
            Qualité premium • Élevage local • Livraison rapide Abidjan & environs
          </p>
        </motion.div>

        {/* GRILLE RESPONSIVE OPTIMISÉE */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8"
        >
          {PRODUCTS_DATA.map((cat) => (
            <motion.div
              key={cat.category}
              variants={cardVariants}
              layout
              className="will-change-transform"
              style={{ transform: "translateZ(0)" }}
            >
              <Card className="overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500 border-border bg-card h-full flex flex-col rounded-2xl">

                {/* Image de couverture responsive */}
                <motion.div
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className="relative aspect-[4/3] overflow-hidden bg-muted"
                >
                  <img
                    src={COVER_IMAGES[cat.category]}
                    alt={cat.category}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover brightness-95 dark:brightness-75 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <CardTitle className="absolute bottom-4 left-4 text-2xl sm:text-3xl font-bold text-white drop-shadow-2xl">
                    {cat.category}
                  </CardTitle>
                </motion.div>

                {/* Liste des produits */}
                <CardHeader className="pt-5 pb-6 space-y-4 flex-1">
                  {cat.items.map((item, idx) => (
                    <motion.div
                      key={idx}
                      custom={idx}
                      variants={itemVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      className="flex justify-between items-start group"
                    >
                      <div className="flex-1 pr-3">
                        <h3 className="font-bold text-orange-700 dark:text-orange-400 text-base sm:text-lg leading-tight group-hover:text-orange-800 dark:group-hover:text-orange-300 transition-colors">
                          {item.name}
                        </h3>
                        {item.weight && (
                          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">{item.weight}</p>
                        )}
                        <span className="text-xl sm:text-2xl font-black text-red-600 dark:text-red-400 mt-1 block">
                          {item.price}
                        </span>
                      </div>
                      <Badge className="bg-green-600 dark:bg-green-500 text-white font-semibold text-xs sm:text-sm px-2.5 py-1 shadow-md whitespace-nowrap">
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