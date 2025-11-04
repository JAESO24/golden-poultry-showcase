import { Card } from '@/components/ui/card';

const partners = [
  { name: 'Partenaire 1', logo: '🏢' },
  { name: 'Partenaire 2', logo: '🏭' },
  { name: 'Partenaire 3', logo: '🏪' },
  { name: 'Partenaire 4', logo: '🏛️' },
  { name: 'Partenaire 5', logo: '🏬' },
  { name: 'Partenaire 6', logo: '🏢' }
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
              <div className="text-6xl group-hover:scale-110 transition-transform grayscale group-hover:grayscale-0">
                {partner.logo}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
