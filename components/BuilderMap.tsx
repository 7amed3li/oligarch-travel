'use client';

import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';
import { START_POINT } from '@/data/builder';

export interface MapStop {
  id: string;
  name: string;
  lat: number;
  lng: number;
}

// Leaflet map for the tour builder: the meeting point as a gold start
// marker, then ONLY the selected attractions as numbered stops in the
// order they were added, joined by a walking-route line. Free stack:
// Leaflet + OpenStreetMap tiles, no API key (per the approved v1 brief).
export default function BuilderMap({
  stops,
  startLabel,
}: {
  stops: MapStop[];
  startLabel: string;
}) {
  const elRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const layerRef = useRef<any>(null);
  const LRef = useRef<any>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import('leaflet')).default;
      if (cancelled || !elRef.current || mapRef.current) return;
      LRef.current = L;
      const map = L.map(elRef.current, { scrollWheelZoom: false }).setView(
        [START_POINT.lat, START_POINT.lng],
        14,
      );
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(map);
      mapRef.current = map;
      layerRef.current = L.layerGroup().addTo(map);
      draw();
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    draw();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stops, startLabel]);

  function draw() {
    const L = LRef.current;
    const map = mapRef.current;
    const layer = layerRef.current;
    if (!L || !map || !layer) return;
    layer.clearLayers();
    const startIcon = L.divIcon({
      className: 'tb-pin-wrap',
      html:
        '<span class="tb-pin tb-pin-start"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21V4"/><path d="M4 4h13l-2.5 4L17 12H4"/></svg></span>',
      iconSize: [32, 32],
      iconAnchor: [16, 16],
    });
    L.marker([START_POINT.lat, START_POINT.lng], { icon: startIcon })
      .addTo(layer)
      .bindPopup(startLabel);
    const pts: [number, number][] = [[START_POINT.lat, START_POINT.lng]];
    stops.forEach((s, i) => {
      const icon = L.divIcon({
        className: 'tb-pin-wrap',
        html: `<span class="tb-pin">${i + 1}</span>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });
      L.marker([s.lat, s.lng], { icon }).addTo(layer).bindPopup(s.name);
      pts.push([s.lat, s.lng]);
    });
    if (stops.length > 0) {
      L.polyline(pts, { color: '#A07D2C', weight: 3, dashArray: '6 6' }).addTo(layer);
      map.fitBounds(L.latLngBounds(pts).pad(0.18));
    }
  }

  return <div ref={elRef} className="tb-map" role="application" aria-label="Tour map" />;
}
