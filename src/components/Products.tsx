// components/Products.tsx
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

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

  // ==================== PINTADES & PONDEUSES ====================
  {
    category: 'Pintades',
    items: [
      { name: 'Pintades Africaines', price: '7000 F', available: true },
      { name: 'Pintades de chair', price: '6000 F', available: true },
      { name: 'Pondeuses Standard', weight: '1 kg - 1,2 kg', price: '4500 F', available: true },
      { name: 'Pondeuses XL', weight: '1,2 kg - 1,3 kg', price: '6000 F', available: true },
    ],
  },

  // ==================== DINDES ====================
  {
    category: 'Dindes',
    items: [
      { name: 'Dindes', price: 'À partir de 25000 F', available: true },
      { name: 'Dindons', price: 'À partir de 35000 F', available: true },
    ],
  },

  // ==================== AUTRES VOLAILLES (morceaux + coquelets) ====================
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

export default function Products() {
  return (
    <section id="products" className="py-16 lg:py-24 bg-orange-50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-bold text-orange-600">
            Nos Produits
          </h2>
          <p className="text-xl text-gray-700 mt-4">
            Qualité premium • Livraison rapide Abidjan & environs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {PRODUCTS_DATA.map((cat) => (
            <Card
              key={cat.category}
              className="overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border-orange-200 bg-white"
            >
              <div className="relative h-64">
                <img
                  src={COVER_IMAGES[cat.category]}
                  alt={cat.category}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <CardTitle className="absolute bottom-6 left-6 text-3xl lg:text-4xl font-bold text-white drop-shadow-2xl">
                  {cat.category}
                </CardTitle>
              </div>

              <CardHeader className="pt-6 space-y-6">
                {cat.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-orange-700 text-lg leading-tight">
                        {item.name}
                      </h3>
                      {item.weight && (
                        <p className="text-sm text-gray-600">{item.weight}</p>
                      )}
                      <span className="text-2xl font-black text-red-600 mt-1 block">
                        {item.price}
                      </span>
                    </div>
                    <Badge className="bg-green-600">
                      En stock
                    </Badge>
                  </div>
                ))}
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}