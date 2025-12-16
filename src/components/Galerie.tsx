// src/components/Galerie.tsx
import { useState, useEffect } from 'react';
import { MapPin, Calendar, Users, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

// === Photos Ambassade (11 photos) ===
import photo1 from "../assets/galerie/1.jpg";
import photo2 from "../assets/galerie/2.jpg";
import photo3 from "../assets/galerie/3.jpg";
import photo5 from "../assets/galerie/5.jpg";
import photo7 from "../assets/galerie/7.jpg";
import photo8 from "../assets/galerie/8.jpg";
import photo9 from "../assets/galerie/9.jpg";
import photo10 from "../assets/galerie/10.jpg";
import photo11 from "../assets/galerie/11.jpg";
import photo12 from "../assets/galerie/12.jpg";
import photo14 from "../assets/galerie/14.jpg";

const photosAmbassade = [
  photo1, photo2, photo3, photo5, photo7,
  photo8, photo9, photo10, photo11, photo12, photo14,
];

// === Photos SARA 2025 (6 photos) ===
import SARA1 from "../assets/galerie/SARA1.jpg";
import SARA2 from "../assets/galerie/SARA2.jpg";
import SARA3 from "../assets/galerie/SARA3.jpg";
import SARA4 from "../assets/galerie/SARA4.jpg";
import SARA5 from "../assets/galerie/SARA5.jpg";
import SARA6 from "../assets/galerie/SARA6.jpg";

const photosSara = [SARA1, SARA2, SARA3, SARA4, SARA5, SARA6];

function GalerieSection({
  title,
  subtitle,
  location,
  date,
  photos,
  description,
  bgClass = 'bg-background',
  badgeClass = '',
  gradientFrom = 'orange-600',
  gradientTo = 'amber-600',
  indicatorColor = 'orange-600',
}: {
  title: string;
  subtitle: string;
  location: string;
  date: string;
  photos: string[];
  description: string;
  bgClass?: string;
  badgeClass?: string;
  gradientFrom?: string;
  gradientTo?: string;
  indicatorColor?: string;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % photos.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [photos.length]);

  const openLightbox = (src: string) => {
    setSelectedPhoto(src);
    setLightboxOpen(true);
  };

  return (
    <section className={`py-20 lg:py-28 ${bgClass}`}>
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">

        {/* En-tête */}
        <div className="text-center mb-12 lg:mb-16">
          <Badge variant="secondary" className={`mb-6 ${badgeClass}`}>
            <MapPin className="w-4 h-4 mr-1" />
            {location}
          </Badge>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4">
            {title}{' '}
            <span className={`bg-gradient-to-r from-${gradientFrom} to-${gradientTo} bg-clip-text text-transparent`}>
              {subtitle}
            </span>
          </h2>

          <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-medium">
            {description}
          </p>

          <div className="flex flex-wrap justify-center gap-6 md:gap-10 mt-8 text-base font-medium text-muted-foreground">
            <span className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              {date}
            </span>
            <span className="flex items-center gap-2">
              <Users className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              {photos.length} photos
            </span>
          </div>
        </div>

        {/* Carrousel */}
        <div className="relative mb-16 rounded-3xl overflow-hidden shadow-2xl max-w-5xl mx-auto border-4 border-orange-200 dark:border-orange-800">
          <div className="aspect-[16/9] bg-black relative">
            {photos.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`Photo ${i + 1}`}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${i === currentIndex ? 'opacity-100' : 'opacity-0'}`}
                onClick={() => openLightbox(src)}
              />
            ))}
          </div>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {photos.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`transition-all rounded-full ${i === currentIndex
                  ? `w-10 h-2 bg-${indicatorColor}`
                  : 'w-2 h-2 bg-white/60 dark:bg-white/40'
                  }`}
              />
            ))}
          </div>
        </div>

        {/* Grille des miniatures */}
        <div className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-4 max-w-7xl mx-auto ${photos.length <= 6 ? 'lg:grid-cols-6' : ''}`}>
          {photos.map((src, i) => (
            <button
              key={i}
              onClick={() => openLightbox(src)}
              className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 aspect-square border-2 border-orange-100 dark:border-orange-900/50 hover:border-orange-500 dark:hover:border-orange-400"
            >
              <img
                src={src}
                alt={`Miniature ${i + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                <span className="text-white font-semibold text-sm px-4 py-2 bg-black/60 rounded-full backdrop-blur-sm">
                  Voir
                </span>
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
              className="absolute top-6 right-6 text-white hover:text-orange-400 z-10 transition-colors"
            >
              <X className="w-12 h-12" />
            </button>
            <img
              src={selectedPhoto}
              alt="Photo agrandie"
              className="max-w-full max-h-full object-contain rounded-xl shadow-2xl border-4 border-orange-500/30"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        )}
      </div>
    </section>
  );
}

export default function Galerie() {
  return (
    <>
      {/* Section Ambassade */}
      <GalerieSection
        title="Visite officielle à l'"
        subtitle="Ambassade des États-Unis"
        location="Ambassade des États-Unis – Abidjan"
        date="15 novembre 2025"
        photos={photosAmbassade}
        description="Le 15 novembre 2025, nous avons eu l’honneur de visiter l’Ambassade des États-Unis à Abidjan. Cette journée riche en échanges et rencontres a été l’occasion de renforcer les partenariats bilatéraux, d’échanger sur des projets communs et de découvrir les initiatives culturelles et économiques soutenues par l’ambassade. Les participants ont pu partager des expériences, établir de nouveaux contacts et immortaliser ces moments à travers une série de photos illustrant la convivialité et la coopération entre nos équipes et nos partenaires américains."
        bgClass="bg-gradient-to-b from-background to-orange-50/50 dark:to-orange-950/40"
        gradientFrom="orange-600"
        gradientTo="amber-600"
        indicatorColor="orange-600"
      />

      {/* Séparateur doux */}
      <div className="h-24 bg-gradient-to-b from-orange-50/50 to-orange-100/50 dark:from-orange-950/40 dark:to-orange-900/60" />

      {/* Section SARA */}
      <GalerieSection
        title="Volaille d'Or au"
        subtitle="SARA 2025"
        location="Parc des Expositions d'Abidjan – Côte d'Ivoire"
        date="23 mai – 1er juin 2025"
        photos={photosSara}
        description="Le concours SARA 2025 a été l’événement phare de l’élevage et de l’agriculture en Côte d’Ivoire, avec la remise des prix Volaille d’Or. Du 23 mai au 1er juin 2025, les passionnés et professionnels du secteur se sont réunis au Parc des Expositions d’Abidjan pour présenter leurs meilleures volailles et échanger autour des pratiques d’élevage innovantes. Cette édition a mis en lumière l’excellence et la créativité des éleveurs, et notre participation a été marquée par la remise du Premier Prix dans la catégorie Élevage de Dindes, immortalisée dans une série de photos capturant les moments forts de ce concours prestigieux."
        bgClass="bg-gradient-to-b from-orange-50 to-background dark:from-orange-900/60 dark:to-background"
        badgeClass="bg-orange-100 dark:bg-orange-900/60 text-orange-800 dark:text-orange-300"
        gradientFrom="orange-600"
        gradientTo="amber-600"
        indicatorColor="orange-500"
      />
    </>
  );
}
