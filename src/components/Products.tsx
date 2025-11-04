// components/Products.tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Beef, Package, Scissors, Egg } from 'lucide-react';
import { PRODUCTS, iconMap } from '@/lib/constants';

// Map string keys from iconMap to actual lucide-react components
const lucideIconMap = {
  Beef,
  Package,
  Scissors,
  Egg,
};

export default function Products() {
  return (
    <section id="products" className="py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-10 lg:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
            Nos{' '}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Produits
            </span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Une gamme complète de produits avicoles pour répondre à tous vos besoins
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {PRODUCTS.map((category) => {
            const CategoryIcon = lucideIconMap[iconMap[category.icon as keyof typeof iconMap] as keyof typeof lucideIconMap];
            return (
              <Card
                key={category.category}
                className="max-w-md mx-auto group hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 bg-card/80 backdrop-blur-sm"
              >
                <CardHeader className="p-4 sm:p-5">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-gradient-primary flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-105 transition-transform">
                    <CategoryIcon className="h-5 w-5 sm:h-7 sm:w-7 text-white" />
                  </div>
                  <CardTitle className="flex items-center justify-between text-base sm:text-lg">
                    {category.category}
                    <Badge
                      variant="default"
                      className="bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20 text-xs sm:text-sm"
                    >
                      {category.items.filter((item) => item.available).length} Disponible
                    </Badge>
                  </CardTitle>
                  <CardDescription className="text-sm sm:text-base text-center">
                    {category.description}
                    <ul className="mt-2 text-left list-inside">
                      {category.items.map((product) => (
                        <li key={product.id} className="flex items-center gap-2">
                          <span className="text-muted-foreground">-</span>
                          <span>
                            {product.name}
                            {product.available ? (
                              <span className="text-green-700 dark:text-green-400"> (Disponible)</span>
                            ) : (
                              <span className="text-yellow-700 dark:text-yellow-400"> (Sur commande)</span>
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}