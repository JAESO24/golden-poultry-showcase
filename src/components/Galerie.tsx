// src/components/Galerie.tsx
import { useState, useEffect } from 'react';
import { MapPin, Calendar, Users, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

// Import des 14 photos (comme tes partenaires)
import photo1 from '@/assets/galerie/1.jpg';
import photo2 from '@/assets/galerie/2.jpg';
import photo3 from '@/assets/galerie/3.jpg';
import photo4 from '@/assets/galerie/4.jpg';
import photo5 from '@/assets/galerie/5.jpg';
import photo6 from '@/assets/galerie/6.jpg';
import photo7 from '@/assets/galerie/7.jpg';
import photo8 from '@/assets/galerie/8.jpg';
import photo9 from '@/assets/galerie/9.jpg';
import photo10 from '@/assets/galerie/10.jpg';
import photo11 from '@/assets/galerie/11.jpg';
import photo12 from '@/assets/galerie/12.jpg';
import photo13 from '@/assets/galerie/13.jpg';
import photo14 from '@/assets/galerie/14.jpg';

const photos = [
  photo1, photo2, photo3, photo4, photo5, photo6, photo7, photo8,
  photo9, photo10, photo11, photo12, photo13, photo14,
];

export default function Galerie() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  // Carrousel automatique
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % photos.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const openLightbox = (src: string) => {
    setSelectedPhoto(src);
    setLightboxOpen(true);
  };

  return (
    <section id="galerie" className="py-20 lg:py-28 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">

        {/* Titre */}
        <div className="text-center mb-12 lg:mb-16">
          <Badge variant="secondary" className="mb-4">
            <MapPin className="w-4 h-4 mr-1" />
            Ambassade des États-Unis – Abidjan
          </Badge>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Visite officielle à l'
            <span className="bg-gradient-to-r from-primary to-orange-600 bg-clip-text text-transparent">
              {' '}Ambassade des États-Unis
            </span>
          </h2>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto">
            Une journée mémorable de partenariat et de partage avec nos partenaires américains à l'occasion de Thanksgiving
          </p>
          <div className="flex justify-center gap-8 mt-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-2"><Calendar className="w-5 h-5" /> 15 novembre 2025</span>
            <span className="flex items-center gap-2"><Users className="w-5 h-5" /> 14 photos</span>
          </div>
        </div>

        {/* Carrousel principal */}
        <div className="relative mb-16 rounded-3xl overflow-hidden shadow-2xl max-w-5xl mx-auto">
          <div className="aspect-[16/9] bg-black">
            {photos.map((src, i) => (
              <div
                key={i}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  i === currentIndex ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img
                  src={src}
                  alt={`Photo ${i + 1} - Visite Ambassade USA`}
                  className="w-full h-full object-cover cursor-pointer"
                  onClick={() => openLightbox(src)}
                />
              </div>
            ))}
          </div>

          {/* Indicateurs */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {photos.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`transition-all ${i === currentIndex ? 'w-12 h-2 bg-white' : 'w-2 h-2 bg-white/60'} rounded-full`}
              />
            ))}
          </div>
        </div>

        {/* Grille des miniatures */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 max-w-7xl mx-auto">
          {photos.map((src, i) => (
            <button
              key={i}
              onClick={() => openLightbox(src)}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 aspect-square"
            >
              <img
                src={src}
                alt={`Miniature ${i + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-bold text-lg">Voir</span>
              </div>
            </button>
          ))}
        </div>

        {/* Lightbox */}
        {lightboxOpen && selectedPhoto && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-6 right-6 text-white hover:text-gray-300 z-10"
            >
              <X className="w-12 h-12" />
            </button>
            <img
              src={selectedPhoto}
              alt="Photo agrandie"
              className="max-w-full max-h-full object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        )}
      </div>
    </section>
  );
}