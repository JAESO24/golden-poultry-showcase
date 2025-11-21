// components/Services.tsx
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Truck,
  ClipboardList,
  Building2,
  Baby,
  Lightbulb,
  PackageCheck,
  ArrowRight,
} from 'lucide-react';
import { SERVICES } from '@/lib/constants';
import { motion } from 'framer-motion';

export default function Services() {
  const iconMap = {
    Truck,
    ClipboardList,
    Building2,
    Baby,
    Lightbulb,
    PackageCheck,
  } satisfies Record<string, any>;

  // Animations
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.2 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section id="services" className="py-20 lg:py-28 bg-gradient-to-b from-background to-orange-50/20 dark:to-orange-950/20">
      <div className="container mx-auto px-4 lg:px-8">

        {/* Titre */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-5">
            Nos{' '}
            <span className="bg-gradient-to-r from-orange-600 to-red-600 dark:from-orange-500 dark:to-red-500 bg-clip-text text-transparent">
              Services
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Un accompagnement complet de A à Z pour votre élevage avicole moderne
          </p>
        </motion.div>

        {/* Grille des services */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8 max-w-7xl mx-auto"
        >
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon];
            const isFeatured = index < 3;

            return (
              <motion.div
                key={service.id}
                variants={item}
                whileHover={{ y: -8 }}
                className="group relative"
              >
                <Card
                  className={`
                    h-full border-2 transition-all duration-500 overflow-hidden
                    bg-card text-card-foreground shadow-lg hover:shadow-2xl
                    ${isFeatured
                      ? 'border-orange-300/50 dark:border-orange-700/50 hover:border-orange-500 dark:hover:border-orange-500'
                      : 'border-border hover:border-orange-200 dark:hover:border-orange-800'
                    }
                    group-hover:-translate-y-3
                  `}
                >
                  {/* Badge "Populaire" */}
                  {isFeatured && (
                    <div className="absolute -top-3 -right-3 z-10">
                      <span className="bg-gradient-to-r from-orange-500 to-red-600 dark:from-orange-600 dark:to-red-700 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-xl">
                        Populaire
                      </span>
                    </div>
                  )}

                  <CardHeader className="text-center pt-10 pb-8 px-6">
                    {/* Icône */}
                    <div
                      className={`
                        w-20 h-20 rounded-2xl mx-auto mb-6 flex items-center justify-center
                        shadow-lg transition-all duration-500 group-hover:shadow-2xl
                        ${isFeatured
                          ? 'bg-gradient-to-br from-orange-500 to-red-600 dark:from-orange-600 dark:to-red-700'
                          : 'bg-muted dark:bg-muted/50 group-hover:bg-orange-100 dark:group-hover:bg-orange-900/30'
                        }
                      `}
                    >
                      <Icon
                        className={`w-10 h-10 transition-colors ${isFeatured
                          ? 'text-white'
                          : 'text-orange-600 dark:text-orange-400 group-hover:text-orange-700 dark:group-hover:text-orange-300'
                          }`}
                      />
                    </div>

                    {/* Titre */}
                    <CardTitle className="text-xl md:text-2xl font-bold text-foreground mb-3">
                      {service.name}
                    </CardTitle>

                    {/* Description */}
                    <CardDescription className="text-base leading-relaxed text-muted-foreground">
                      {service.description}
                    </CardDescription>

                    {/* Flèche au hover */}
                    <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <ArrowRight className="w-6 h-6 mx-auto text-orange-600 dark:text-orange-400" />
                    </div>
                  </CardHeader>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <p className="text-lg text-muted-foreground">
            Besoin d’un service sur mesure ?{' '}
            <a
              href="#contact"
              className="font-semibold text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 underline underline-offset-4 transition-colors"
            >
              Contactez-nous
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}