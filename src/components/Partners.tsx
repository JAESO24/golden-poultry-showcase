// components/Partners.tsx
import { Card } from '@/components/ui/card';

// Logos (importés en tant qu'images optimisées)
import texasGrillz from '@/assets/partners/Texas-Grillz.png';
import usEmbassy from '@/assets/partners/Ambassade des EU.jpg';
import halalLogo from '@/assets/partners/Halal.png';
import cnps from '@/assets/partners/CNPS.png';
import mtn from '@/assets/partners/MTN.png';
import moovAfrica from '@/assets/partners/Moov-Africa.png';

const partners = [
  { name: 'Halal Certification', logo: halalLogo },
  { name: 'CNPS', logo: cnps },
  { name: 'MTN Côte d’Ivoire', logo: mtn },
  { name: 'Ambassade des États-Unis', logo: usEmbassy },
  { name: 'Texas Grillz Barbecue', logo: texasGrillz },
  { name: 'Moov Africa', logo: moovAfrica },
] as const;

export default function Partners() {
  return (
    <section id="partners" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 lg:px-8">

        {/* Titre */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Nos{' '}
            <span className="bg-gradient-to-r from-orange-600 to-red-600 dark:from-orange-500 dark:to-red-500 bg-clip-text text-transparent">
              Partenaires de Confiance
            </span>
          </h2>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto">
            Des institutions et entreprises qui nous font confiance au quotidien
          </p>
        </div>

        {/* Grille responsive ultra-propre */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-10">
          {partners.map((partner, index) => (
            <Card
              key={index}
              className="group relative overflow-hidden rounded-2xl border bg-card/70 backdrop-blur-sm 
                         shadow-lg hover:shadow-2xl transition-all duration-500 
                         hover:-translate-y-3 hover:border-orange-300/50 dark:hover:border-orange-700/50
                         aspect-square flex items-center justify-center p-6"
            >
              {/* Effet de fond subtil au hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-red-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <img
                src={partner.logo}
                alt={`Logo ${partner.name}`}
                loading="lazy"
                decoding="async"
                className="max-w-[75%] max-h-[75%] w-auto h-auto object-contain 
                           filter grayscale group-hover:grayscale-0 
                           transition-all duration-500 
                           group-hover:scale-110 
                           drop-shadow-lg"
              />

              {/* Tooltip discret au hover (optionnel mais classe) */}
              <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 
                               group-hover:bottom-4 transition-all duration-300 text-xs font-medium text-orange-600 dark:text-orange-400 
                               whitespace-nowrap bg-white/90 dark:bg-black/70 px-3 py-1 rounded-full backdrop-blur">
                {partner.name}
              </span>
            </Card>
          ))}
        </div>

        {/* Légende discrète en bas */}
        <p className="text-center text-sm text-muted-foreground mt-12 italic">
          Et bien d’autres partenaires à travers la Côte d’Ivoire
        </p>
      </div>
    </section>
  );
}