import { useEffect, useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CONTACT_INFO } from '@/lib/constants';

import heroImage from '@/assets/hero-bg.jpg';
import heroImage2 from '@/assets/hero-bg2.png';
import heroImage3 from '@/assets/hero-bg3.png';

export default function Hero() {
  const images = [heroImage, heroImage2, heroImage3];
  const [currentIndex, setCurrentIndex] = useState(0);

  const scrollToProducts = () => {
    document
      .querySelector('#products')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const openWhatsApp = () => {
    if (!CONTACT_INFO?.whatsapp) return;
    window.open(`https://wa.me/${CONTACT_INFO.whatsapp}`, '_blank', 'noopener');
  };

  // 🔁 Automatic background slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section
      id="hero"
      aria-label="Section principale Volailles d'Or"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 🔳 Background Slider */}
      <div className="absolute inset-0 z-0">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt="Volailles d'Or - Produits avicoles de qualité"
            loading={index === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1500ms]
              ${index === currentIndex ? 'opacity-100' : 'opacity-0'}
            `}
          />
        ))}

        {/* 🌫️ Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60 dark:from-background/98 dark:via-background/90 dark:to-background/70" />
      </div>

      {/* 📝 Content */}
      <div className="container mx-auto px-4 lg:px-8 relative z-10 py-32">
        <div className="max-w-3xl animate-fade-in">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Volailles d'Or
            </span>
            <br />
            <span className="text-foreground">
              Vous servir de la volaille comme de l'or
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl">
            Fournisseur de confiance en produits avicoles de qualité supérieure.
            Des volailles saines pour votre satisfaction.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              onClick={scrollToProducts}
              className="bg-gradient-primary hover:opacity-90 text-white shadow-elegant group"
            >
              Découvrir nos produits
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={openWhatsApp}
              className="border-primary text-primary hover:bg-primary hover:text-white group"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Contactez-nous sur WhatsApp
            </Button>
          </div>
        </div>
      </div>

      {/* ⬇️ Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-10">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary rounded-full animate-pulse-slow" />
        </div>
      </div>
    </section>
  );
}
