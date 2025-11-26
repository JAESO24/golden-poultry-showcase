// components/Services.tsx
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
      className="py-20 lg:py-32 bg-gradient-to-b from-background to-orange-50/50 dark:to-orange-950/40 overflow-hidden"
    >
      <div className="container mx-auto px-4 lg:px-8">
        {/* Titre */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="text-center mb-16 lg:mb-24"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6">
            Nos{' '}
            <span className="bg-gradient-to-r from-orange-600 via-orange-500 to-red-600 bg-clip-text text-transparent">
              Services
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto">
            Cliquez sur le service qui vous intéresse → on vous rappelle sous 1h
          </p>
        </motion.div>

        {/* Grille des cartes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon];
            const isPopular = index < 3;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.12 }}
                whileHover={{ y: -20, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleServiceClick}
                className="group relative cursor-pointer"
              >
                <Card
                  className={`
                    relative h-full overflow-hidden rounded-3xl border-2
                    bg-card/90 backdrop-blur-lg shadow-xl transition-all duration-500
                    ${isPopular
                      ? 'border-orange-400/70 dark:border-orange-600/70'
                      : 'border-border'
                    }
                    group-hover:border-orange-500 dark:group-hover:border-orange-400
                    group-hover:shadow-2xl group-hover:shadow-orange-500/20
                  `}
                >
                  {/* Badge Populaire */}
                  {isPopular && (
                    <div className="absolute -top-4 -right-4 z-20">
                      <span className="bg-gradient-to-r from-orange-500 to-red-600 text-white text-xs font-bold uppercase px-5 py-2 rounded-full shadow-2xl border border-white/30">
                        Populaire
                      </span>
                    </div>
                  )}

                  <div className="p-8 lg:p-10 text-center">
                    <motion.div
                      animate={isPopular ? { scale: [1, 1.2, 1] } : {}}
                      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                      className={`
                        w-24 h-24 mx-auto mb-8 rounded-3xl flex items-center justify-center shadow-2xl
                        ${isPopular
                          ? 'bg-gradient-to-br from-orange-500 to-red-600'
                          : 'bg-muted/80 group-hover:bg-orange-100 dark:group-hover:bg-orange-900/40'
                        }
                      `}
                    >
                      <Icon
                        className={`w-12 h-12 ${isPopular
                          ? 'text-white drop-shadow-2xl'
                          : 'text-orange-600 dark:text-orange-400 group-hover:text-orange-700'
                          }`}
                      />
                    </motion.div>

                    <CardTitle className="text-2xl lg:text-3xl font-bold mb-5">
                      {service.name}
                    </CardTitle>

                    <CardDescription className="text-base lg:text-lg leading-relaxed text-muted-foreground mb-8">
                      {service.description}
                    </CardDescription>

                    <motion.div className="flex justify-center">
                      <ArrowRight className="w-10 h-10 text-orange-600 dark:text-orange-400 opacity-0 group-hover:opacity-100 translate-x-0 group-hover:translate-x-6 transition-all duration-700" />
                    </motion.div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* CTA final */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-20"
        >
          <p className="text-lg md:text-xl text-muted-foreground">
            Besoin d’un devis personnalisé ?{' '}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                sessionStorage.setItem('cameFromService', 'true');
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="font-bold text-orange-600 dark:text-orange-400 hover:text-orange-700 underline underline-offset-8 decoration-2 hover:decoration-4 transition-all"
            >
              Contactez-nous maintenant → rappel sous 1h garanti
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}