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
import { motion, Variants } from 'framer-motion';

export default function Services() {
  // Mapping des icônes (type-safe)
  const iconMap = {
    Truck,
    ClipboardList,
    Building2,
    Baby,
    Lightbulb,
    PackageCheck,
  } as const;

  // === Animations optimisées (GPU only + type-safe) ===
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.2, 0, 0.2, 1], // easeOutQuad – ultra fluide sur mobile
      },
    },
  };

  return (
    <section
      id="services"
      className="py-20 lg:py-28 bg-gradient-to-b from-background to-orange-50/30 dark:to-orange-950/30 overflow-hidden"
    >
      <div className="container mx-auto px-4 lg:px-8">

        {/* Titre */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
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

        {/* Grille des services – ultra optimisée */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8 max-w-7xl mx-auto"
        >
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon];
            const isFeatured = index < 3;

            return (
              <motion.div
                key={service.id}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                layout
                className="group relative will-change-transform"
                style={{ transform: "translateZ(0)" }} // Force GPU layer
              >
                <Card
                  className={`
                    h-full overflow-hidden transition-all duration-500
                    bg-card text-card-foreground shadow-lg hover:shadow-2xl
                    border-2 backdrop-blur-sm
                    ${isFeatured
                      ? 'border-orange-300/60 dark:border-orange-700/60 hover:border-orange-500'
                      : 'border-border hover:border-orange-200 dark:hover:border-orange-800'
                    }
                    group-hover:-translate-y-3
                  `}
                >
                  {/* Badge "Populaire" animé */}
                  {isFeatured && (
                    <motion.div
                      initial={{ scale: 0, rotate: -12 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
                      className="absolute -top-3 -right-3 z-10"
                    >
                      <span className="bg-gradient-to-r from-orange-500 to-red-600 dark:from-orange-600 dark:to-red-700 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-2xl border border-white/20">
                        Populaire
                      </span>
                    </motion.div>
                  )}

                  <CardHeader className="text-center pt-10 pb-8 px-6">
                    {/* Icône avec effet pulse sur featured */}
                    <motion.div
                      animate={isFeatured ? { scale: [1, 1.08, 1] } : {}}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className={`
                        w-20 h-20 rounded-2xl mx-auto mb-6 flex items-center justify-center
                        shadow-xl transition-all duration-500
                        ${isFeatured
                          ? 'bg-gradient-to-br from-orange-500 to-red-600 dark:from-orange-600 dark:to-red-700'
                          : 'bg-muted/80 dark:bg-muted/50 group-hover:bg-orange-100 dark:group-hover:bg-orange-900/40'
                        }
                      `}
                    >
                      <Icon
                        className={`w-10 h-10 transition-all duration-500
                          ${isFeatured
                            ? 'text-white drop-shadow-lg'
                            : 'text-orange-600 dark:text-orange-400 group-hover:text-orange-700 dark:group-hover:text-orange-300'
                          }`}
                      />
                    </motion.div>

                    <CardTitle className="text-xl md:text-2xl font-bold text-foreground mb-4">
                      {service.name}
                    </CardTitle>

                    <CardDescription className="text-base leading-relaxed text-muted-foreground">
                      {service.description}
                    </CardDescription>

                    {/* Flèche animée au hover */}
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 }}
                      className="mt-8"
                    >
                      <ArrowRight className="w-7 h-7 mx-auto text-orange-600 dark:text-orange-400 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-2" />
                    </motion.div>
                  </CardHeader>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-20"
        >
          <p className="text-lg text-muted-foreground">
            Besoin d’un service sur mesure ?{' '}
            <a
              href="#contact"
              className="font-bold text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 underline underline-offset-4 decoration-2 transition-all duration-300 hover:decoration-orange-500"
            >
              Contactez-nous dès maintenant
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}