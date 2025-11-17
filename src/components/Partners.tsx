import { Card } from '@/components/ui/card';

// Import the images
import bankOfAfrica from '@/assets/partners/Bank-of-africa.png';
import cnps from '@/assets/partners/CNPS.png';
import mtn from '@/assets/partners/MTN.png';
import sahamAssurance from '@/assets/partners/Saham-assurance.png';
import bhci from '@/assets/partners/BHCI.png';
import moovAfrica from '@/assets/partners/Moov-Africa.png';

const partners = [
  { name: 'Bank of Africa', logo: bankOfAfrica },
  { name: 'CNPS', logo: cnps },
  { name: 'MTN', logo: mtn },
  { name: 'Saham Assurance', logo: sahamAssurance },
  { name: 'BHCI', logo: bhci },
  { name: 'Moov Africa', logo: moovAfrica },
];

export default function Partners() {
  return (
    <section id="partners" className="py-20">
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
              className="p-8 flex items-center justify-center hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 bg-card/80 backdrop-blur group"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="w-24 h-24 object-contain group-hover:scale-110 transition-transform grayscale group-hover:grayscale-0"
              />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}