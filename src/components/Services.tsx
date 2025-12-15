'use client';

import {
  Truck,
  ClipboardList,
  Building2,
  Baby,
  Lightbulb,
  PackageCheck,
  ArrowRight,
} from 'lucide-react';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { SERVICES } from '@/lib/constants';
import { motion } from 'framer-motion';

const iconMap = {
  Truck,
  ClipboardList,
  Building2,
  Baby,
  Lightbulb,
  PackageCheck,
} as const;

/* Variants optimisés */
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: 'easeOut' },
  },
};

export default function Services() {
  const handleServiceClick = () => {
    sessionStorage.setItem('cameFromService', 'true');
    document
      .getElementById('contact')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="services"
      className="relative py-20 lg:py-32 bg-gradient-to-b from-background to-orange-50/50 dark:to-orange-950/40 overflow-hidden"
    >
      <div className="container mx-auto px-4 lg:px-8">
        {/* TITRE */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-16 lg:mb-24"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6">
            Nos{' '}
            <span className="bg-gradient-to-r from-orange-600 via-orange-500 to-red-600 bg-clip-text text-transparent">
              Services
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto">
            Cliquez sur le service qui vous intéresse → rappel sous 1h
          </p>
        </motion.div>

        {/* CARTES */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
        >
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon];
            const isPopular = index < 3;

            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                whileHover={{ y: -10 }}
                whileTap={{ scale: 0.98 }}
                className="group relative"
              >
                <Card
                  className={`
                    relative h-full overflow-hidden rounded-3xl border-2
                    bg-card/90 backdrop-blur-md shadow-lg transition-all duration-300
                    ${isPopular
                      ? 'border-orange-400/70'
                      : 'border-border'
                    }
                    group-hover:border-orange-500
                    group-hover:shadow-orange-500/20 group-hover:shadow-xl
                  `}
                >
                  {/* BADGE */}
                  {isPopular && (
                    <span className="absolute top-4 right-4 z-10 bg-gradient-to-r from-orange-500 to-red-600 text-white text-xs font-bold px-4 py-1 rounded-full shadow-md">
                      Populaire
                    </span>
                  )}

                  <div className="p-8 lg:p-10 text-center">
                    {/* ICON */}
                    <motion.div
                      whileHover={{ scale: 1.12 }}
                      transition={{ duration: 0.25 }}
                      className={`
                        w-24 h-24 mx-auto mb-8 rounded-3xl flex items-center justify-center
                        shadow-xl
                        ${isPopular
                          ? 'bg-gradient-to-br from-orange-500 to-red-600'
                          : 'bg-muted group-hover:bg-orange-100 dark:group-hover:bg-orange-900/40'
                        }
                      `}
                    >
                      <Icon
                        className={`w-12 h-12 ${isPopular
                          ? 'text-white'
                          : 'text-orange-600 dark:text-orange-400'
                          }`}
                      />
                    </motion.div>

                    <CardTitle className="text-2xl lg:text-3xl font-bold mb-4">
                      {service.name}
                    </CardTitle>

                    <CardDescription className="text-base lg:text-lg text-muted-foreground mb-6">
                      {service.description}
                    </CardDescription>

                    {/* CTA */}
                    <button
                      onClick={handleServiceClick}
                      className="inline-flex items-center gap-2 font-semibold text-orange-600 dark:text-orange-400
                      hover:text-orange-700 transition-all"
                    >
                      Demander ce service
                      <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
                    </button>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA FINAL */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-20"
        >
          <p className="text-lg md:text-xl text-muted-foreground">
            Besoin d’un devis personnalisé ?{' '}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleServiceClick();
              }}
              className="font-bold text-orange-600 dark:text-orange-400 underline underline-offset-8"
            >
              Contactez-nous maintenant
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
