import { Card } from '@/components/ui/card';

// Import des nouveaux logos
import texasGrillz from '@/assets/partners/Texas-Grillz.png';
import usEmbassy from '@/assets/partners/Ambassade des EU.jpg';
import halalLogo from '@/assets/partners/Halal.png';
import cnps from '@/assets/partners/CNPS.png';
import mtn from '@/assets/partners/MTN.png';
import moovAfrica from '@/assets/partners/Moov-Africa.png';

const partners = [
  { name: 'Halal', logo: halalLogo },                    // ← Remplace Bank of Africa
  { name: 'CNPS', logo: cnps },
  { name: 'MTN', logo: mtn },
  { name: 'Ambassade des États-Unis', logo: usEmbassy }, // ← Remplace Saham Assurance
  { name: 'Texas Grillz Barbecue', logo: texasGrillz },  // ← Remplace BHCI
  { name: 'Moov Africa', logo: moovAfrica },
];

export default function Partners() {
  return (
    <section id="partners" className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Nos{' '}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Partenaires
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ils nous font confiance
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {partners.map((partner, index) => (
            <Card
              key={index}
              className="p-8 flex items-center justify-center hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 bg-card/80 backdrop-blur group border"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="max-w-32 max-h-32 w-auto h-auto object-contain group-hover:scale-110 transition-transform duration-300 grayscale group-hover:grayscale-0"
              />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}