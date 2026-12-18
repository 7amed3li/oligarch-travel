import type { Locale } from '@/data/tours';
import pricesJson from '@/data/prices.json';

// Ergin's pricing decision (2026-12-18): the old sightseeing pages stay
// live for SEO, but they are routes/stops inside a private tour, not
// separately priced set tours. Their guide fee is always the builder's
// 3-hour or 6-hour fee from data/prices.json.
export const ROUTE_TOUR_IDS = [
  'full-day-istanbul',
  'half-day-istanbul',
  'hagia-sophia',
  'topkapi-palace',
  'basilica-cistern',
  'sultanahmet-hippodrome',
  'bazaars-tour',
] as const;

export type RouteTourId = (typeof ROUTE_TOUR_IDS)[number];
export type GuideFees = Record<string, number> | Record<number, number>;

const DEFAULT_GUIDE_FEES = (pricesJson as any).builder.guideFees as Record<string, number>;

export function isRouteTour(id: string | undefined | null): id is RouteTourId {
  return !!id && (ROUTE_TOUR_IDS as readonly string[]).includes(id);
}

export function guideFee(hours: 3 | 6, fees?: GuideFees): number {
  const source = (fees ?? DEFAULT_GUIDE_FEES) as Record<string, number>;
  return source[String(hours)] ?? DEFAULT_GUIDE_FEES[String(hours)];
}

export function formatGuideFee(locale: Locale, amount: number): string {
  const rounded = Math.round(amount * 100) / 100;
  const hasCents = Math.abs(rounded % 1) > 0.001;
  const numberLocale = locale === 'en' || locale === 'zh' ? 'en-US' : locale;
  const value = rounded.toLocaleString(numberLocale, {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  });
  return locale === 'de' || locale === 'tr' || locale === 'fr'
    ? `${value} €`
    : `€${value}`;
}

const PRICE_TEMPLATES: Record<Locale, string> = {
  en: '3 hours {fee3} or 6 hours {fee6} per private group of up to 8',
  de: '3 Stunden für {fee3} oder 6 Stunden für {fee6} pro privater Gruppe bis 8 Personen',
  zh: '3 小时 {fee3}，6 小时 {fee6}，每组最多 8 人',
  tr: '8 kişiye kadar özel grubunuz için 3 saat {fee3} veya 6 saat {fee6}',
  ru: '3 часа за {fee3} или 6 часов за {fee6} за частную группу до 8 человек',
  fr: '3 heures pour {fee3} ou 6 heures pour {fee6} par groupe privé jusqu’à 8 personnes',
};

const GUIDANCE_TEMPLATES: Record<Locale, string> = {
  en: 'We arrange this route inside your private tour. Choose 3 hours for {fee3} or 6 hours for {fee6} per group of up to 8.',
  de: 'Wir stellen diese Route in Ihrer privaten Tour zusammen. Wählen Sie 3 Stunden für {fee3} oder 6 Stunden für {fee6} pro Gruppe bis 8 Personen.',
  zh: '这条路线会安排进您的私人行程。请选择 3 小时 {fee3} 或 6 小时 {fee6}，每组最多 8 人。',
  tr: 'Bu rotayı özel turunuzun içinde düzenleriz. 8 kişiye kadar grubunuz için 3 saat {fee3} veya 6 saat {fee6} seçin.',
  ru: 'Мы организуем этот маршрут внутри вашего частного тура. Выберите 3 часа за {fee3} или 6 часов за {fee6} за группу до 8 человек.',
  fr: 'Nous organisons ce parcours dans votre visite privée. Choisissez 3 heures pour {fee3} ou 6 heures pour {fee6} par groupe jusqu’à 8 personnes.',
};

function fillFees(
  template: string,
  locale: Locale,
  fees?: GuideFees,
  formatFee?: (amount: number) => string,
): string {
  const fmt = formatFee ?? ((amount: number) => formatGuideFee(locale, amount));
  return template
    .replace('{fee3}', fmt(guideFee(3, fees)))
    .replace('{fee6}', fmt(guideFee(6, fees)));
}

export function routePriceText(
  locale: Locale,
  fees?: GuideFees,
  formatFee?: (amount: number) => string,
): string {
  return fillFees(PRICE_TEMPLATES[locale], locale, fees, formatFee);
}

export function routeGuidanceText(
  locale: Locale,
  fees?: GuideFees,
  formatFee?: (amount: number) => string,
): string {
  return fillFees(GUIDANCE_TEMPLATES[locale], locale, fees, formatFee);
}

export const ROUTE_CTA: Record<Locale, string> = {
  en: 'Choose 3 or 6 hours',
  de: '3 oder 6 Stunden wählen',
  zh: '选择 3 小时或 6 小时',
  tr: '3 veya 6 saat seçin',
  ru: 'Выбрать 3 или 6 часов',
  fr: 'Choisir 3 ou 6 heures',
};

export const ROUTE_PRICE_LABEL: Record<Locale, string> = {
  en: 'Private guide',
  de: 'Privater Guide',
  zh: '私人导游',
  tr: 'Özel rehber',
  ru: 'Частный гид',
  fr: 'Guide privé',
};

export function routeOfferName(locale: Locale, hours: 3 | 6): string {
  const names: Record<Locale, string> = {
    en: `${hours} hours with a private guide`,
    de: `${hours} Stunden mit privatem Guide`,
    zh: `私人导游 ${hours} 小时`,
    tr: `Özel rehberle ${hours} saat`,
    ru: `${hours} часа с частным гидом`,
    fr: `${hours} heures avec un guide privé`,
  };
  return names[locale];
}
