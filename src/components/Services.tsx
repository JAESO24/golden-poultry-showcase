// components/Services.tsx
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Truck,
  ClipboardList,
  Building2,
  Baby,
  Lightbulb,
  PackageCheck,
} from 'lucide-react';
import { SERVICES } from '@/lib/constants';

export default function Services() {
  const iconComponents = {
    Truck,
    ClipboardList,
    Building2,
    Baby,
    Lightbulb,
    PackageCheck,
  } satisfies Record<string, any>;

  return (
    <section id="services" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Nos <span className="bg-gradient-primary bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Un accompagnement complet pour réussir votre projet avicole
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
          {SERVICES.map((service) => {
            const Icon = iconComponents[service.icon];

            return (
              <Card
                key={service.id}
                className="text-center group hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 bg-card/80 backdrop-blur"
              >
                <CardHeader className="pb-8">
                  <div className="w-16 h-16 rounded-xl bg-gradient-primary flex items-center justify-center mb-5 mx-auto group-hover:scale-110 transition-transform">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-lg mb-3">{service.name}</CardTitle>
                  <CardDescription className="text-sm leading-relaxed">
                    {service.description}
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