import type { TourPrice } from './prices';
import type { Locale } from '@/data/tours';
import { isRouteTour, routePriceText, type GuideFees } from './routePricing';
import pricesJson from '@/data/prices.json';
const YACHT_EXTRAS = (pricesJson as any).builder?.yachtExtras ?? { guideOnBoard: 100, hotelPickup: 50 };

// Pure cart math — shared by client components and tests.
// Separate products (yacht, handicrafts) keep their own cart lines.
// Sightseeing route pages are not cart products (Ergin, 2026-12-18):
// they are arranged inside the builder's 3-hour or 6-hour private tour.
// Entrance tickets are an optional per-person add-on: the museum's
// normal price + a €2.50 skip-the-line premium per ticket.
export interface CartItem {
  tourId: string;
  date: string; // yyyy-mm-dd or ''
  people: number;
  ticket?: boolean; // entrance tickets added for everyone in the group
  skip?: boolean; // skip-the-line upgrade on the tickets (+€2.50 pp), separate checkbox (Ergin, 2026-11-20)
  tier?: 'standard' | 'luxury'; // yacht only
  foodPkg?: boolean; // food tour only: the €49 pp tasting package (Ergin, 2026-12-05)
  yachtGuide?: boolean; // yacht only: guide joins on board (Ergin, 2026-12-18)
  yachtHotelPickup?: boolean; // yacht only: yacht collects guest at hotel
}

// One basket (Ergin, 2026-12-05): the tour builder's day plan lives in
// the SAME basket as the fixed-tour cart items above. The plan is the
// builder's selection: a block of Ergin's hours (3 or 6), the places
// inside it (each consuming visit time, tickets per person), the
// booking-step extras, and the food tour's tasting package flag.
export interface PlanSel {
  id: string; // builder attraction id (data/builder.ts ATTRACTIONS)
  ticket?: 'normal' | 'fast';
  tier?: 'standard' | 'vip'; // bosphorus yacht choice
}
export interface BuilderPlan {
  duration: 3 | 6;
  startTime: string;
  lang: string; // guide language code, '' until the builder sets it
  sel: PlanSel[];
  extras: Record<string, boolean>;
  hotelName: string;
  hotelAddr: string;
  // Coordinates of the hotel picked from search suggestions, so the
  // map start pin can sit on the guest's hotel (Ergin, 2026-12-11).
  // Null for a manually typed hotel.
  hotelLat?: number | null;
  hotelLng?: number | null;
  foodPkg: boolean; // tasting package on the food-tour block in `sel`
  guideOnly?: boolean; // agency / own programme: places and tickets skipped
  yachtDeparture?: 'cibali' | 'hotel'; // yacht departure choice
}
export const EMPTY_PLAN: BuilderPlan = {
  duration: 3,
  startTime: '9.00',
  lang: '',
  sel: [],
  extras: {},
  hotelName: '',
  hotelAddr: '',
  foodPkg: false,
  guideOnly: false,
};

export const PREMIUM_CURRENCY = 'EUR';

const round2 = (n: number) => Math.round(n * 100) / 100;

// The money components of one cart line: currency -> amount.
export function lineComponents(tp: TourPrice, it: CartItem): Record<string, number> {
  const out: Record<string, number> = {};
  const add = (cur: string, n: number) => {
    if (n) out[cur] = round2((out[cur] || 0) + n);
  };
  // Legacy route-tour cart lines are dropped by CartProvider. If one
  // reaches this helper through an old surface, never charge its retired
  // set-tour price; only an explicitly selected ticket can remain.
  if (!isRouteTour(tp.id)) {
    const group = it.tier === 'luxury' && tp.luxuryGroup ? tp.luxuryGroup : tp.perGroup;
    add(tp.currency, group + tp.perPerson * it.people);
    if (tp.id === 'bosphorus-yacht') {
      if (it.yachtGuide) add('EUR', YACHT_EXTRAS.guideOnBoard);
      if (it.yachtHotelPickup) add('EUR', YACHT_EXTRAS.hotelPickup);
    }
  }
  if (it.ticket && tp.ticket) {
    add(tp.ticket.currency, tp.ticket.amount * it.people);
    if (it.skip) add(PREMIUM_CURRENCY, tp.ticket.premium * it.people);
  }
  // Food tour: the block itself is priceless (it is part of the
  // guide's hours); only the optional tasting package is charged,
  // per person.
  if (it.foodPkg && tp.tastingPackage) {
    add(tp.tastingPackage.currency, tp.tastingPackage.amount * it.people);
  }
  return out;
}

export function mergeComponents(
  target: Record<string, number>,
  src: Record<string, number>,
): Record<string, number> {
  for (const k of Object.keys(src)) target[k] = round2((target[k] || 0) + src[k]);
  return target;
}

export interface CurrencyTotal {
  subtotal: number;
  deposit: number;
  remainder: number;
}

export function cartTotals(
  items: CartItem[],
  byId: Record<string, TourPrice>,
  depositPercent: number,
): Record<string, CurrencyTotal> {
  const comp: Record<string, number> = {};
  for (const it of items) {
    const tp = byId[it.tourId];
    if (!tp) continue;
    mergeComponents(comp, lineComponents(tp, it));
  }
  const out: Record<string, CurrencyTotal> = {};
  for (const k of Object.keys(comp)) {
    const subtotal = comp[k];
    const deposit = Math.round(subtotal * depositPercent) / 100;
    out[k] = { subtotal, deposit, remainder: round2(subtotal - deposit) };
  }
  return out;
}

const SYMBOLS: Record<string, string> = { EUR: '€', USD: '$', TRY: '₺', CNY: '¥' };
export function sym(currency: string): string {
  return SYMBOLS[currency] || currency + ' ';
}

// Locale-aware money formatting (cycle 231): de/fr/tr put the euro
// sign after the amount with a decimal comma, matching their meta
// text; en/zh/ru keep the sign first. Thousands separators and cents
// only when needed.
export function fmtMoney(currency: string, n: number, locale: Locale = 'en'): string {
  const rounded = Math.round(n * 100) / 100;
  const hasCents = Math.abs(rounded % 1) > 0.001;
  const numberLocale = locale === 'en' || locale === 'zh' ? 'en-US' : locale;
  const s = rounded.toLocaleString(numberLocale, {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  });
  return currency === 'EUR' && (locale === 'de' || locale === 'tr' || locale === 'fr')
    ? `${s} €`
    : sym(currency) + s;
}

// What one ticket costs per person, shown as a breakdown so the ticket's
// own price is always visible (Ergin, 2026-11-20): "€25 + €2.50" or
// "€60 + €10" (ticket price + skip-the-line premium).
export function ticketPerPersonDisplay(tp: TourPrice): string {
  if (!tp.ticket) return '';
  const t = tp.ticket;
  return `${fmtMoneyD(t.currency, t.amount)} + ${fmtMoneyD(PREMIUM_CURRENCY, t.premium)}`;
}
// ===== Display currency (Ergin, 2026-11-20: "En üste USD TL Euro cin yuan") =====
// The guest picks a display currency at the top of the site; guest-facing
// prices are converted into it. Reference rates per 1 EUR — display only;
// bookings stay in the original currencies (the WhatsApp confirmation to
// the guide always shows the originals).
export type DispCur = 'EUR' | 'USD' | 'TRY' | 'CNY';
export const DISP_CURS: { code: DispCur; symbol: string; name: string }[] = [
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'TRY', symbol: '₺', name: 'Türk Lirası' },
  { code: 'CNY', symbol: '¥', name: 'Chinese Yuan' },
];
export const RATES: Record<string, number> = { EUR: 1, USD: 1.16, TRY: 50, CNY: 8.25 };
let CUR: DispCur = 'EUR';
export function setDisplayCurrency(c: DispCur) { CUR = c; }
export function getDisplayCurrency(): DispCur { return CUR; }
export function convertTo(currency: string, n: number, target: DispCur): number {
  return (n / (RATES[currency] || 1)) * (RATES[target] || 1);
}
export function fmtMoneyIn(
  currency: string,
  n: number,
  target: DispCur,
  locale: Locale = 'en',
): string {
  const v = convertTo(currency, n, target);
  const whole = target === 'TRY' || target === 'CNY';
  const r = whole ? Math.round(v) : Math.round(v * 100) / 100;
  const hasCents = !whole && Math.abs(r % 1) > 0.001;
  const numberLocale = locale === 'en' || locale === 'zh' ? 'en-US' : locale;
  const s = r.toLocaleString(numberLocale, {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  });
  return target === 'EUR' && (locale === 'de' || locale === 'tr' || locale === 'fr')
    ? `${s} €`
    : sym(target) + s;
}
export function fmtMoneyD(currency: string, n: number): string {
  return fmtMoneyIn(currency, n, CUR);
}
// A line's multi-currency components merged into ONE display-currency amount.
export function fmtComponentsDisp(comp: Record<string, number>): string {
  let eur = 0;
  for (const c of Object.keys(comp)) eur += comp[c] / (RATES[c] || 1);
  return fmtMoneyIn('EUR', eur, CUR);
}
// Whole-cart totals merged into one currency (EUR figures; format with
// fmtMoneyD('EUR', x)).
export function displayTotals(
  items: CartItem[],
  byId: Record<string, TourPrice>,
  depositPercent: number,
): { subtotal: number; deposit: number; remainder: number } {
  const t = cartTotals(items, byId, depositPercent);
  let subtotal = 0;
  let deposit = 0;
  for (const c of Object.keys(t)) {
    subtotal += t[c].subtotal / (RATES[c] || 1);
    deposit += t[c].deposit / (RATES[c] || 1);
  }
  return { subtotal: round2(subtotal), deposit: round2(deposit), remainder: round2(subtotal - deposit) };
}


// Total entrance-ticket cost for a whole group, auto-calculated from the
// guest count: "€180" — the ticket itself only; the skip-the-line
// upgrade is a separate line (separate checkbox).
export function ticketGroupTotalDisplay(tp: TourPrice, people: number): string {
  if (!tp.ticket || people < 1) return '';
  return fmtMoneyD(tp.ticket.currency, tp.ticket.amount * people);
}

// Total skip-the-line upgrade for a whole group: "€7.50".
export function skipGroupTotalDisplay(tp: TourPrice, people: number): string {
  if (!tp.ticket || people < 1) return '';
  return fmtMoneyD(PREMIUM_CURRENCY, tp.ticket.premium * people);
}

// Card / page price line, localized via UI strings.
export function priceDisplay(
  tp: TourPrice,
  ui: any,
  target?: DispCur,
  locale: Locale = 'en',
  guideFees?: GuideFees,
): string {
  const T: DispCur = target || CUR;
  if (isRouteTour(tp.id)) {
    const base = routePriceText(locale, guideFees, (amount) =>
      fmtMoneyIn('EUR', amount, T, locale),
    );
    return tp.ticket ? `${base} + ${ui.tickets_word || 'ticket'} ${ui.per_person}` : base;
  }
  if (tp.perGroup === 0 && tp.perPerson === 0) {
    // Food tour (Ergin, 2026-12-05): no price for the block itself —
    // the line states the 3-hour block and the optional package price.
    if (tp.tastingPackage && ui.food_block_line) {
      return String(ui.food_block_line)
        .replace('{price}', fmtMoneyIn(tp.tastingPackage.currency, tp.tastingPackage.amount, T, locale))
        .replace('{pp}', ui.per_person || '/ person');
    }
    return ui.free_word || ui.free || 'Free';
  }
  let base: string;
  if (tp.luxuryGroup) {
    const tier: Record<Locale, [string, string]> = {
      en: ['standard', 'luxury, drinks included'],
      de: ['Standard', 'Luxus mit Getränken'],
      zh: ['标准', '豪华，含饮品'],
      tr: ['standart', 'içecekler dahil lüks'],
      ru: ['стандартная', 'люкс с напитками'],
      fr: ['standard', 'luxe, boissons incluses'],
    };
    const [stdWord, luxWord] = tier[locale] ?? tier.en;
    base = `${stdWord} ${fmtMoneyIn(tp.currency, tp.perGroup, T, locale)}, ${luxWord} ${fmtMoneyIn(tp.currency, tp.luxuryGroup, T, locale)} ${ui.per_group}`;
  } else if (tp.perPerson > 0 && tp.perGroup === 0) {
    base = `${fmtMoneyIn(tp.currency, tp.perPerson, T, locale)} ${ui.per_person}`;
  } else {
    base = `${fmtMoneyIn(tp.currency, tp.perGroup, T, locale)} ${ui.per_group}`;
    if (tp.perPerson > 0) base += ` + ${fmtMoneyIn(tp.currency, tp.perPerson, T, locale)} ${ui.per_person}`;
  }
  if (tp.ticket) base += ` + ${ui.tickets_word || 'ticket'} ${ui.per_person}`;
  return base;
}
