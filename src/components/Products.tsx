import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Beef, Package, Scissors, Egg } from 'lucide-react';
import { PRODUCTS } from '@/lib/constants';

const iconMap = {
  Beef,
  Package,
  Scissors,
  Egg
};

export default function Products() {
  return (
    <section id="products" className="py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Nos{' '}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Produits
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Une gamme complète de produits avicoles pour répondre à tous vos besoins
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.map((product) => {
            const Icon = iconMap[product.icon as keyof typeof iconMap];
            return (
              <Card 
                key={product.id} 
                className="group hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 bg-card/80 backdrop-blur"
              >
                <CardHeader>
                  <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <CardTitle className="flex items-center justify-between">
                    {product.name}
                    {product.available && (
                      <Badge variant="default" className="bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20">
                        Disponible
                      </Badge>
                    )}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {product.description}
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
