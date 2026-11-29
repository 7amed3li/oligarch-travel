'use client';

import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';

export interface MapStop {
  id: string;
  name: string;
  lat: number;
  lng: number;
}

export interface MapPoint {
  lat: number;
  lng: number;
}

// Leaflet map for the tour builder: the meeting point as a gold start
// marker, then ONLY the selected attractions as numbered stops in the
// order they were added. The route follows the REAL walking route from
// the free OSRM foot profile (router.project-osrm.org, tested live);
// if OSRM is unreachable it degrades to straight stop-to-stop lines and
// reports no walking time. Tiles: Esri World Street Map (free, with
// attribution) — CARTO basemaps were tested and now return "API KEY
// REQUIRED" placeholder tiles, so they are not used.
export default function BuilderMap({
  stops,
  start,
  startLabel,
  onWalk,
}: {
  stops: MapStop[];
  start: MapPoint;
  startLabel: string;
  onWalk?: (minutes: number | null) => void;
}) {
  const elRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const layerRef = useRef<any>(null);
  const routeRef = useRef<any>(null);
  const LRef = useRef<any>(null);
  const seqRef = useRef(0);
  const walkRef = useRef(onWalk);
  walkRef.current = onWalk;

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import('leaflet')).default;
      if (cancelled || !elRef.current || mapRef.current) return;
      LRef.current = L;
      const map = L.map(elRef.current, { scrollWheelZoom: false }).setView(
        [start.lat, start.lng],
        14,
      );
      L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
        {
          attribution:
            'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
          maxZoom: 19,
        },
      ).addTo(map);
      mapRef.current = map;
      layerRef.current = L.layerGroup().addTo(map);
      routeRef.current = L.layerGroup().addTo(map);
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
  }, [stops, start, startLabel]);

  function draw() {
    const L = LRef.current;
    const map = mapRef.current;
    const layer = layerRef.current;
    const routeLayer = routeRef.current;
    if (!L || !map || !layer || !routeLayer) return;
    const seq = ++seqRef.current;
    layer.clearLayers();
    routeLayer.clearLayers();
    const startIcon = L.divIcon({
      className: 'tb-pin-wrap',
      html:
        '<span class="tb-pin tb-pin-start"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21V4"/><path d="M4 4h13l-2.5 4L17 12H4"/></svg></span>',
      iconSize: [32, 32],
      iconAnchor: [16, 16],
    });
    L.marker([start.lat, start.lng], { icon: startIcon })
      .addTo(layer)
      .bindPopup(startLabel);
    const pts: [number, number][] = [[start.lat, start.lng]];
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
    if (stops.length === 0) {
      walkRef.current?.(null);
      return;
    }
    // Immediate fallback line; replaced by the OSRM geometry on success.
    L.polyline(pts, { color: '#A07D2C', weight: 3, dashArray: '6 6' }).addTo(routeLayer);
    map.fitBounds(L.latLngBounds(pts).pad(0.18));
    fetchRoute(seq, pts);
  }

  async function fetchRoute(seq: number, pts: [number, number][]) {
    const L = LRef.current;
    const map = mapRef.current;
    const routeLayer = routeRef.current;
    if (!L || !map || !routeLayer) return;
    try {
      const coords = pts.map(([lat, lng]) => `${lng},${lat}`).join(';');
      const res = await fetch(
        `https://router.project-osrm.org/route/v1/foot/${coords}?overview=full&geometries=geojson&steps=false`,
      );
      if (!res.ok) throw new Error(`osrm ${res.status}`);
      const data = await res.json();
      const route = data?.routes?.[0];
      const geom: [number, number][] | undefined = route?.geometry?.coordinates;
      if (!route || !geom || geom.length < 2) throw new Error('osrm empty');
      if (seq !== seqRef.current) return; // a newer selection superseded this
      const latlngs: [number, number][] = geom.map(([lng, lat]) => [lat, lng]);
      routeLayer.clearLayers();
      L.polyline(latlngs, { color: '#A07D2C', weight: 4 }).addTo(routeLayer);
      map.fitBounds(L.latLngBounds(latlngs).pad(0.12));
      walkRef.current?.(Math.max(1, Math.round(route.duration / 60)));
    } catch {
      if (seq !== seqRef.current) return;
      // Straight-line fallback stays on the map; no walking time to add.
      walkRef.current?.(null);
    }
  }

  return <div ref={elRef} className="tb-map" role="application" aria-label="Tour map" />;
}
