import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Correction de l'icône par défaut de Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapProps {
  className?: string;
  markerText?: string;
}

export default function MapVolaillesDOr({
  className = 'w-full h-96 rounded-lg',
  markerText = 'Volailles d\'Or Holding<br/>2089 Av. de M\'Batto Bouaké<br/>Bingerville, Abidjan'
}: MapProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    // Coordonnées exactes de Volailles d'Or à Bingerville
    const center: [number, number] = [5.3795, -3.8978];

    map.current = L.map(mapContainer.current).setView(center, 16); // Zoom 16 pour bien voir le bâtiment

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map.current);

    // Marqueur avec popup personnalisé
    L.marker(center)
      .addTo(map.current)
      .bindPopup(`<b>${markerText}</b>`)
      .openPopup(); // Le popup s'ouvre directement

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, [markerText]);

  return <div ref={mapContainer} className={className} />;
}