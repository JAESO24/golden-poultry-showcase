// src/components/MapVolaillesDOr.tsx   (ou Map.tsx si tu préfères garder ce nom)

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Correction globale des icônes Leaflet (à faire une seule fois dans l’app)
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

interface MapVolaillesDOrProps {
  className?: string;
  markerText?: string;
}

export default function MapVolaillesDOr({
  className = 'w-full h-96 rounded-xl',
  markerText = `
    <strong>Volailles d'Or Holding</strong><br/>
    2089 Av. de M'Batto Bouaké<br/>
    Bingerville, Abidjan<br/>
    Côte d'Ivoire
  `,
}: MapVolaillesDOrProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);

  useEffect(() => {
    // Empêche la réinitialisation si la carte existe déjà
    if (!mapContainer.current || mapInstance.current) return;

    // Coordonnées précises de Volailles d’Or (vérifiées sur site)
    const center: [number, number] = [5.37952, -3.89779];

    // Initialisation de la carte
    mapInstance.current = L.map(mapContainer.current).setView(center, 17);

    // Tuiles OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(mapInstance.current);

    // Marqueur + popup ouvert par défaut
    L.marker(center)
      .addTo(mapInstance.current)
      .bindPopup(markerText, {
        permanent: false,
        autoClose: false,
      })
      .openPopup();

    // Nettoyage à la destruction du composant
    return () => {
      mapInstance.current?.remove();
      mapInstance.current = null;
    };
  }, [markerText]); // markerText est la seule dépendance variable

  return <div ref={mapContainer} className={className} />;
}