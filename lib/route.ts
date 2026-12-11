import {
  attractionById,
  START_POINT,
  type BuilderSelLike,
} from '@/data/builder';

// One walking-route math for every surface (Ergin, 2026-12-05):
// the builder map, the builder totals and the /booking review all
// price the day plan's time the same way, duration minus visit time
// minus walking time, with the walking time and distance coming
// from the same OSRM foot route. Before this helper the booking
// page subtracted the visits only and could disagree with the
// builder; now both read the route through here.
export interface WalkingRoute {
  minutes: number;
  meters: number;
  latlngs: [number, number][];
  firstLegMinutes: number | null;
  firstLegMeters: number | null;
}

// The route's points: the fixed meeting point first, then every
// selected place the guest walks to. The Bosphorus yachts (kind
// 'group') and the food tour block (kind 'block', a cross-Bosphorus
// route of its own) are not walking stops and never join the route.
export function planRoutePoints(sel: BuilderSelLike[]): [number, number][] {
  const pts: [number, number][] = [[START_POINT.lat, START_POINT.lng]];
  for (const s of sel) {
    const a = attractionById(s.id);
    if (!a || a.kind === 'group' || a.kind === 'block') continue;
    pts.push([a.lat, a.lng]);
  }
  return pts;
}

// The free FOSSGIS OSRM foot server (routing.openstreetmap.de),
// the same endpoint and the same rounding the builder map has
// always used: minutes are the route duration rounded to the
// nearest minute, at least one. Returns null when there is no
// route to compute (fewer than two points) or the server fails.
export async function fetchWalkingRoute(
  pts: [number, number][],
): Promise<WalkingRoute | null> {
  if (pts.length < 2) return null;
  const coords = pts.map(([lat, lng]) => `${lng},${lat}`).join(';');
  const res = await fetch(
    `https://routing.openstreetmap.de/routed-foot/route/v1/driving/${coords}?overview=full&geometries=geojson&steps=false`,
  );
  if (!res.ok) return null;
  const data = await res.json();
  const route = data?.routes?.[0];
  const geom: [number, number][] | undefined = route?.geometry?.coordinates;
  if (!route || !geom || geom.length < 2) return null;
  const latlngs: [number, number][] = geom.map(([lng, lat]) => [lat, lng]);
  const minutes = Math.max(1, Math.round(route.duration / 60));
  const walkLegSec = route.legs?.[0]?.duration;
  const walkLegMeters = route.legs?.[0]?.distance;
  return {
    minutes,
    meters: route.distance,
    latlngs,
    firstLegMinutes:
      typeof walkLegSec === 'number' ? Math.round(walkLegSec / 60) : null,
    firstLegMeters:
      typeof walkLegMeters === 'number' ? walkLegMeters : null,
  };
}

// What is left of the chosen hours once the visits and the walk
// are taken out. A null walking time (no route yet) counts as zero,
// exactly as the builder has always treated it.
export function planRemainingMinutes(
  duration: number,
  visitMinutes: number,
  walkMinutes: number | null,
): number {
  return duration * 60 - visitMinutes - (walkMinutes ?? 0);
}

// Route distance the way the builder map summary has always shown
// it: kilometres with one decimal from 1 km up, metres below.
export function fmtDistance(meters: number, locale: string): string {
  return meters >= 1000
    ? `${new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(meters / 1000)} km`
    : `${Math.round(meters)} m`;
}
