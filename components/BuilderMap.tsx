'use client';

import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';
import { fetchWalkingRoute } from '@/lib/route';
import { ARIA } from '@/lib/aria';
import type { Locale } from '@/data/tours';

export interface MapStop {
  id: string;
  name: string;
  lat: number;
  lng: number;
  closed?: boolean;
}

export interface MapPoint {
  lat: number;
  lng: number;
}

// Leaflet map for the tour builder: the meeting point as a gold start
// marker, and ALL itinerary attractions pinned from the start —
// unselected ones as small muted pins with their name, selected ones as
// gold numbered stops in the order they were added. Tapping any
// attraction pin asks the parent to open that attraction's card. The
// route follows the REAL walking route from the free FOSSGIS OSRM
// foot server (routing.openstreetmap.de/routed-foot, tested live:
// consistent 4.5 km/h walking pace in Sultanahmet — the OSRM demo
// server's foot profile returns wrong distances/durations here, e.g.
// 4,702 m / 605 s for a 400 m hop, so it is not used); if the routing
// server is unreachable it degrades to straight stop-to-stop lines
// and reports no route info.
// Tiles: Google Maps roadmap tiles (the owner asked for Google Maps
// by name, 2026-11-30; Esri World Street Map looked too plain to him).
// CARTO basemaps were tested and now return "API KEY REQUIRED"
// placeholder tiles, so they are not used.
/* Resolved hotel-leg (taxi) minutes per (hotel point, first stop)
   pair — module-level so both map instances and remounts share it;
   one car lookup per pair per session is enough. */
const carLegCache = new Map<string, number>();

export default function BuilderMap({
  stops,
  boatStops = [],
  allStops,
  start,
  startLabel,
  hotelStart,
  routeKey = '',
  onRoute,
  onFocus,
  picking,
  onPick,
  locale,
}: {
  stops: MapStop[];
  boatStops?: MapStop[];
  allStops: MapStop[];
  start: MapPoint | null;
  startLabel: string;
  hotelStart?: boolean;
  routeKey?: string;
  onRoute?: (
    info: { minutes: number; meters: number; carMinutes: number | null } | null,
    key: string,
  ) => void;
  onFocus?: (id: string) => void;
  picking?: boolean;
  onPick?: (p: MapPoint) => void;
  locale: Locale;
}) {
  const elRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const layerRef = useRef<any>(null);
  const routeRef = useRef<any>(null);
  const LRef = useRef<any>(null);
  const seqRef = useRef(0);
  const drawSigRef = useRef('');
  const routeCbRef = useRef(onRoute);
  routeCbRef.current = onRoute;
  const routeKeyRef = useRef(routeKey);
  routeKeyRef.current = routeKey;
  const hotelStartRef = useRef(hotelStart);
  hotelStartRef.current = hotelStart;
  const focusRef = useRef(onFocus);
  focusRef.current = onFocus;
  const pickingRef = useRef(picking);
  pickingRef.current = picking;
  const pickRef = useRef(onPick);
  pickRef.current = onPick;

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import('leaflet')).default;
      if (cancelled || !elRef.current || mapRef.current) return;
      LRef.current = L;
      // Touch trap guard: on coarse pointers / narrow screens a
      // draggable Leaflet map swallows one-finger vertical scrolls,
      // so the page feels frozen whenever the finger crosses the map.
      // In that mode the map never captures page scroll (dragging
      // off; the +/- zoom buttons and pin taps still work). On
      // desktop it stays draggable. scrollWheelZoom is off at every
      // size so wheel scrolling over the map never gets stuck either.
      const touchMq = window.matchMedia(
        '(pointer: coarse), (max-width: 768px)',
      );
      const map = L.map(elRef.current, {
        scrollWheelZoom: false,
        dragging: !touchMq.matches,
      }).setView(start ? [start.lat, start.lng] : [41.0082, 28.9784], 14);
      map.attributionControl.setPrefix(false);
      L.tileLayer(
        'https://mt{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
        {
          attribution:
            'Map data &copy; Google | Routing &copy; OpenStreetMap contributors',
          subdomains: '0123',
          maxZoom: 20,
        },
      ).addTo(map);
      mapRef.current = map;
      // Follow the breakpoint if the viewport crosses it later
      // (rotation, window resize, devtools device toggle).
      touchMq.addEventListener('change', (e) => {
        if (e.matches) map.dragging.disable();
        else map.dragging.enable();
      });
      // Hotel pinning: while the parent arms pick mode, a tap on the
      // map reports the tapped point as the guest's hotel location.
      map.on('click', (e: any) => {
        if (pickingRef.current)
          pickRef.current?.({ lat: e.latlng.lat, lng: e.latlng.lng });
      });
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
  }, [stops, boatStops, allStops, start, startLabel, routeKey]);

  function draw() {
    const L = LRef.current;
    const map = mapRef.current;
    const layer = layerRef.current;
    const routeLayer = routeRef.current;
    if (!L || !map || !layer || !routeLayer) return;
    // Same selection, same start: never redraw. Redrawing cleared
    // the tile layer's siblings on every parent render and showed
    // a momentary tile glitch when an extra was re-toggled
    // (live test, 2026-12-11).
    const sig = JSON.stringify([
      stops.map((x) => x.id),
      boatStops.map((x) => x.id),
      start,
      startLabel,
      hotelStartRef.current ?? false,
    ]);
    if (sig === drawSigRef.current) return;
    drawSigRef.current = sig;
    const seq = ++seqRef.current;
    // The container may have been hidden or resized since the last
    // draw; without this Leaflet keeps stale tile positions.
    map.invalidateSize();
    layer.clearLayers();
    routeLayer.clearLayers();
    const selectedIds = new Set(stops.map((s) => s.id));
    // Every itinerary attraction is pinned from the start; unselected
    // ones are small muted pins labelled with the place name. Label
    // placement is fixed per pin (audit #6): in the Sultanahmet
    // cluster the old parity alternation let the pills collide —
    // Hagia Sophia over the Basilica Cistern, Grand Bazaar into
    // Topkapı. Western anchors read to the left of their dot, Hagia
    // Sophia's label is raised and the Grand Bazaar's lowered, so no
    // two pills touch; the rest read to the right as before. (First
    // pass had the Cistern lowered onto the start flag and the Grand
    // Bazaar flipped off the map's left edge — both corrected after
    // screenshot verification.)
    const LABEL_SIDE: Record<string, 'left' | 'up' | 'down'> = {
      topkapi: 'left',
      sultanahmet: 'left',
      'basilica-cistern': 'left',
      'grand-bazaar': 'down',
      'hagia-sophia': 'up',
    };
    allStops.forEach((s) => {
      if (selectedIds.has(s.id)) return;
      const side = LABEL_SIDE[s.id];
      const flip = side === 'left';
      const icon = L.divIcon({
        className: 'tb-pin-wrap',
        html: flip
          ? `<span class="tb-pin-flip"><span class="tb-pin-all${s.closed ? ' closed' : ''}"><span class="tb-pin-name">${s.name}</span><span class="tb-pin-dot"></span></span></span>`
          : `<span class="tb-pin-all${side === 'up' ? ' up' : ''}${side === 'down' ? ' down' : ''}${s.closed ? ' closed' : ''}"><span class="tb-pin-dot"></span><span class="tb-pin-name">${s.name}</span></span>`,
        iconAnchor: flip ? [0, 0] : [7, 9],
      });
      L.marker([s.lat, s.lng], { icon, zIndexOffset: 0 })
        .addTo(layer)
        .on('click', () => focusRef.current?.(s.id));
    });
    const startIcon = L.divIcon({
      className: 'tb-pin-wrap',
      html:
        '<span class="tb-pin tb-pin-start"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21V4"/><path d="M4 4h13l-2.5 4L17 12H4"/></svg></span>',
      iconSize: [32, 32],
      iconAnchor: [16, 16],
    });
    // No start point when the hotel meeting is on but the hotel has
    // no coordinates: the places route still draws, and Four Seasons
    // is never shown as the meeting point (Ergin, 2026-12-11).
    if (start) {
      L.marker([start.lat, start.lng], { icon: startIcon, zIndexOffset: 500 })
        .addTo(layer)
        .bindPopup(startLabel);
    }
    const pts: [number, number][] = start ? [[start.lat, start.lng]] : [];
    stops.forEach((s, i) => {
      const icon = L.divIcon({
        className: 'tb-pin-wrap',
        html: `<span class="tb-pin">${i + 1}</span>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });
      L.marker([s.lat, s.lng], { icon, zIndexOffset: 1000 })
        .addTo(layer)
        .on('click', () => focusRef.current?.(s.id));
      pts.push([s.lat, s.lng]);
    });
    // Boat stops (the Bosphorus yachts): the departure point is shown
    // as an unnumbered gold anchor marker only. A yacht is not a
    // walking stop, so it never joins the route points and adds no
    // walking time (bug fix, 2026-12-03: the route used to draw a
    // foot path across the Bosphorus to the yacht's coordinates).
    boatStops.forEach((s) => {
      const icon = L.divIcon({
        className: 'tb-pin-wrap',
        html: `<span class="tb-pin tb-pin-boat"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="5" r="3"/><path d="M12 22V8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/></svg></span>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });
      L.marker([s.lat, s.lng], { icon, zIndexOffset: 900 })
        .addTo(layer)
        .bindPopup(s.name)
        .on('click', () => focusRef.current?.(s.id));
    });
    if (stops.length === 0) {
      routeCbRef.current?.(null, routeKeyRef.current);
      // Nothing selected yet: frame the meeting point and all the pins
      // so the visitor sees the whole cluster at a glance.
      if (allStops.length > 0) {
        map.fitBounds(
          L.latLngBounds([
            ...(start ? [[start.lat, start.lng] as [number, number]] : []),
            ...allStops.map((s): [number, number] => [s.lat, s.lng]),
            ...boatStops.map((s): [number, number] => [s.lat, s.lng]),
          ]).pad(0.22),
        );
      } else {
        // Location-only use (the meeting step's map since 2026-12-03):
        // no pins to frame, so centre on the start point itself; the
        // start moves when the guest picks or pins a hotel.
        if (start) map.setView([start.lat, start.lng], Math.max(map.getZoom(), 14));
      }
      return;
    }
    // Numbers from the previous selection must never sit next to
    // the new one while the route loads (live test, 2026-12-11).
    routeCbRef.current?.(null, routeKeyRef.current);
    // Immediate fallback line; replaced by the OSRM geometry on success.
    L.polyline(pts, { color: '#A07D2C', weight: 3, dashArray: '6 6' }).addTo(routeLayer);
    map.fitBounds(L.latLngBounds(pts).pad(0.18)); // pts[0] is the start flag (hotel or Four Seasons)
    fetchRoute(seq, pts);
  }

  async function fetchRoute(seq: number, pts: [number, number][]) {
    const L = LRef.current;
    const map = mapRef.current;
    const routeLayer = routeRef.current;
    if (!L || !map || !routeLayer) return;
    try {
      // The route numbers come from the shared helper (lib/route),
      // so the map, the builder totals and the /booking review can
      // never disagree on walking time or distance.
      const r = await fetchWalkingRoute(pts);
      if (!r) throw new Error('osrm empty');
      if (seq !== seqRef.current) return; // a newer selection superseded this
      const latlngs = r.latlngs;
      routeLayer.clearLayers();
      // Hotel start (guide meeting or car pickup): the first leg
      // is transport, not walking. The walking numbers cover the
      // stops only; the hotel leg is drawn dashed and its car time
      // is reported separately, never inside WALKING TIME/DISTANCE
      // (live test, 2026-12-11).
      const hotelLeg =
        hotelStartRef.current && pts.length >= 2 && r.firstLegMinutes !== null;
      const walkMinutes = hotelLeg
        ? Math.max(0, r.minutes - (r.firstLegMinutes ?? 0))
        : r.minutes;
      const walkMeters = hotelLeg
        ? Math.max(0, r.meters - (r.firstLegMeters ?? 0))
        : r.meters;
      if (hotelLeg) {
        L.polyline([pts[0], pts[1]], {
          color: '#10283E',
          weight: 3,
          dashArray: '2 7',
        }).addTo(routeLayer);
      }
      // Gold walking line covers the stops only: trim the hotel
      // leg's geometry (everything before the point nearest the
      // first stop) so the map never draws a walk from the hotel.
      let walkLine = latlngs;
      if (hotelLeg) {
        let best = 0;
        let bestD = Infinity;
        latlngs.forEach(([la, ln], i) => {
          const d = (la - pts[1][0]) ** 2 + (ln - pts[1][1]) ** 2;
          if (d < bestD) { bestD = d; best = i; }
        });
        walkLine = latlngs.slice(best);
      }
      if (walkLine.length >= 2)
        L.polyline(walkLine, { color: '#A07D2C', weight: 4 }).addTo(routeLayer);
      // Frame the whole picture: route geometry plus the start
      // flag itself, so the hotel flag is inside the bounds in
      // hotel-meeting mode exactly as in car mode.
      map.fitBounds(
        L.latLngBounds([...latlngs, ...pts]).pad(0.12),
      );
      routeCbRef.current?.(
        { minutes: walkMinutes, meters: walkMeters, carMinutes: null },
        routeKeyRef.current,
      );
      if (!hotelLeg) return;
      // Car time for the hotel leg: OSRM car route calibrated x2.5
      // for Istanbul traffic, clamped to 15-45 min, rounded up to
      // the nearest 5; failure falls back to a flat 30. A short
      // hotel leg (15 min walk or less) is a quick hop, reported
      // at its walking minutes. Cached per (hotel, first stop).
      const walkLeg = r.firstLegMinutes ?? 0;
      const key = `${pts[0][0]},${pts[0][1]}|${pts[1][0]},${pts[1][1]}`;
      const applyLeg = (leg: number) => {
        if (seq !== seqRef.current) return;
        routeCbRef.current?.(
          { minutes: walkMinutes, meters: walkMeters, carMinutes: leg },
          routeKeyRef.current,
        );
      };
      if (walkLeg <= 15) {
        applyLeg(Math.max(5, walkLeg));
        return;
      }
      const cached = carLegCache.get(key);
      if (cached !== undefined) {
        applyLeg(cached);
        return;
      }
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 3000);
        const res = await fetch(
          `https://routing.openstreetmap.de/routed-car/route/v1/driving/${pts[0][1]},${pts[0][0]};${pts[1][1]},${pts[1][0]}?overview=false`,
          { signal: ctrl.signal },
        );
        clearTimeout(timer);
        if (!res.ok) throw new Error(`osrm car ${res.status}`);
        const cdata = await res.json();
        const carSec = cdata?.routes?.[0]?.duration;
        if (typeof carSec !== 'number') throw new Error('osrm car empty');
        let leg = Math.min(45, Math.max(15, (carSec / 60) * 2.5));
        leg = Math.ceil(leg / 5) * 5;
        carLegCache.set(key, leg);
        applyLeg(leg);
      } catch {
        carLegCache.set(key, 30);
        applyLeg(30);
      }
    } catch {
      if (seq !== seqRef.current) return;
      // Straight-line fallback stays on the map; no route info to add.
      routeCbRef.current?.(null, routeKeyRef.current);
    }
  }

  return (
    <div
      ref={elRef}
      className="tb-map"
      role="application"
      aria-label={ARIA[locale].tourMap}
      style={picking ? { cursor: 'crosshair' } : undefined}
    />
  );
}
