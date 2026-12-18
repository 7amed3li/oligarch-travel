import { NextResponse, type NextRequest } from 'next/server';
import { getPrices, savePrices, type PriceConfig } from '@/lib/prices';
import { isAdminRequest } from '@/lib/auth';
import { isRouteTour } from '@/lib/routePricing';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    return NextResponse.json(getPrices());
  } catch (e: any) {
    return NextResponse.json({ error: String(e?.message || e) }, { status: 500 });
  }
}

// Saves price edits from /admin. Requires a logged-in admin session
// (see lib/auth.ts). Only price fields are writable — the tour list is fixed.
export async function PUT(req: NextRequest) {
  if (!isAdminRequest(req)) {
    return NextResponse.json(
      { error: 'Unauthorized: log in at /admin first.' },
      { status: 401 },
    );
  }
  try {
    const body = (await req.json()) as PriceConfig;
    const current = getPrices();
    if (!Array.isArray(body.tours)) throw new Error('tours missing');
    const num = (v: any, label: string) => {
      const n = Number(v);
      if (!Number.isFinite(n) || n < 0) throw new Error('invalid number: ' + label);
      return n;
    };
    const tours = current.tours.map((t) => {
      const inc = body.tours.find((x: any) => x.id === t.id);
      if (!inc) return t;
      const out: any = {
        ...t,
        // Sightseeing route pages have no separate base price. Their
        // guide fee is the builder 3-hour or 6-hour fee below.
        perPerson: isRouteTour(t.id) ? 0 : num(inc.perPerson, t.id + '.perPerson'),
        perGroup: isRouteTour(t.id) ? 0 : num(inc.perGroup, t.id + '.perGroup'),
        minGuests: Math.max(1, Math.round(num(inc.minGuests, t.id + '.minGuests'))),
        maxGuests: Math.max(1, Math.round(num(inc.maxGuests, t.id + '.maxGuests'))),
      };
      if (inc.luxuryGroup !== undefined && inc.luxuryGroup !== null) {
        out.luxuryGroup = num(inc.luxuryGroup, t.id + '.luxuryGroup');
      }
      if (t.ticket) {
        const it: any = inc.ticket || {};
        out.ticket = {
          amount: num(it.amount ?? t.ticket.amount, t.id + '.ticket.amount'),
          currency: ['EUR', 'TRY'].includes(it.currency) ? it.currency : t.ticket.currency,
          premium: num(it.premium ?? t.ticket.premium, t.id + '.ticket.premium'),
        };
      }
      return out;
    });
    const depositPercent = Math.min(
      100,
      Math.max(0, num(body.depositPercent ?? current.depositPercent, 'depositPercent')),
    );
    const builder = current.builder
      ? {
          ...current.builder,
          guideFees: {
            ...current.builder.guideFees,
            '3': num(body.builder?.guideFees?.['3'] ?? current.builder.guideFees['3'], 'builder.guideFees.3'),
            '6': num(body.builder?.guideFees?.['6'] ?? current.builder.guideFees['6'], 'builder.guideFees.6'),
          },
          yachtExtras: {
            guideOnBoard: num(body.builder?.yachtExtras?.guideOnBoard ?? current.builder.yachtExtras?.guideOnBoard ?? 100, 'builder.yachtExtras.guideOnBoard'),
            hotelPickup: num(body.builder?.yachtExtras?.hotelPickup ?? current.builder.yachtExtras?.hotelPickup ?? 50, 'builder.yachtExtras.hotelPickup'),
          },
          attractionTickets: Object.fromEntries(
            Object.entries(current.builder.attractionTickets || {}).map(([id, ticket]) => [
              id,
              {
                normal: num(body.builder?.attractionTickets?.[id]?.normal ?? ticket.normal, 'builder.attractionTickets.' + id + '.normal'),
                fast: num(body.builder?.attractionTickets?.[id]?.fast ?? ticket.fast, 'builder.attractionTickets.' + id + '.fast'),
              },
            ]),
          ),
        }
      : current.builder;
    const saved = savePrices({ ...current, builder, tours, depositPercent });
    return NextResponse.json(saved);
  } catch (e: any) {
    return NextResponse.json({ error: String(e?.message || e) }, { status: 400 });
  }
}
