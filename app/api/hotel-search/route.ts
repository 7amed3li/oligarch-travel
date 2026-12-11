import { NextResponse, type NextRequest } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Hotel suggestions for the builder hotel field (Ergin screenshot
// 2026-12-11: typing "hilt" showed nothing). Server-side proxy to
// Photon (OpenStreetMap), bounded to Istanbul, so the guest browser
// only ever talks to byzist.com. Manual typing always still works.
export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get('q') || '').trim().slice(0, 60);
  if (q.length < 3) return NextResponse.json({ hotels: [] });
  try {
    const url =
      'https://photon.komoot.io/api/?limit=6&bbox=28.55,40.85,29.45,41.25&q=' +
      encodeURIComponent(`${q} Istanbul`);
    const r = await fetch(url, {
      headers: { 'User-Agent': 'byzist.com hotel search' },
      signal: AbortSignal.timeout(6000),
    });
    if (!r.ok) return NextResponse.json({ hotels: [] });
    const data: any = await r.json();
    const rows = Array.isArray(data?.features) ? data.features : [];
    const hotels = rows
      .filter((f: any) => f?.properties?.name)
      .map((f: any) => {
        const x = f.properties;
        const c = f.geometry?.coordinates;
        return {
          name: String(x.name),
          addr: [x.street, x.housenumber, x.district || x.locality, x.city || 'İstanbul', x.postcode]
            .filter(Boolean)
            .join(', '),
          // Photon geometry is [lng, lat]; the builder map start
          // pin sits on the picked hotel (Ergin, 2026-12-11).
          lat: Array.isArray(c) && typeof c[1] === 'number' ? c[1] : null,
          lng: Array.isArray(c) && typeof c[0] === 'number' ? c[0] : null,
        };
      });
    return NextResponse.json({ hotels });
  } catch {
    return NextResponse.json({ hotels: [] });
  }
}
