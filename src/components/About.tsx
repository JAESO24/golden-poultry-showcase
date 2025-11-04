import { Card } from '@/components/ui/card';
import { STATS } from '@/lib/constants';
import aboutImage from '@/assets/about-image.jpg';

export default function About() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-primary opacity-20 blur-3xl rounded-full" />
            <img 
              src={aboutImage} 
              alt="À propos de Volailles d'Or" 
              className="relative rounded-2xl shadow-card w-full h-auto"
            />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                À propos de{' '}
                <span className="bg-gradient-primary bg-clip-text text-transparent">
                  Volailles d'Or
                </span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Depuis plus d'une décennie, Volailles d'Or s'est imposée comme une référence 
                dans le secteur avicole en Côte d'Ivoire. Notre engagement envers la qualité 
                et le bien-être animal nous permet de fournir des produits exceptionnels.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold mb-2 text-primary">Notre Mission</h3>
                <p className="text-muted-foreground">
                  Fournir des produits avicoles de la plus haute qualité tout en maintenant 
                  des standards élevés de bien-être animal et de durabilité.
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-2 text-primary">Nos Valeurs</h3>
                <p className="text-muted-foreground">
                  Excellence, intégrité, innovation et service client au cœur de tout ce que nous faisons.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              {STATS.map((stat, index) => (
                <Card key={index} className="p-4 text-center bg-card/50 backdrop-blur">
                  <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
