import fs from 'fs';
import path from 'path';

// Prices live in ONE file — data/prices.json — read/written by the server.
// The /admin page edits it through /api/prices. Public pages are
// prerendered with weekly ISR, so a price edit reaches them on the
// next revalidation or redeploy, not instantly.
export interface TicketPrice {
  amount: number; // museum's normal ticket price, in `currency`
  currency: string; // 'EUR'
  premium: number; // skip-the-line premium per ticket, always EUR
}
export interface TourPrice {
  id: string;
  currency: string; // 'EUR' | 'USD'
  perPerson: number;
  perGroup: number;
  minGuests: number;
  maxGuests: number;
  ticket?: TicketPrice; // optional per-person entrance ticket add-on
  luxuryGroup?: number; // yacht only: luxury tier group price (same currency)
  // Food tour only (Ergin, 2026-12-05): the tour itself is a 3-hour
  // block of the guide's hours and carries NO base price; the only
  // priced part is this optional per-person tasting package (ferry
  // both ways + all tastings). Mirrored as FOOD_PACKAGE_EUR in
  // data/builder.ts for the tour builder, which prices separately.
  tastingPackage?: { amount: number; currency: string };
}
export interface BuilderPrices {
  guideFees: Record<string, number>;
  hotelFee: number;
  carFrom: number;
  foodPackage: number;
  attractionTickets: Record<string, { normal: number; fast: number }>;
  groupPrices: Record<string, number>;
  yachtExtras?: { guideOnBoard: number; hotelPickup: number };
}
export interface PriceConfig {
  builder?: BuilderPrices;
  depositPercent: number;
  whatsapp: string;
  version?: number;
  tours: TourPrice[];
}

const FILE = path.join(process.cwd(), 'data', 'prices.json');

export function getPrices(): PriceConfig {
  const raw = fs.readFileSync(FILE, 'utf-8');
  return JSON.parse(raw) as PriceConfig;
}

export function savePrices(cfg: PriceConfig): PriceConfig {
  const tmp = FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(cfg, null, 1), 'utf-8');
  fs.renameSync(tmp, FILE);
  return cfg;
}

export function priceOf(cfg: PriceConfig, tourId: string): TourPrice {
  const t =
    cfg.tours.find((x) => x.id === tourId) ||
    (tourId === 'bosphorus-yacht'
      ? cfg.tours.find((x) => x.id === 'bosphorus-yacht-standard')
      : undefined);
  if (!t) throw new Error('unknown tour ' + tourId);
  return t;
}

export function pricesById(cfg: PriceConfig): Record<string, TourPrice> {
  const m: Record<string, TourPrice> = {};
  for (const t of cfg.tours) m[t.id] = t;
  if (!m['bosphorus-yacht'] && m['bosphorus-yacht-standard']) {
    m['bosphorus-yacht'] = m['bosphorus-yacht-standard'];
  }
  return m;
}
