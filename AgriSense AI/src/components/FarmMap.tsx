import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { useTranslation } from 'react-i18next';
import { GlassCard } from './ui/GlassCard';
import type { GeoLocation } from '../hooks/useWeather';

// Fix default marker icons (Leaflet + bundler issue)
const defaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});
L.Marker.prototype.options.icon = defaultIcon;

const greenIcon = L.divIcon({
  html: '<div style="background:#2E7D32;width:22px;height:22px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,.3)"></div>',
  className: '',
  iconSize: [22, 22],
  iconAnchor: [11, 22],
});

const blueIcon = L.divIcon({
  html: '<div style="background:#1976D2;width:18px;height:18px;border-radius:50%;border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,.3)"></div>',
  className: '',
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

const amberIcon = L.divIcon({
  html: '<div style="background:#F59E0B;width:18px;height:18px;border-radius:50%;border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,.3)"></div>',
  className: '',
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

export function FarmMap({ location }: { location: GeoLocation | null }) {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const map = L.map(containerRef.current, { scrollWheelZoom: false, zoomControl: true }).setView([20.5937, 78.9629], 5);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);
    mapRef.current = map;
    return () => { map.remove(); mapRef.current = null; };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !location) return;
    map.setView([location.lat, location.lon], 10);

    // Clear previous layers (keep tile layer)
    map.eachLayer((layer) => {
      if (layer instanceof L.Marker) map.removeLayer(layer);
    });

    L.marker([location.lat, location.lon], { icon: greenIcon })
      .addTo(map)
      .bindPopup(`<b>${t('map.farmer')}</b><br/>${location.name}`);

    // Nearby weather station (offset)
    L.marker([location.lat + 0.05, location.lon + 0.03], { icon: blueIcon })
      .addTo(map)
      .bindPopup(`<b>${t('map.weather')}</b>`);

    // Nearby markets
    const offsets = [[0.04, -0.05], [-0.05, 0.04], [0.06, 0.06]];
    const names = ['Local APMC', 'District Mandi', 'Wholesale Yard'];
    offsets.forEach(([dlat, dlon], i) => {
      L.marker([location.lat + dlat, location.lon + dlon], { icon: amberIcon })
        .addTo(map)
        .bindPopup(`<b>${t('map.market')}</b><br/>${names[i]}`);
    });
  }, [location, t]);

  return (
    <section className="relative px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">{t('map.title')}</h2>
          <p className="mt-3 text-gray-600">{t('map.subtitle')}</p>
        </div>
        <GlassCard className="overflow-hidden p-2">
          <div ref={containerRef} className="h-[420px] w-full rounded-2xl" />
        </GlassCard>
      </div>
    </section>
  );
}
